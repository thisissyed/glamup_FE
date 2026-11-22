-- 0014_booking_snapshots.sql
-- Ensure booking snapshot duration columns exist with proper defaults and checks

ALTER TABLE public.bookings
ADD COLUMN IF NOT EXISTS service_duration_minutes smallint NOT NULL DEFAULT 60,
ADD COLUMN IF NOT EXISTS prep_buffer_minutes smallint NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS cleanup_buffer_minutes smallint NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS travel_buffer_minutes smallint NOT NULL DEFAULT 0;
