-- 0016_payment_verification_rpc.sql
-- RPC for atomic payment verification by artist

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
    v_new_advance_paid numeric;
    v_new_balance_due numeric;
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

    -- Update payment
    UPDATE public.payments
    SET payment_status = 'paid',
        verified_amount = p_verified_amount,
        payment_received_at = p_payment_received_at,
        paid_at = p_payment_received_at,
        verified_by = v_user_id,
        verified_at = now()
    WHERE id = p_payment_id;

    -- Calculate updated balances
    v_new_advance_paid := COALESCE(v_booking.advance_paid, 0) + p_verified_amount;
    v_new_balance_due := GREATEST(0, COALESCE(v_booking.quoted_price, 0) - v_new_advance_paid);

    -- Update booking
    UPDATE public.bookings
    SET status = 'confirmed',
        payment_status = CASE
            WHEN v_new_balance_due = 0 THEN 'paid'
            ELSE 'paid'
        END,
        advance_paid = v_new_advance_paid,
        balance_due = v_new_balance_due,
        confirmed_at = now(),
        updated_at = now()
    WHERE id = p_booking_id;

    -- Log status history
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
        'confirmed',
        v_user_id,
        now(),
        'Payment verified by artist'
    );

    RETURN jsonb_build_object(
        'success', true,
        'booking_id', p_booking_id,
        'payment_id', p_payment_id,
        'status', 'confirmed',
        'advance_paid', v_new_advance_paid,
        'balance_due', v_new_balance_due
    );
END;
$$;

-- Revoke from public, grant to authenticated
REVOKE EXECUTE ON FUNCTION public.verify_booking_payment(uuid, uuid, numeric, timestamptz) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.verify_booking_payment(uuid, uuid, numeric, timestamptz) FROM anon;
GRANT EXECUTE ON FUNCTION public.verify_booking_payment(uuid, uuid, numeric, timestamptz) TO authenticated;
