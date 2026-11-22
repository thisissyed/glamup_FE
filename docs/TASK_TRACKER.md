# TASK_TRACKER.md

## 1. Milestone 1 — Project Init & Env Setup (Week 1)

- [x] Initialize Next.js 16 with App Router, TypeScript, Tailwind, ESLint
- [x] Install shadcn/ui & tailwind utilities (`src/lib/utils.ts`)
- [x] Configure Supabase CLI & migrations structure
- [x] Set up GitHub Actions CI (build + lint + test)
- [x] Create `docs/` directory with this Plan.md
- [ ] Configure Vercel preview deployments
- [x] Add `.env.example` template

## 2. Milestone 2 — DB Architecture & Supabase Integration (Weeks 2–3)

### 2.1 Schema & Migrations
- [x] Create `0010_initial_schema.sql` — all 11 tables
- [x] Enable `btree_gist` extension
- [x] Add GiST exclusion constraint on `bookings.booking_slot`
- [x] Create `0011_quotation_revisions.sql`
- [x] Create `0012_payments_quotation_revision_id.sql` — staged migration
- [x] Create `0013_booking_slot_generated.sql`
- [x] Create `0014_booking_snapshots.sql`
- [x] Create `0015_rate_limits.sql`
- [x] Seed `businesses` with default settings (timezone, reminder hours)
- [x] Create `0016_payment_verification_rpc.sql` — verification RPC

### 2.2 RLS Policies
- [x] Implement all policies per [SECURITY_PLAN.md](SECURITY_PLAN.md)
- [ ] Test cross-business isolation

### 2.3 Supabase Client Setup
- [x] `lib/supabase/client.ts` — browser client
- [x] `lib/supabase/server.ts` — SSR server client

## 3. Milestone 3 — Brand Identity & Public Website (Weeks 4–6)

- [ ] Design system: colors, typography, spacing
- [ ] Homepage (`/(public)/page.tsx`)
- [ ] About page (`/about/page.tsx`)
- [ ] Services page (`/services/page.tsx`)
- [ ] Pricing page (`/pricing/page.tsx`)
- [ ] Portfolio page (`/portfolio/page.tsx`)
- [ ] Booking page (`/booking/page.tsx`) — guest form with Zod + React Hook Form
- [ ] Contact page (`/contact/page.tsx`)
- [ ] SEO metadata on all pages
- [ ] Image optimization (Next.js Image)
- [ ] Lighthouse ≥ 90 on all pages

## 4. Milestone 4 — Authentication & Admin Dashboard (Weeks 7–8)

- [ ] Supabase Auth SSR setup
- [ ] Login page with email/password
- [ ] Protected layout (`/(dashboard)/layout.tsx`)
- [ ] Overview page (`/(dashboard)/page.tsx`)
- [ ] Sidebar navigation
- [ ] Signout flow
- [ ] Role-based access (owner/staff)

## 5. Milestone 5 — Service & Portfolio Management (Weeks 9–10)

### Services
- [ ] Service list page with CRUD
- [ ] Create/Edit service form (Zod validation)
- [ ] Service price/duration snapshots

### Portfolio
- [ ] Portfolio list with categorization
- [ ] Upload flow: signed URL → private bucket
- [ ] Edit metadata: category, title, description, order
- [ ] Publish/unpublish toggle
- [ ] Photo consent required before publish
- [ ] Consent date tracking

## 6. Milestone 6 — Guest Booking & Availability (Weeks 11–13)

- [ ] Availability API (`/api/bookings/check-availability`)
- [ ] Guest booking Server Action (validation, rate limit, CAPTCHA)
- [ ] Idempotent customer creation + booking insert
- [ ] Artist notification (WhatsApp deep link + email)
- [ ] Quotation flow: `requested → quoted → awaiting_advance`
- [ ] `quotation_revisions` insert on quotation issue
- [ ] Payment deadline per quotation
- [ ] UPI QR signed URL (10-min TTL)
- [ ] 24-hour reminder job setup (`pg_cron`)
- [ ] Expiry job: `expire_unpaid_quotations()` via `pg_cron`

## 7. Milestone 7 — Customer Management (Weeks 14–15)

- [ ] Customer list with search/pagination
- [ ] Customer detail: profile, booking history, payment history
- [ ] Customer notes editable
- [ ] E.164 phone normalization on create/update

## 8. Milestone 8 — Payment Tracking & Notifications (Weeks 16–18)

- [ ] Manual payment entry Server Action
- [ ] `verify_booking_payment` RPC implementation
- [ ] Dashboard payment verification UI
- [ ] Advance paid / balance due calculation
- [ ] Payment history per booking and customer
- [ ] Email notifications (booking confirmed, payment received)
- [ ] WhatsApp deep link notifications
- [ ] Razorpay webhook endpoint (placeholder for Phase 2)

## 9. Milestone 9 — Security, Testing & Optimization (Weeks 19–20)

- [ ] Audit log implementation
- [ ] Rate limiting table + enforcement
- [ ] Turnstile CAPTCHA on guest form
- [ ] CSP headers via Vercel Edge Config
- [ ] Penetration testing (automated + manual)
- [ ] Performance profiling
- [ ] Unit tests (Vitest) — coverage >80%
- [ ] E2E tests (Playwright) — critical paths
- [ ] Lighthouse CI integration

## 10. Milestone 10 — Production Deployment (Week 21)

- [ ] Vercel production deployment
- [ ] Environment variables configured
- [ ] Monitoring (Sentry/LogRocket)
- [ ] Error alerting
- [ ] Final documentation review
- [ ] Handoff documentation

## 11. Cross-References

- [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) — timeline
- [TESTING_STRATEGY.md](TESTING_STRATEGY.md) — test cases
- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) — migrations
- [API_DESIGN.md](API_DESIGN.md) — endpoints
- [SECURITY_PLAN.md](SECURITY_PLAN.md) — security tasks
- [FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md) — file locations