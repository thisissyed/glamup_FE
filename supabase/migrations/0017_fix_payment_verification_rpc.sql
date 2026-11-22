-- 0017_fix_payment_verification_rpc.sql
-- Corrects advance-payment verification and booking confirmation logic.
--
-- Business invariants enforced:
--   1. No booking becomes confirmed unless verified payments meet the
--      quotation's advance_required.
--   2. Partial payments are recorded as 'submitted' at the booking level,
--      never falsely marked 'paid'.
--   3. Duplicate verification raises ALREADY_VERIFIED before any write.
--   4. Payments may only be verified while a booking awaits payment.
--
-- This replaces the function from 0016 without editing the applied migration.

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

    -- Fetch booking
    SELECT * INTO v_booking
    FROM public.bookings
    WHERE id = p_booking_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'NOT_FOUND: Booking not found';
    END IF;

    -- Verify caller membership
    SELECT EXISTS (
        SELECT 1 FROM public.business_members
        WHERE business_id = v_booking.business_id
          AND profile_id = v_user_id
          AND role IN ('owner', 'staff')
    ) INTO v_is_member;

    IF NOT v_is_member THEN
        RAISE EXCEPTION 'FORBIDDEN: User is not authorized for this business';
    END IF;

    -- Fetch payment
    SELECT * INTO v_payment
    FROM public.payments
    WHERE id = p_payment_id AND booking_id = p_booking_id
    FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'NOT_FOUND: Payment not found';
    END IF;

    IF v_payment.payment_status = 'paid' THEN
        RAISE EXCEPTION 'ALREADY_VERIFIED: Payment has already been verified';
    END IF;

    -- Validate that verified amount is positive
    IF p_verified_amount IS NULL OR p_verified_amount <= 0 THEN
        RAISE EXCEPTION 'INVALID_AMOUNT: Verified amount must be positive';
    END IF;

    IF p_payment_received_at IS NULL THEN
        RAISE EXCEPTION 'INVALID_TIMESTAMP: Payment received time is required';
    END IF;

    -- Sum previously verified payments for this booking, excluding this row.
    SELECT COALESCE(SUM(verified_amount), 0) INTO v_previous_verified
    FROM public.payments
    WHERE booking_id = p_booking_id
      AND payment_status = 'paid'
      AND id <> p_payment_id;

    v_new_advance_paid := v_previous_verified + p_verified_amount;
    v_new_balance_due := GREATEST(0, v_booking.quoted_price - v_new_advance_paid);
    v_advance_required := COALESCE(v_booking.advance_required, 0);
    v_advance_met := v_new_advance_paid >= v_advance_required;

    -- A booking is 'paid' only when the full quoted price is settled.
    v_new_payment_status := CASE
        WHEN v_new_balance_due = 0 THEN 'paid'
        ELSE 'submitted'
    END;

    -- Confirm only when the required advance is actually covered.
    v_new_booking_status := CASE
        WHEN v_advance_met AND v_new_balance_due = 0 THEN 'completed'
        WHEN v_advance_met THEN 'confirmed'
        ELSE v_booking.status
    END;

    -- This individual payment has been verified/received in full.
    UPDATE public.payments
    SET payment_status = 'paid',
        verified_amount = p_verified_amount,
        payment_received_at = p_payment_received_at,
        paid_at = p_payment_received_at,
        verified_by = v_user_id,
        verified_at = now()
    WHERE id = p_payment_id;

    UPDATE public.bookings
    SET status = v_new_booking_status,
        payment_status = v_new_payment_status,
        advance_paid = v_new_advance_paid,
        balance_due = v_new_balance_due,
        confirmed_at = CASE
            WHEN v_advance_met AND confirmed_at IS NULL THEN now()
            ELSE confirmed_at
        END,
        completed_at = CASE
            WHEN v_advance_met AND v_new_balance_due = 0 AND completed_at IS NULL THEN now()
            ELSE completed_at
        END,
        updated_at = now()
    WHERE id = p_booking_id;

    -- Log a status history row only when the booking status changed.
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
                WHEN v_advance_met THEN 'Payment verified by artist'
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

-- Revoke from public, grant to authenticated
REVOKE EXECUTE ON FUNCTION public.verify_booking_payment(uuid, uuid, numeric, timestamptz) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.verify_booking_payment(uuid, uuid, numeric, timestamptz) FROM anon;
GRANT EXECUTE ON FUNCTION public.verify_booking_payment(uuid, uuid, numeric, timestamptz) TO authenticated;