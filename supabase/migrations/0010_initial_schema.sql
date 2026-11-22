-- 0010_initial_schema.sql
-- Base schema with 11 tables, extensions, indexes, and baseline RLS policies

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS btree_gist;

-- 1. profiles
CREATE TABLE IF NOT EXISTS public.profiles (
    id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name text NOT NULL,
    avatar_url text,
    created_at timestamptz DEFAULT now() NOT NULL
);

-- 2. businesses
CREATE TABLE IF NOT EXISTS public.businesses (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name text NOT NULL UNIQUE,
    timezone text DEFAULT 'Asia/Kolkata' NOT NULL,
    service_area_label text,
    travel_fees_policy jsonb,
    upi_id text,
    upi_qr_asset_id uuid,
    cancellation_policy_template text,
    verification_reminder_hours int DEFAULT 24 NOT NULL,
    created_at timestamptz DEFAULT now() NOT NULL
);

-- 3. business_members
CREATE TABLE IF NOT EXISTS public.business_members (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    profile_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    role text NOT NULL CHECK (role IN ('owner', 'staff')),
    created_at timestamptz DEFAULT now() NOT NULL,
    UNIQUE(business_id, profile_id)
);

-- 4. services
CREATE TABLE IF NOT EXISTS public.services (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    name text NOT NULL,
    description text,
    duration_minutes smallint NOT NULL,
    price numeric NOT NULL,
    display_order smallint DEFAULT 0 NOT NULL,
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamptz DEFAULT now() NOT NULL,
    UNIQUE(business_id, name)
);

-- 5. availability_rules
CREATE TABLE IF NOT EXISTS public.availability_rules (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    weekday smallint NOT NULL CHECK (weekday BETWEEN 0 AND 6),
    start_time time NOT NULL,
    end_time time NOT NULL,
    is_active boolean DEFAULT true NOT NULL
);

-- 6. blocked_dates
CREATE TABLE IF NOT EXISTS public.blocked_dates (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    blocked_date date NOT NULL,
    all_day boolean DEFAULT false NOT NULL,
    start_time time,
    end_time time,
    reason text
);

-- 7. customers
CREATE TABLE IF NOT EXISTS public.customers (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    name text NOT NULL,
    phone_e164 text NOT NULL,
    email text,
    notes text,
    booking_count int DEFAULT 0 NOT NULL,
    last_booking_at timestamptz,
    created_at timestamptz DEFAULT now() NOT NULL,
    UNIQUE(business_id, phone_e164)
);

-- 8. bookings
CREATE TABLE IF NOT EXISTS public.bookings (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    idempotency_key uuid UNIQUE,
    business_id uuid NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    customer_id uuid NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
    service_id uuid NOT NULL REFERENCES public.services(id) ON DELETE RESTRICT,
    status text NOT NULL CHECK (
        status IN (
            'requested',
            'quoted',
            'awaiting_advance',
            'payment_verification',
            'confirmed',
            'rejected',
            'cancelled',
            'expired',
            'completed'
        )
    ),
    payment_status text NOT NULL CHECK (
        payment_status IN (
            'pending',
            'submitted',
            'paid',
            'failed',
            'refunded',
            'partially_refunded'
        )
    ),
    event_date date NOT NULL,
    preferred_time time NOT NULL,
    service_mode text CHECK (service_mode IN ('home', 'customer_location')),
    people_count smallint DEFAULT 1 NOT NULL,
    event_address text,
    quoted_price numeric,
    advance_required numeric,
    advance_paid numeric,
    balance_due numeric,
    payment_deadline timestamptz,
    currency text DEFAULT 'INR' NOT NULL,
    service_duration_minutes smallint NOT NULL,
    prep_buffer_minutes smallint NOT NULL DEFAULT 0,
    cleanup_buffer_minutes smallint NOT NULL DEFAULT 0,
    travel_buffer_minutes smallint NOT NULL DEFAULT 0,
    starts_at timestamptz NOT NULL,
    ends_at timestamptz NOT NULL,
    quoted_at timestamptz,
    confirmed_at timestamptz,
    completed_at timestamptz,
    cancelled_at timestamptz,
    cancellation_policy_snapshot text,
    access_token_hash text,
    access_token_expires_at timestamptz,
    created_at timestamptz DEFAULT now() NOT NULL,
    updated_at timestamptz DEFAULT now() NOT NULL
);

-- 9. booking_status_history
CREATE TABLE IF NOT EXISTS public.booking_status_history (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id uuid NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    old_status text NOT NULL,
    new_status text NOT NULL,
    changed_by uuid NOT NULL REFERENCES public.profiles(id),
    changed_at timestamptz DEFAULT now() NOT NULL,
    reason text NOT NULL
);

-- 10. quotation_revisions (will be detailed in 0011 migration as well, scaffold table)
CREATE TABLE IF NOT EXISTS public.quotation_revisions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id uuid NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    quoted_price numeric NOT NULL,
    advance_required numeric NOT NULL,
    payment_deadline timestamptz NOT NULL,
    cancellation_policy_snapshot text,
    revision_number smallint NOT NULL,
    created_at timestamptz DEFAULT now() NOT NULL,
    created_by uuid NOT NULL REFERENCES public.profiles(id)
);

-- 11. payments
CREATE TABLE IF NOT EXISTS public.payments (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    booking_id uuid NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
    quotation_revision_id uuid REFERENCES public.quotation_revisions(id) ON DELETE RESTRICT,
    claimed_amount numeric,
    verified_amount numeric,
    currency text DEFAULT 'INR' NOT NULL,
    payment_method text CHECK (payment_method IN ('upi', 'cash', 'bank_transfer', 'razorpay')),
    payment_status text NOT NULL CHECK (
        payment_status IN (
            'pending',
            'submitted',
            'paid',
            'failed',
            'refunded',
            'partially_refunded'
        )
    ),
    transaction_reference text,
    claimed_payment_at timestamptz,
    claim_submitted_at timestamptz,
    payment_received_at timestamptz,
    verified_by uuid REFERENCES public.profiles(id),
    verified_at timestamptz,
    paid_at timestamptz,
    created_at timestamptz DEFAULT now() NOT NULL
);

-- 12. portfolio_items
CREATE TABLE IF NOT EXISTS public.portfolio_items (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id uuid NOT NULL REFERENCES public.businesses(id) ON DELETE CASCADE,
    title text NOT NULL,
    description text,
    category text NOT NULL,
    image_asset_id uuid NOT NULL,
    display_order smallint DEFAULT 0 NOT NULL,
    is_published boolean DEFAULT false NOT NULL,
    consent_given boolean DEFAULT false NOT NULL,
    consent_date timestamptz,
    created_at timestamptz DEFAULT now() NOT NULL
);

-- Baseline Indexes
CREATE INDEX IF NOT EXISTS idx_business_members ON public.business_members(profile_id, business_id, role);
CREATE INDEX IF NOT EXISTS idx_payments_booking_status ON public.payments(booking_id, payment_status);
CREATE INDEX IF NOT EXISTS idx_payments_quotation_revision_id ON public.payments(quotation_revision_id);
CREATE INDEX IF NOT EXISTS idx_bookings_business_event_date ON public.bookings(business_id, event_date);
CREATE INDEX IF NOT EXISTS idx_customers_business_phone ON public.customers(business_id, phone_e164);

-- Baseline Seed Business
INSERT INTO public.businesses (id, name, timezone, verification_reminder_hours)
VALUES ('00000000-0000-0000-0000-000000000001', 'Glamup With Rumsha', 'Asia/Kolkata', 24)
ON CONFLICT (name) DO NOTHING;

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.business_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.availability_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocked_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_items ENABLE ROW LEVEL SECURITY;

-- Profiles: owner only
CREATE POLICY "owner_access" ON public.profiles
    FOR ALL TO authenticated
    USING (id = auth.uid());

-- Businesses: member access
CREATE POLICY "business_access" ON public.businesses
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.business_members bm
            WHERE bm.business_id = businesses.id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Business members: member access
CREATE POLICY "business_members_access" ON public.business_members
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.business_members bm
            WHERE bm.business_id = business_members.business_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Services: public read where active, full access for business members
CREATE POLICY "public_read_active_services" ON public.services
    FOR SELECT TO anon
    USING (is_active = true);

CREATE POLICY "business_services_access" ON public.services
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.business_members bm
            WHERE bm.business_id = services.business_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Availability rules: public read active, member full access
CREATE POLICY "public_read_active_availability" ON public.availability_rules
    FOR SELECT TO anon
    USING (is_active = true);

CREATE POLICY "business_availability_access" ON public.availability_rules
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.business_members bm
            WHERE bm.business_id = availability_rules.business_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Blocked dates: public read, member full access
CREATE POLICY "public_read_blocked_dates" ON public.blocked_dates
    FOR SELECT TO anon
    USING (true);

CREATE POLICY "business_blocked_dates_access" ON public.blocked_dates
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.business_members bm
            WHERE bm.business_id = blocked_dates.business_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Customers: member access only
CREATE POLICY "business_customers_access" ON public.customers
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.business_members bm
            WHERE bm.business_id = customers.business_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Bookings: member access only
CREATE POLICY "business_bookings_access" ON public.bookings
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.business_members bm
            WHERE bm.business_id = bookings.business_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Booking status history: member access only
CREATE POLICY "business_booking_status_history_access" ON public.booking_status_history
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.bookings b
            JOIN public.business_members bm ON bm.business_id = b.business_id
            WHERE b.id = booking_status_history.booking_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Quotation revisions: member access only
CREATE POLICY "business_quotation_revisions_access" ON public.quotation_revisions
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.bookings b
            JOIN public.business_members bm ON bm.business_id = b.business_id
            WHERE b.id = quotation_revisions.booking_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Payments: member access only
CREATE POLICY "business_payments_access" ON public.payments
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.bookings b
            JOIN public.business_members bm ON bm.business_id = b.business_id
            WHERE b.id = payments.booking_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );

-- Portfolio items: public read published + consent, member full access
CREATE POLICY "public_read_published_portfolio" ON public.portfolio_items
    FOR SELECT TO anon
    USING (is_published = true AND consent_given = true);

CREATE POLICY "business_portfolio_access" ON public.portfolio_items
    FOR ALL TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.business_members bm
            WHERE bm.business_id = portfolio_items.business_id
              AND bm.profile_id = auth.uid()
              AND bm.role IN ('owner', 'staff')
        )
    );
