# TESTING_STRATEGY.md

## 1. Tooling

| Layer | Tool |
|---|---|
| Unit tests | Vitest (Jest-style) |
| Integration tests | Supertest / Next-Testing-Library |
| E2E tests | Playwright |
| Security tests | Manual + automated scripts |

**No duplicate frameworks.** Vitest for unit/integration; Playwright only for end-to-end.

## 2. Test Matrix

### Unit Tests (Vitest)

- `lib/utils.test.ts` — validation schemas, business functions
- `availability.test.ts` — buffer/travel calculations
- `verify_booking_payment.test.ts` — all validations and atomic updates
- `booking_status_history.test.ts`

### Integration Tests

- Route handlers: auth callback, signout, bookings create/update/delete, payments manual entry
- Server Actions: form mutations from Client Components
- Zod schema validation on all forms

### E2E Tests (Playwright)

| Scenario | Expected Result |
|---|---|
| Guest booking submission | Booking saved as `requested`, customer created, notification sent |
| Duplicate guest booking | Idempotent insert; no double rows |
| Double concurrent booking requests | Second waits on lock; fails at status check (`payment_verification`) |
| Deadline enforcement | Claim before deadline OK; claim after deadline → manual investigation required |
| Late receipt (after deadline) | Rejected; slot preserved |
| Advance mismatch | Raises `AMOUNT_MISMATCH` |
| Insufficient advance | Raises `INSUFFICIENT_ADVANCE` |
| Wrong quotation revision | Raises `QUOTATION_NOT_FOUND` or `ADVANCE_MISMATCH` |
| Unauthorized access | 403 to non-member/different-business |
| Photo consent gating | Cannot publish without `consent_given=true` |
| Signed URL expiry | 404 after TTL |
| Turnstile CAPTCHA | Blocked if submitted |
| Rate limiting | 429 after 5 req/min/IP |
| Lighthouse CI | ≥90 score on public pages |
| API latency | <200ms for GET/POST endpoints |

### Security Tests

- Injection attempts (SQLi, XSS)
- RLS bypass via direct table queries
- Secret leakage grep in client bundles
- Cross-business data read

### Performance Tests

- Lighthouse CI on `/` and key pages
- API response times (target <200ms)
- Build time under Vercel preview

## 3. Coverage Target

> **>80% code coverage** across Vitest suite.
> - Fail CI gate on <80%.

## 4. CI/CD Pipeline

- Vitest run on every PR
- Playwright runs on merge to main
- Security scan (npm audit, secret detection)
- Lighthouse CI on build
- (Do not do this) Deploy to Vercel on successful push

## 5. Quality Gates

| Gate | Threshold |
|---|---|
| Unit test coverage | >80% |
| Lighthouse public page | ≥90 |
| API latency p99 | <200ms |
| Security scan | No critical findings |
| Rate limit enforced | Yes |

## 6. QA Checklist per Milestone

See [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) §6 for detailed items.

## 7. Cross-References

- [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md)
- [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md)
- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)
- [API_DESIGN.md](API_DESIGN.md)
- [SECURITY_PLAN.md](SECURITY_PLAN.md)
- [FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md)
- [TASK_TRACKER.md](TASK_TRACKER.md)