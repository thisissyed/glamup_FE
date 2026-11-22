-- 0020_correct_payment_verification_rpc.sql
-- Corrects payment verification and booking state transitions.
--
-- Business invariants enforced:
--   1. Advance payment is required before confirming a booking.
--   2. Under no circumstances is a booking marked 'completed' simply because full payment
--      has been verified. 'completed' indicates the service has taken place.
--   3. Booking slot protection (via GiST exclusion constraint on booking_slot) remains
--      intact because the booking transitions to / remains in 'confirmed' status.
--   4. Verification is strictly rejected if the booking is 'cancelled', 'rejected',
--      'expired', or already 'completed'.
--   5. Configured payment deadline is enforced against payment_received_at.
--   6. Duplicate verification is rejected atomically (ALREADY_VERIFIED).
--   7. Partial payments do not mark the booking payment_status as 'paid'.
--      Booking payment_status is 'paid' only when balance_due reaches 0.
--   8. Verification is executed atomically with row-level locks (FOR UPDATE).

DROP FUNCTION IF EXISTS public.verify_booking_payment(uuid, uuid, numeric, timestamptz);

CREATE OR REPLACE FUNCTION public.verify_booking_payment(
    p_booking_id uuid,
    p_payment_id uuid,
    p_verified_amount numeric,
    p_payment_received_at timestamptz
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = pg_catalog, public, pg_temp
AS $$
DECLARE
    v_booking record;
    v_payment record;
    v_user_id uuid;
    v_is_member boolean;
    v_previous_verified numeric;
    v_new_advance_paid numeric;
    v_new_balance_due numeric;
    v_advance_required numeric;
    v_advance_met boolean;
    v_new_booking_status text;
    v_new_payment_status text;
BEGIN
    v_user_id := auth.uid();
    IF v_user_id IS NULL THEN
        RAISE EXCEPTION 'UNAUTHORIZED';
    END IF;

    -- Fetch booking with lock
    SELECT * INTO v_booking
    FROM public.bookings
    WHERE id = p_booking_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'NOT_FOUND: Booking not found';
    END IF;

    -- Verify caller membership (owner or staff)
    SELECT EXISTS (
        SELECT 1 FROM public.business_members
        WHERE business_id = v_booking.business_id
          AND profile_id = v_user_id
          AND role IN ('owner', 'staff')
    ) INTO v_is_member;

    IF NOT v_is_member THEN
        RAISE EXCEPTION 'FORBIDDEN: User is not authorized for this business';
    END IF;

    -- Reject verification if booking is cancelled, rejected, expired, or already completed
    IF v_booking.status IN ('cancelled', 'rejected', 'expired', 'completed') THEN
        RAISE EXCEPTION 'INVALID_BOOKING_STATUS: Cannot verify payment for booking in % status', v_booking.status;
    END IF;

    -- Fetch payment with lock
    SELECT * INTO v_payment
    FROM public.payments
    WHERE id = p_payment_id AND booking_id = p_booking_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'NOT_FOUND: Payment not found';
    END IF;

    -- Prevent duplicate verification
    IF v_payment.payment_status = 'paid' THEN
        RAISE EXCEPTION 'ALREADY_VERIFIED: Payment has already been verified';
    END IF;

    -- Validate input parameters
    IF p_verified_amount IS NULL OR p_verified_amount <= 0 THEN
        RAISE EXCEPTION 'INVALID_AMOUNT: Verified amount must be positive';
    END IF;

    IF p_payment_received_at IS NULL THEN
        RAISE EXCEPTION 'INVALID_TIMESTAMP: Payment received timestamp is required';
    END IF;

    -- Enforce configured payment deadline
    IF v_booking.payment_deadline IS NOT NULL AND p_payment_received_at > v_booking.payment_deadline THEN
        RAISE EXCEPTION 'DEADLINE_EXCEEDED: Payment was received after the configured payment deadline of %', v_booking.payment_deadline;
    END IF;

    -- Sum all previously verified payments for this booking (excluding this row)
    SELECT COALESCE(SUM(verified_amount), 0) INTO v_previous_verified
    FROM public.payments
    WHERE booking_id = p_booking_id
      AND payment_status = 'paid'
      AND id <> p_payment_id;

    v_new_advance_paid := v_previous_verified + p_verified_amount;
    v_new_balance_due := GREATEST(0, COALESCE(v_booking.quoted_price, 0) - v_new_advance_paid);
    v_advance_required := COALESCE(v_booking.advance_required, 0);
    v_advance_met := v_new_advance_paid >= v_advance_required;

    -- Booking payment_status: 'paid' ONLY when balance_due reaches 0.
    -- Partial or advance payments leave the booking payment_status as 'submitted'.
    v_new_payment_status := CASE
        WHEN v_new_balance_due = 0 THEN 'paid'
        ELSE 'submitted'
    END;

    -- Booking status: Transition to 'confirmed' once advance is met.
    -- IMPORTANT: NEVER set status to 'completed' here.
    -- 'completed' is reserved for when the beauty service is actually rendered.
    -- Keeping status as 'confirmed' maintains slot protection in the GiST exclusion constraint.
    v_new_booking_status := CASE
        WHEN v_advance_met THEN 'confirmed'
        ELSE v_booking.status
    END;

    -- Update individual payment record
    UPDATE public.payments
    SET payment_status = 'paid',
        verified_amount = p_verified_amount,
        payment_received_at = p_payment_received_at,
        paid_at = p_payment_received_at,
        verified_by = v_user_id,
        verified_at = now()
    WHERE id = p_payment_id;

    -- Update booking record
    UPDATE public.bookings
    SET status = v_new_booking_status,
        payment_status = v_new_payment_status,
        advance_paid = v_new_advance_paid,
        balance_due = v_new_balance_due,
        confirmed_at = CASE
            WHEN v_advance_met AND confirmed_at IS NULL THEN now()
            ELSE confirmed_at
        END,
        updated_at = now()
    WHERE id = p_booking_id;

    -- Record status transition in booking_status_history if status changed
    IF v_new_booking_status <> v_booking.status THEN
        INSERT INTO public.booking_status_history (
            booking_id,
            old_status,
            new_status,
            changed_by,
            changed_at,
            reason
        ) VALUES (
            p_booking_id,
            v_booking.status,
            v_new_booking_status,
            v_user_id,
            now(),
            CASE
                WHEN v_advance_met THEN 'Advance payment verified by artist; booking confirmed'
                ELSE 'Partial payment verified; advance still outstanding'
            END
        );
    END IF;

    RETURN jsonb_build_object(
        'success', true,
        'booking_id', p_booking_id,
        'payment_id', p_payment_id,
        'status', v_new_booking_status,
        'payment_status', v_new_payment_status,
        'advance_paid', v_new_advance_paid,
        'advance_required', v_advance_required,
        'balance_due', v_new_balance_due,
        'advance_met', v_advance_met
    );
END;
$$;

-- Revoke from public and anon; grant only to authenticated artists/staff
REVOKE EXECUTE ON FUNCTION public.verify_booking_payment(uuid, uuid, numeric, timestamptz) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.verify_booking_payment(uuid, uuid, numeric, timestamptz) FROM anon;
GRANT EXECUTE ON FUNCTION public.verify_booking_payment(uuid, uuid, numeric, timestamptz) TO authenticated;
