# SYSTEM_ARCHITECTURE.md

## 1. High-Level Architecture

Glamup With Rumsha is a modular monolith built on Next.js 16 App Router with Supabase as the backend.

```
┌─────────────────────────────────────────────────┐
│                 Client (Browser)                │
│  Public Website  │  Artist Dashboard  │ Guest   │
└────────┬────────────────┬───────────────┬───────┘
         │                │               │
         ▼                ▼               ▼
┌─────────────────────────────────────────────────┐
│              Next.js 16 (App Router)            │
│  ┌──────────────┐  ┌──────────────┐             │
│  │ Server Actions│  │Route Handlers│             │
│  └──────┬───────┘  └──────┬───────┘             │
│         │                 │                     │
│  ┌──────▼─────────────────▼───────┐             │
│  │  src/proxy.ts (Edge Proxy)     │             │
│  └──────┬─────────────────────────┘             │
└─────────┼───────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────┐
│            Supabase (PostgreSQL)                │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐  │
│  │  Tables  │  │   RLS    │  │  RPC (SECURE)│  │
│  │  (11)    │  │ Policies │  │ verify_booking│  │
│  └──────────┘  └──────────┘  └──────────────┘  │
│  ┌──────────┐  ┌──────────┐                    │
│  │ Storage  │  │  pg_cron │                    │
│  └──────────┘  └──────────┘                    │
└─────────────────────────────────────────────────┘
```

## 2. Component Breakdown

### 2.1 Frontend (Next.js 16)

- **Server Components** by default; Client Components only for interactivity
- **Route Groups**: `(public)` for marketing/booking pages, `(dashboard)` for artist admin
- **Edge Proxy**: `src/proxy.ts` with named `proxy` export for routing/redirects only
- **UI**: shadcn/ui + Tailwind CSS + Lucide React icons

### 2.2 Backend

- **Server Actions** (`"use server"`): form mutations from Client Components
- **Route Handlers** (`route.ts`): webhooks, signed URLs, cron, public JSON APIs
- **Business logic**: server-side only; never in client components

### 2.3 Database (Supabase PostgreSQL)

- 11 tables with UUID primary keys
- Row Level Security (RLS) on every table
- GiST exclusion constraint for slot protection
- `pg_cron` for expiry job (fallback: secured HTTP endpoint)

### 2.4 Storage

- **Private bucket**: UPI QR, inspiration images, unpublished portfolio
- **Public bucket**: published portfolio images (with consent)
- Signed URLs for private assets (10-minute TTL for QR)

## 3. Data Flow

### 3.1 Guest Booking Flow

1. Customer submits booking form (Client Component → Server Action)
2. Server Action validates with Zod, checks rate limit, verifies CAPTCHA
3. Transaction: create customer (idempotent) → create booking (`requested`) → insert status history
4. Artist notified (WhatsApp deep link + email)

### 3.2 Quotation Flow

1. Artist reviews booking in dashboard
2. Artist sets quoted price, advance amount, payment deadline, travel buffer
3. Server Action: `requested → quoted → awaiting_advance`
4. Insert `quotation_revisions` row (revision 1)
5. Customer receives quotation with UPI QR (signed URL), UPI ID, advance amount, deadline

### 3.3 Payment Verification Flow

1. Customer pays via UPI app, submits transaction reference
2. Server Action creates `payments` row (`submitted`), booking → `payment_verification`
3. Artist verifies against bank/UPI app
4. Artist invokes `verify_booking_payment` RPC
5. RPC validates, updates payment/booking/history atomically
6. Booking → `confirmed`; customer notified

## 4. Technology Decisions

| Decision | Rationale |
|---|---|
| Next.js 16 App Router | Required stack |
| Supabase Auth + RLS | Database-level security |
| Server Actions | Form mutations without API routes |
| GiST exclusion constraint | Prevents double bookings at DB level |
| UPI-first MVP | Artist's existing payment method |
| pg_cron | Managed expiry job; Vercel Cron fallback |
| No Google Maps API | Manual travel buffer; no paid deps |

## 5. Scalability

- Business-centric tenancy: `business_id` on every scoped table
- Adding tenants = insert `businesses` row + invite members; no schema change
- Exclusion constraint scoped per `business_id`
- RLS policies per row membership

## 6. Cross-References

- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) — table definitions
- [API_DESIGN.md](API_DESIGN.md) — endpoints and RPCs
- [SECURITY_PLAN.md](SECURITY_PLAN.md) — RLS and threat model
- [FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md) — directory layout