# DATABASE_SCHEMA.md

## 1. Schema Overview

PostgreSQL via Supabase. 11 tables. UUID primary keys. TIMESTAMPTZ for all timestamps. Business timezone stored as IANA identifier (`Asia/Kolkata` default). Customer phone numbers normalized to E.164.

## 2. Extensions

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;
```

## 3. Table Definitions

### profiles

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK = auth.uid() |
| display_name | text | NOT NULL |
| avatar_url | text | |
| created_at | timestamptz | DEFAULT now() |

1:1 with `auth.users`. User-level information only. No `business_id` or `role`.

### businesses

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK |
| name | text | NOT NULL, UNIQUE |
| timezone | text | DEFAULT 'Asia/Kolkata' |
| service_area_label | text | |
| travel_fees_policy | jsonb | |
| upi_id | text | |
| upi_qr_asset_id | uuid | FK to storage (private) |
| cancellation_policy_template | text | |
| verification_reminder_hours | int | DEFAULT 24 |
| created_at | timestamptz | DEFAULT now() |

Tenant root for future multi-business support.

### business_members

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK |
| business_id | uuid | FK businesses(id), NOT NULL |
| profile_id | uuid | FK profiles(id), NOT NULL |
| role | text | CHECK role IN ('owner', 'staff'), NOT NULL |
| created_at | timestamptz | DEFAULT now() |

UNIQUE(business_id, profile_id). One user may belong to multiple businesses.

### services

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK |
| business_id | uuid | FK businesses(id), NOT NULL |
| name | text | NOT NULL |
| description | text | |
| duration_minutes | smallint | NOT NULL |
| price | numeric | NOT NULL |
| display_order | smallint | DEFAULT 0 |
| is_active | boolean | DEFAULT true |
| created_at | timestamptz | DEFAULT now() |

UNIQUE(business_id, name). Immutable snapshot per service entry.

### availability_rules

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK |
| business_id | uuid | FK businesses(id), NOT NULL |
| weekday | smallint | CHECK 0-6, NOT NULL |
| start_time | time | NOT NULL |
| end_time | time | NOT NULL |
| is_active | boolean | DEFAULT true |

Single source of truth for recurring weekly availability. No duplicate `working_hours` JSONB.

### blocked_dates

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK |
| business_id | uuid | FK businesses(id), NOT NULL |
| blocked_date | date | NOT NULL |
| all_day | boolean | DEFAULT false |
| start_time | time | |
| end_time | time | |
| reason | text | |

Supports partial-day unavailability.

### customers

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK |
| business_id | uuid | FK businesses(id), NOT NULL |
| name | text | NOT NULL |
| phone_e164 | text | NOT NULL |
| email | text | |
| notes | text | |
| booking_count | int | DEFAULT 0 |
| last_booking_at | timestamptz | |
| created_at | timestamptz | DEFAULT now() |

UNIQUE(business_id, phone_e164). Auto-created on first booking. E.164 normalized.

### bookings

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK, gen_random_uuid() |
| idempotency_key | uuid | UNIQUE (separate from id) |
| business_id | uuid | FK businesses(id), NOT NULL |
| customer_id | uuid | FK customers(id), NOT NULL |
| service_id | uuid | FK services(id), NOT NULL |
| status | text | CHECK IN 9 statuses, NOT NULL |
| payment_status | text | CHECK IN 6 statuses, NOT NULL |
| event_date | date | NOT NULL |
| preferred_time | time | NOT NULL |
| service_mode | text | CHECK IN ('home','customer_location') |
| people_count | smallint | DEFAULT 1 |
| event_address | text | |
| quoted_price | numeric | |
| advance_required | numeric | |
| advance_paid | numeric | |
| balance_due | numeric | |
| payment_deadline | timestamptz | |
| currency | text | DEFAULT 'INR' |
| service_duration_minutes | smallint | NOT NULL |
| prep_buffer_minutes | smallint | NOT NULL |
| cleanup_buffer_minutes | smallint | NOT NULL |
| travel_buffer_minutes | smallint | NOT NULL |
| starts_at | timestamptz | NOT NULL |
| ends_at | timestamptz | NOT NULL |
| booking_slot | tstzrange | STORED GENERATED |
| quoted_at | timestamptz | |
| confirmed_at | timestamptz | |
| completed_at | timestamptz | |
| cancelled_at | timestamptz | |
| cancellation_policy_snapshot | text | |
| access_token_hash | text | |
| access_token_expires_at | timestamptz | |
| created_at | timestamptz | DEFAULT now() |
| updated_at | timestamptz | DEFAULT now() |

**Generated columns**:
- `booking_slot` = `tstzrange(starts_at, ends_at)` **STORED**
- `ends_at` = calculated during transaction as `starts_at + interval '1 minute' * (service_duration_minutes + prep_buffer_minutes + cleanup_buffer_minutes + travel_buffer_minutes)` — stored column, no cross-table reference

Booking statuses: requested → quoted → awaiting_advance → payment_verification → confirmed \| rejected \| cancelled \| expired \| completed.

Payment statuses: pending \| submitted \| paid \| failed \| refunded \| partially_refunded.

### booking_status_history

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK |
| booking_id | uuid | FK bookings(id), NOT NULL |
| old_status | text | NOT NULL |
| new_status | text | NOT NULL |
| changed_by | uuid | FK profiles(id), NOT NULL |
| changed_at | timestamptz | DEFAULT now() |
| reason | text | NOT NULL |

Audit trail for all status changes.

### quotation_revisions

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK |
| booking_id | uuid | FK bookings(id), NOT NULL |
| quoted_price | numeric | NOT NULL |
| advance_required | numeric | NOT NULL |
| payment_deadline | timestamptz | NOT NULL |
| cancellation_policy_snapshot | text | |
| revision_number | smallint | NOT NULL |
| created_at | timestamptz | DEFAULT now() |
| created_by | uuid | FK profiles(id), NOT NULL |

Immutable snapshot inserted on each quotation issue/revision. Payment verification never creates/modifies revisions.

### payments

| Column | Type | Constraint |
|---|---|---|
| id | uuid | PK |
| booking_id | uuid | FK bookings(id), NOT NULL |
| quotation_revision_id | uuid | FK quotation_revisions(id), NOT NULL, ON DELETE RESTRICT |
| claimed_amount | numeric | |
| verified_amount | numeric | |
| currency | text | DEFAULT 'INR' |
| payment_method | text | CHECK IN ('upi','cash','bank_transfer','razorpay') |
| payment_status | text | CHECK IN 6 statuses, NOT NULL |
| transaction_reference | text | |
| claimed_payment_at | timestamptz | (untrusted customer report) |
| claim_submitted_at | timestamptz | server-generated |
| payment_received_at | timestamptz | artist-confirmed actual receipt |
| verified_by | uuid | FK profiles(id) |
| verified_at | timestamptz | |
| paid_at | timestamptz | = payment_received_at when confirmed |
| created_at | timestamptz | DEFAULT now() |

Multiple payments per booking allowed. `quotation_revision_id` staged migration: nullable → backfill → validate → NOT NULL + FK.

## 4. Constraints & Indexes

```sql
-- Exclusion constraint: no overlapping confirmed/provisional bookings
EXCLUDE USING GIST (business_id WITH =, booking_slot WITH &&)
WHERE (status IN ('awaiting_advance','payment_verification','confirmed'));

-- Unique customer phone per business
UNIQUE (business_id, phone_e164);

-- Indexes
INDEX business_members(profile_id, business_id, role);
INDEX payments(booking_id, payment_status);
INDEX payments_quotation_revision_id_idx ON public.payments (quotation_revision_id);
```

No `CHECK` constraints with subqueries; no `now()` in partial-index predicates.

## 5. Migration Sequence

- `0010_initial_schema.sql`: all 11 tables, constraints, indexes, extension
- `0011_quotation_revisions.sql`: quotation_revisions table
- `0012_payments_quotation_revision_id.sql`: staged migration (nullable → backfill → validate → NOT NULL + FK)
- `0013_booking_slot_generated.sql`: booking_slot generated column
- `0014_booking_snapshots.sql`: booking-level duration and buffer snapshot columns
- `0015_rate_limits.sql`: rate_limits table

## 6. Slot Protection Rules

| Status | Slot Reserved? |
|---|---|
| requested | ❌ |
| quoted | ❌ |
| awaiting_advance | ✅ Provisional |
| payment_verification | ✅ Provisional |
| confirmed | ✅ Confirmed |
| rejected/cancelled/expired/completed | ❌ |

Exclusion constraint covers `awaiting_advance`, `payment_verification`, `confirmed`.