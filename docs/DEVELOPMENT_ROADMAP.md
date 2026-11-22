# DEVELOPMENT_ROADMAP.md

## 1. Milestones (21 weeks total)

| # | Milestone | Weeks | Objectives | Dependencies |
|---|---|---|---|---|
| 1 | Project init & env setup | 1 | Next.js 16, Tailwind, shadcn, Supabase CLI, GitHub Actions CI | None |
| 2 | DB architecture & Supabase integration | 2 | 11 tables, RLS, btree_gist, exclusion constraint, seed settings | M1 |
| 3 | Brand identity & public website | 3 | 7 pages, responsive, SEO, performance budget | M2 |
| 4 | Authentication & admin dashboard | 2 | Supabase SSR auth, protected layout, overview page | M3 |
| 5 | Service & portfolio management | 2 | CRUD services, portfolio upload/edit/delete/categorize/order, photo consent | M4 |
| 6 | Guest booking & availability | 3 | Guest form, availability API, status workflow, 24h reminder | M5 |
| 7 | Customer management | 2 | Auto-create customer, profile/history/payments, E.164 normalization | M6 |
| 8 | Payment tracking & notifications | 3 | Manual payment entry, balance tracking, email/WhatsApp alerts | M7 |
| 9 | Security, testing & optimization | 2 | Audit logs, rate limiting, CSP, pen-test, perf tuning | M8 |
| 10 | Production deployment | 1 | Vercel deploy, monitoring, CI/CD, final docs | M9 |

**Total**: 21 weeks.

## 2. Learning Sequence (Phases 1–8)

| Phase | Weeks | Focus | Key Concepts to Understand |
|---|---|---|---|
| 1. Requirements & Architecture | 1 | Planning, docs | Business rules, schema design, security |
| 2. Next.js Fundamentals & Public Website | 3 | M1–M3 | Server Components, Route Handlers, Tailwind, SEO |
| 3. Supabase DB & Auth & RLS | 2 | M2–M4 | PostgreSQL, RLS, Supabase Auth, migrations |
| 4. Booking & Availability System | 3 | M5–M6 | Transactions, slot protection, GiST constraints |
| 5. Artist Dashboard & Customer Management | 2 | M6–M7 | Server Actions, CRUD, form validation |
| 6. Manual UPI Payment Workflow | 3 | M8 | Payment verification RPC, UPI integration |
| 7. Testing, Security & Deployment | 2 | M9–M10 | Vitest, Playwright, security audit, Vercel |
| 8. Razorpay Integration (Optional) | 4 | Phase 8 | Payment gateway, webhooks, signature verification |

## 3. Dependency Graph

```
M1 → M2 → M3 → M4 → M5 → M6 → M7 → M8 → M9 → M10
     │    │
     └────┴── (M2 parallelizable with M3 after DB ready)
```

Critical path: 21 weeks. No milestone can start before its predecessor completes.

## 4. Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| `btree_gist` not enabled | Exclusion constraint fails | `CREATE EXTENSION IF NOT EXISTS btree_gist;` in migration |
| `pg_cron` unavailable on free tier | Expiry job doesn't run | Vercel Cron fallback endpoint |
| GiST + generated `tstzrange` immutability | Expression must be immutable | `tstzrange(starts_at, ends_at)` uses only stored columns |
| UPI QR leakage | Customer sees QR outside flow | Private bucket; signed URL after quotation issue only |
| Concurrent `payment_verification` | Overlapping claims | Exclusion constraint + lock order |
| Customer loses access token | Cannot check status | Artist can resend via dashboard |

## 5. Technical Concepts Per Milestone

| Milestone | Concepts to Master |
|---|---|
| M1 | Next.js 16 project structure, TypeScript, Tailwind setup |
| M2 | PostgreSQL schema design, RLS policies, Supabase migrations |
| M3 | Server Components, SEO, responsive design, image optimization |
| M4 | Supabase Auth SSR, protected routes, session management |
| M5 | Form validation (Zod + React Hook Form), file upload |
| M6 | Transactions, slot reservation, availability calculations |
| M7 | Data normalization, idempotent inserts, pagination |
| M8 | Payment verification RPC, manual payment flow, notifications |
| M9 | Security audit, rate limiting, CAPTCHA, performance testing |
| M10 | Vercel deployment, environment variables, monitoring |

## 6. Acceptance Criteria

| Milestone | Acceptance Criteria |
|---|---|
| M1 | `npm run build` succeeds; lint passes |
| M2 | All 11 tables exist; RLS policies verified; migration idempotent |
| M3 | All 7 public pages render; Lighthouse ≥ 90 |
| M4 | Dashboard accessible only by authenticated artist |
| M5 | CRUD operations functional; images stored correctly |
| M6 | Guest booking saved; slot reserved; no auto-confirm |
| M7 | Customer auto-created; profile editable |
| M8 | Payment recorded; balance tracked; notifications sent |
| M9 | Security scan passes; rate limiting works |
| M10 | App live on Vercel; monitoring active |

## 7. Cross-References

- [TASK_TRACKER.md](TASK_TRACKER.md) — detailed task checklist
- [TESTING_STRATEGY.md](TESTING_STRATEGY.md) — testing per milestone
- [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md) — architecture