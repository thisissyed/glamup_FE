-- 0013_booking_slot_generated.sql
-- Add generated booking_slot column and GiST exclusion constraint for slot protection

ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS booking_slot tstzrange
GENERATED ALWAYS AS (tstzrange(starts_at, ends_at, '[)')) STORED;

-- Exclusion constraint to prevent overlapping active or provisional bookings
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conname = 'no_overlapping_bookings'
    ) THEN
        ALTER TABLE public.bookings
        ADD CONSTRAINT no_overlapping_bookings
        EXCLUDE USING GIST (
            business_id WITH =,
            booking_slot WITH &&
        )
        WHERE (status IN ('awaiting_advance', 'payment_verification', 'confirmed'));
    END IF;
END $$;
