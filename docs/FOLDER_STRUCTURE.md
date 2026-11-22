# FOLDER_STRUCTURE.md

## 1. Root Layout

```
glamup/
├── docs/
│   ├── PROJECT_OVERVIEW.md
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_DESIGN.md
│   ├── SECURITY_PLAN.md
│   ├── FOLDER_STRUCTURE.md
│   ├── DEVELOPMENT_ROADMAP.md
│   ├── TESTING_STRATEGY.md
│   └── TASK_TRACKER.md
├── supabase/
│   └── migrations/
│       ├── 0010_initial_schema.sql
│       ├── 0011_quotation_revisions.sql
│       ├── 0012_payments_quotation_revision_id.sql
│       ├── 0013_booking_slot_generated.sql
│       ├── 0014_booking_snapshots.sql
│       └── 0015_rate_limits.sql
├── src/
│   ├── proxy.ts                    # Edge proxy, named export `proxy`
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx            # Homepage
│   │   │   ├── about/page.tsx
│   │   │   ├── services/page.tsx
│   │   │   ├── pricing/page.tsx
│   │   │   ├── portfolio/page.tsx
│   │   │   ├── booking/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── [token]/page.tsx # Guest status lookup
│   │   │   │   └── success/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx          # Protected layout
│   │   │   ├── page.tsx            # Overview
│   │   │   ├── bookings/...
│   │   │   ├── calendar/...
│   │   │   ├── customers/...
│   │   │   ├── services/...
│   │   │   ├── portfolio/...
│   │   │   ├── payments/...
│   │   │   └── settings/...
│   │   ├── api/
│   │   │   ├── auth/callback/route.ts
│   │   │   ├── auth/signout/route.ts
│   │   │   ├── bookings/create/route.ts
│   │   │   ├── bookings/verify-payment/route.ts
│   │   │   ├── bookings/extend-deadline/route.ts
│   │   │   ├── bookings/revise-quotation/route.ts
│   │   │   ├── customers/create/route.ts
│   │   │   ├── payments/manual/route.ts
│   │   │   ├── uploads/signed-url/route.ts
│   │   │   ├── uploads/portfolio/route.ts
│   │   │   ├── webhooks/razorpay/route.ts
│   │   │   └── cron/expire-quotations/route.ts
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   └── loading.tsx
│   ├── components/
│   │   ├── ui/                     # shadcn primitives
│   │   ├── layout/
│   │   ├── booking/
│   │   └── portfolio/
│   ├── features/
│   │   ├── bookings/
│   │   ├── customers/
│   │   ├── services/
│   │   ├── portfolio/
│   │   └── payments/
│   ├── hooks/
│   │   ├── use-auth.ts
│   │   └── use-toast.ts
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   └── server.ts
│   │   ├── validation/
│   │   │   └── booking.ts
│   │   └── utils.ts
│   └── types/
│       ├── booking.ts
│       ├── customer.ts
│       ├── service.ts
│       └── common.ts
└── package.json                    # pre-existing
```

## 2. Conventions

| Convention | Detail |
|---|---|
| Route Handlers | `route.ts` (never `.tsx`) |
| Server Actions | `"use server"` directive |
| Proxy | `src/proxy.ts`, named export `proxy` |
| Auth layer | Independent in every Server Action/Route Handler; proxy not complete |
| Migrations | Root-level `supabase/migrations/` (never inside `src/app`) |
| App structure | `src/app/` only (single, no duplication) |
| Modules outside `src/app` | `components/`, `features/`, `hooks/`, `lib/`, `types/` |

## 3. Directory Purposes

| Directory | Purpose |
|---|---|
| `docs/` | Planning documents only |
| `supabase/migrations/` | SQL migration files |
| `src/app/(public)/` | Public marketing/booking pages |
| `src/app/(dashboard)/` | Protected artist dashboard |
| `src/app/api/` | HTTP Route Handlers |
| `src/components/` | Reusable UI components |
| `src/features/` | Feature-specific UI + hooks |
| `src/hooks/` | Shared React hooks |
| `src/lib/` | Supabase clients, validation, utilities |
| `src/types/` | TypeScript type definitions |

## 4. Pre-existing vs Planned

**Pre-existing**: `package.json`, root configuration files (do not modify)

**Planned**: all `docs/` files, all `src/` files (to be created in implementation)

## 5. Cross-References

- [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) — implementation order
- [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md) — architecture overview