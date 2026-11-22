-- 0018_add_check_constraints.sql
-- Adds missing data-integrity CHECK constraints to existing tables.
-- Written as a new migration so the already-applied schema is untouched.

-- bookings: non-negative money and buffer values, positive duration/count
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'bookings_service_duration_positive'
          AND conrelid = 'public.bookings'::regclass
    ) THEN
        ALTER TABLE public.bookings
        ADD CONSTRAINT bookings_service_duration_positive
        CHECK (service_duration_minutes > 0);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'bookings_buffers_non_negative'
          AND conrelid = 'public.bookings'::regclass
    ) THEN
        ALTER TABLE public.bookings
        ADD CONSTRAINT bookings_buffers_non_negative
        CHECK (
            prep_buffer_minutes >= 0
            AND cleanup_buffer_minutes >= 0
            AND travel_buffer_minutes >= 0
        );
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'bookings_money_non_negative'
          AND conrelid = 'public.bookings'::regclass
    ) THEN
        ALTER TABLE public.bookings
        ADD CONSTRAINT bookings_money_non_negative
        CHECK (
            (quoted_price IS NULL OR quoted_price >= 0)
            AND (advance_required IS NULL OR advance_required >= 0)
            AND (advance_paid IS NULL OR advance_paid >= 0)
            AND (balance_due IS NULL OR balance_due >= 0)
        );
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'bookings_people_count_positive'
          AND conrelid = 'public.bookings'::regclass
    ) THEN
        ALTER TABLE public.bookings
        ADD CONSTRAINT bookings_people_count_positive
        CHECK (people_count > 0);
    END IF;
END $$;

-- services: positive duration, non-negative price
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'services_duration_positive'
          AND conrelid = 'public.services'::regclass
    ) THEN
        ALTER TABLE public.services
        ADD CONSTRAINT services_duration_positive
        CHECK (duration_minutes > 0);
    END IF;

    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'services_price_non_negative'
          AND conrelid = 'public.services'::regclass
    ) THEN
        ALTER TABLE public.services
        ADD CONSTRAINT services_price_non_negative
        CHECK (price >= 0);
    END IF;
END $$;

-- payments: non-negative claimed/verified amounts
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'payments_amounts_non_negative'
          AND conrelid = 'public.payments'::regclass
    ) THEN
        ALTER TABLE public.payments
        ADD CONSTRAINT payments_amounts_non_negative
        CHECK (
            (claimed_amount IS NULL OR claimed_amount >= 0)
            AND (verified_amount IS NULL OR verified_amount >= 0)
        );
    END IF;
END $$;

-- rate_limits: non-negative counter
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'rate_limits_count_non_negative'
          AND conrelid = 'public.rate_limits'::regclass
    ) THEN
        ALTER TABLE public.rate_limits
        ADD CONSTRAINT rate_limits_count_non_negative
        CHECK (count >= 0);
    END IF;
END $$;

-- availability_rules: valid time window
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'availability_rules_valid_window'
          AND conrelid = 'public.availability_rules'::regclass
    ) THEN
        ALTER TABLE public.availability_rules
        ADD CONSTRAINT availability_rules_valid_window
        CHECK (start_time < end_time);
    END IF;
END $$;

-- blocked_dates: when not all-day, require a valid partial window
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'blocked_dates_partial_window'
          AND conrelid = 'public.blocked_dates'::regclass
    ) THEN
        ALTER TABLE public.blocked_dates
        ADD CONSTRAINT blocked_dates_partial_window
        CHECK (
            all_day
            OR (start_time IS NULL AND end_time IS NULL)
            OR (start_time IS NOT NULL AND end_time IS NOT NULL AND start_time < end_time)
        );
    END IF;
END $$;