# SECURITY_PLAN.md

## 1. Threat Model

| Threat | Mitigation |
|---|---|
| Anonymous cross-customer data access | RLS: no anon SELECT on customers/bookings/payments |
| Public exposure of private addresses | `event_address` business-scoped; never public |
| Service-role key leakage | Server env only; CI grep check |
| Booking form abuse | Rate limit + Turnstile CAPTCHA |
| Double-booking race | GiST exclusion constraint |
| Client-side payment bypass | Verification is server RPC; client cannot set confirmed |
| Duplicate submissions | Idempotency key on bookings |
| UPI QR leakage | Private bucket; signed URL 10-min TTL |
| Cross-business data access | RLS via business_members per row |

## 2. Authentication

- Supabase Auth is the sole source
- Cookie-based SSR sessions
- `profiles` table 1:1 with `auth.users`
- `business_members` links profile to business with role `owner`/`staff`

## 3. Authorization

**Proxy (`src/proxy.ts`) is NOT the auth layer.** It redirects unauthenticated `/dashboard/*` to `/login`. Every Server Action and Route Handler independently authorizes.

### RLS Policies (per table)

```sql
-- Business-scoped tables use this pattern:
CREATE POLICY "business_access" ON public.<table>
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.business_members bm
      WHERE bm.business_id = <table>.business_id
        AND bm.profile_id = auth.uid()
        AND bm.role IN ('owner','staff')
    )
  );

-- profiles: owner only
CREATE POLICY "owner_access" ON public.profiles
  FOR ALL TO authenticated
  USING (id = auth.uid());

-- services/availability_rules/blocked_dates: public read where active
CREATE POLICY "public_read_active" ON public.services
  FOR SELECT TO anon
  USING (is_active = true);

-- portfolio_items: public read only published + consent
CREATE POLICY "public_read_published" ON public.portfolio_items
  FOR SELECT TO anon
  USING (is_published = true AND consent_given = true);
```

No `auth.business_id()` helper. Policies validate membership per row's `business_id`.

## 4. Guest Booking Security

- Anonymous can INSERT into `bookings`/`customers` via controlled Server Action
- Rate limit: 5 requests/minute/IP
- Turnstile CAPTCHA on guest form
- `access_token_hash` + expiry for status lookup (no public SELECT)

## 5. Payment Security

- Verification RPC: `SECURITY DEFINER`, `search_path = pg_catalog, public, pg_temp`
- EXECUTE granted only to `authenticated`; REVOKED from PUBLIC/anon
- `auth.uid()` validated inside function; membership checked per business
- `paid_at = payment_received_at` (never `now()`)
- `verified_at = now()` (verification timestamp)
- No advance confirmation without verified payment

## 6. Data Protection

- `event_address` RLS = business-only; never public
- Inspiration images in private bucket; signed URLs
- Published portfolio in public bucket with consent gate
- E.164 phone normalization
- `TIMESTAMPTZ` for all timestamps; timezone `Asia/Kolkata`

## 7. Secrets Management

- All secrets via Vercel env vars
- `SUPABASE_SERVICE_ROLE_KEY` never in client bundle
- CI check: grep for `service_role` in client output
- UPI credentials in `businesses` table (RLS-protected)

## 8. Audit Logging

- `booking_status_history` for status changes
- `payments.verified_by`, `verified_at` for financial actions
- `quotation_revisions.created_by` for quotation changes

## 9. Headers

- Content Security Policy via Vercel Edge Config
- Strict-Transport-Security
- X-Content-Type-Options: nosniff

## 10. Cross-References

- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) — table structure
- [API_DESIGN.md](API_DESIGN.md) — endpoint authorization
- [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md) — architecture