# Glamup with Rumsha — Project Context & Rules

**Last Updated:** November 27, 2026  
**Repository:** `E:\glamup`  
**Current Architecture Status:** Decoupled Frontend (Next.js App Router) communicating with a separate Node.js/Express REST Backend.

---

## 1. Operating Rules & Governance

1. **Explicit Git Commit Authorization Rule:**
   - **NEVER** run `git commit`, `git merge`, or commit changes automatically.
   - All Git commits must be explicitly requested and approved by the user.
2. **Living Context Maintenance Rule:**
   - Whenever there is a significant architectural change, major redesign, or schema/contract adjustment, **this `CONTEXT.md` file must be updated immediately**.
3. **Living Task Tracking Rule:**
   - `TASK_LIST.md` in the root directory must be kept updated continuously. Completed tasks must be checked off as soon as they are implemented and verified.
4. **Backend Authority Rule:**
   - The backend (Node.js + Express) is authoritative for all business logic, access control, pricing, availability calculation, quotation deadlines, payment verification, and booking status.
   - The frontend is strictly a presentation and interaction layer. It never assumes an appointment is confirmed or payment is verified until confirmed by the backend.
5. **No Direct Database Access:**
   - The browser/frontend must never connect directly to PostgreSQL/Neon. No database connection strings, storage secret keys, or service-role keys in frontend code.
   - All communication goes through the centralized API client using `NEXT_PUBLIC_API_BASE_URL`.

---

## 2. Business Model & Domain Constraints

- **Single Independent Makeup Artist:** Glamup With Rumsha represents an independent beauty artist.
- **Client-Location Service Only:** The artist travels to the client's home or event venue. There are no studio appointments, no studio address to select, and no customer travel to the artist.
- **Guest Booking Model:** Prospective customers book as guests without creating passwords or persistent user accounts. Booking status tracking is authenticated via booking reference + phone/OTP verification.
- **Quotation & Advance Payment Flow:**
  1. Customer submits request (`requested`).
  2. Artist reviews request in dashboard, sets price, travel fee, required advance, and individual payment deadline, transitioning it to `awaiting_advance`.
  3. Customer submits payment claim with transaction proof (`payment_verification`).
  4. Artist verifies payment in dashboard, transitioning booking to `confirmed`.
  5. Service is rendered on event date, transitioning booking to `completed`.
- **Photo Consent Gate:** No portfolio photo or media can be published publicly without confirmed customer consent.

---

## 3. Technology Stack & Packages

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + Centralized Design Tokens (`src/styles/tokens.css`)
- **Server State & Data Fetching:** TanStack Query (`@tanstack/react-query`)
- **Forms & Validation:** React Hook Form + `@hookform/resolvers` + Zod
- **Date Handling:** `date-fns`
- **Icons:** `lucide-react`
- **Testing:** Vitest + Playwright

---

## 4. Visual Design System Tokens

- **Brand Palette:**
  - Ink (Primary Text): `#25201F`
  - Muted (Secondary Text): `#756B68`
  - Cream (Warm Background): `#FAF7F2`
  - Surface (Card/Modal Background): `#FFFFFF`
  - Rose (Brand Accent): `#B97978`
  - Deep Rose (Brand Accent Emphasis/Hover): `#8E5557`
  - Sand (Soft Borders): `#E9DED2`
  - Line (Dividers): `#E8E1DA`
- **Semantic Colors:**
  - Success: `#28664D`
  - Warning: `#94651D`
  - Danger: `#A33F3F`
- **Character:** Modern luxury beauty editorial — restrained, calm, generous whitespace, confident typography, subtle motion.

---

## 5. Architectural Directory Map

```text
src/
├── app/
│   ├── (public)/              # Public-facing brand & booking pages
│   ├── (dashboard)/           # Protected artist workspace
│   ├── login/                 # Artist login screen
│   ├── layout.tsx             # Root layout with QueryClientProvider
│   └── globals.css            # Base styles & token variables
├── components/
│   ├── ui/                    # Generic design primitives (Button, Input, Dialog, etc.)
│   ├── shared/                # Cross-cutting components (Header, Footer, StatusBadge)
│   └── forms/                 # FormField, FormLabel, FormMessage
├── features/
│   ├── booking/               # Public booking request & status tracking
│   ├── services/              # Service catalog display & management
│   ├── portfolio/             # Gallery display & media management
│   ├── dashboard/             # Operational overview & analytics
│   ├── payments/              # Payment claims & artist verification
│   ├── availability/          # Working hours & date blockouts
│   ├── settings/              # Business settings, UPI details, policies
│   └── auth/                  # Artist session management
├── lib/
│   ├── api/                   # client.ts, endpoints.ts, errors.ts
│   ├── date/                  # Date formatting utilities
│   ├── format/                # Currency & phone formatters
│   └── validation/            # Global Zod primitives
├── config/
│   ├── brand.ts               # Brand constants
│   ├── navigation.ts          # Nav links
│   └── routes.ts              # Type-safe routes
├── styles/
│   └── tokens.css             # Design tokens
└── types/
    └── api.ts                 # Shared DTO contracts & response shapes
```

---

## 6. Current Implementation State

- **Phase 1 Complete:**
  - Installed dependencies: `@tanstack/react-query` (^5.66.0), `react-hook-form` (^7.54.2), `@hookform/resolvers` (^3.10.0), `zod` (4.6.7), and `date-fns` (^4.1.0).
  - Environment configuration: Added `NEXT_PUBLIC_API_BASE_URL` to `.env.example` and local `.env`.
  - Design tokens: Created `src/styles/tokens.css` with approved modern luxury editorial palette (ink, muted, cream, surface, rose, rose-deep, sand, line) and semantic feedback colors.
  - Tailwind integration: Configured `src/app/globals.css` with `@theme inline` mapping tokens and typography.
  - Verification: `tsc --noEmit` and `eslint` pass with 0 errors.
- **Phase 2 Complete:**
  - API infrastructure: Built `src/types/api.ts` (shared DTO contracts), `src/lib/api/errors.ts` (`ApiException` & normalizer), `src/lib/api/endpoints.ts` (route registry), and `src/lib/api/client.ts` (fetch wrapper with 204, JSON, network error resilience).
  - Providers: Built `src/app/providers.tsx` with TanStack Query provider and integrated into root layout (`src/app/layout.tsx`).
  - Shared UI primitives: `Button`, `Input`, `Textarea`, `Select`, `Dialog`, `Skeleton`, `Card`, `Badge` in `src/components/ui/`.
  - Shared layout & feedback: `Header` (with desktop/mobile drawer), `Footer`, `PageContainer`, `PageHeader`, `StatusBadge`, `EmptyState`, `ConfirmDialog` in `src/components/shared/`.
  - Form primitives: `FormField`, `FormLabel`, `FormMessage`, `FormDescription` in `src/components/forms/`.
  - Unit tests: Added `src/lib/test/api-client.test.ts`. All 27 Vitest tests passing; TypeScript zero errors.
- **Phase 3 Complete:**
  - Public shell & layout: Implemented `src/app/(public)/layout.tsx` incorporating sticky responsive `<Header />` with mobile drawer and editorial `<Footer />` highlighting the traveling makeup artist model.
  - Public data layer: Built `src/features/services/services/public-services.service.ts`, `src/features/services/hooks/usePublicServices.ts`, `src/features/portfolio/services/public-portfolio.service.ts`, and `src/features/portfolio/hooks/usePublicPortfolio.ts` powered by TanStack Query.
  - Public Home Page (`src/app/(public)/page.tsx`): Bespoke luxury hero section, traveling artist value proposition (zero studio stress, on-location setup), signature service offerings cards, portfolio preview, and guest booking 3-step walkthrough.
  - Services Page (`src/app/(public)/services/page.tsx`): Dynamic service catalog with duration, indicative base pricing, inclusions, traveling fee disclaimer banner, skeleton loading states, and direct booking links (`/book?serviceId=...`).
  - Portfolio Page (`src/app/(public)/portfolio/page.tsx`): Category filtering (All, Bridal, Reception, Engagement, Editorial), responsive grid with hover overlays, and accessible interactive image Lightbox dialog modal.
  - Contact Page (`src/app/(public)/contact/page.tsx`): Direct WhatsApp, Instagram, and email channels, service radius & travel policy breakdown, and client FAQs.
  - Testing & Build Verification: Added `src/lib/test/public-services.test.ts`. Configured `vitest.config.mts`. All 6 Vitest test suites (29 tests) passed. Full Next.js production build (`next build`) succeeded with 100% static prerendering.
- **Phase 4 Complete:**
  - Form validation: Implemented `src/features/booking/schemas/booking.schema.ts` with Zod validation for multi-step guest booking, phone regex, address validation, lookup access, and UPI payment claim UTR verification.
  - Booking service layer & hooks: Implemented `src/features/booking/services/booking.service.ts` (`createBookingRequest`, `requestBookingAccess`, `getBookingStatus`, `submitPaymentClaim`) and `src/features/booking/hooks/useBooking.ts` (`useCreateBookingRequest`, `useBookingAccess`, `useBookingStatus`, `useSubmitPaymentClaim` with auto-invalidation and polling intervals).
  - Guest Booking Flow (`src/app/(public)/book/page.tsx`): 4-step wizard with active service selection, date/time logistics, party count, on-location address, guest details (no account required), and request confirmation screen with booking reference copy action.
  - Booking Access Lookup (`src/app/(public)/booking-access/page.tsx`): Login-free status tracking screen utilizing booking reference and phone number.
  - Booking Detail & Status Portal (`src/app/(public)/booking/[bookingId]/page.tsx` & `booking-detail-content.tsx`): Status progress timeline, quotation breakdown (service price, travel fee, advance required, balance due, payment deadline alert), UPI payment details, and payment claim submission form with explicit "awaiting verification" status feedback.
  - Verification & Build: Added unit tests in `src/lib/test/booking-flow.test.ts`. All 7 test suites (38 tests) passed. Full Next.js production build succeeded with static prerendering across all routes (`/book`, `/booking-access`, `/booking/[bookingId]`).
- **Phase 5 Complete:**
  - Artist authentication: Implemented `src/features/auth/schemas/auth.schema.ts`, `src/features/auth/services/auth.service.ts`, `src/features/auth/hooks/useAuth.ts`, and dedicated artist login screen at `src/app/login/page.tsx` with query cache clearing on sign-out.
  - Dashboard workspace shell: Implemented `src/app/(dashboard)/layout.tsx` featuring desktop & mobile sidebar navigation (`Overview`, `Requests`, `Bookings`, `Services`, `Availability`, `Portfolio`, `Settings`), artist profile indicator, and Suspense-wrapped dynamic navigation links.
  - Dashboard feature services & hooks: Implemented `src/features/dashboard/services/dashboard.service.ts` and `src/features/dashboard/hooks/useDashboard.ts` covering overview metrics, requests queue, bookings schedules, quotation generation, payment claim verification/rejection, and service status toggles.
  - Workspace Overview (`src/app/(dashboard)/dashboard/page.tsx`): Real-time metrics (pending requests, quotes awaiting advance, confirmed dates, verified revenue) and quick lists for incoming inquiries and confirmed bookings.
  - Requests Queue & Quotation Builder (`src/app/(dashboard)/dashboard/requests/page.tsx`): Inquiries list with search and interactive Quotation Builder modal (service price, travel fee, required advance, and payment deadline calculation).
  - Bookings Management & Dossier (`src/app/(dashboard)/dashboard/bookings/page.tsx` & `[bookingId]/booking-dossier-content.tsx`): Filterable bookings schedule, customer profile, on-location event logistics, quotation revision history, and authoritative Payment Claim Verification card with verify/reject actions.
  - Operations Management Pages:
    - Service Catalog (`/dashboard/services`): List services, toggle active status, add/edit service dialog.
    - Availability Manager (`/dashboard/availability`): Weekly operating hours configuration and blackout date overrides.
    - Portfolio Manager (`/dashboard/portfolio`): Publication interface enforcing mandatory client photo consent prior to publishing.
    - Settings Manager (`/dashboard/settings`): UPI ID target configuration, metropolitan travel radius baseline, and default cancellation policy.
  - Verification: Added `src/lib/test/dashboard-flow.test.ts`. All 8 test suites (43 tests) passed. Full Next.js production build (`next build`) succeeded with 0 errors across all 19 public and dashboard routes.
- **Phase 6 Complete (Testing, SEO, Quality Assurance & Production Verification):**
  - Search Engine Optimization & Social Sharing: Configured rich OpenGraph, Twitter card, canonical URL, and search engine crawler instructions in `src/app/layout.tsx`. Implemented dynamic sitemap generator at `src/app/sitemap.ts` and automated robots registry at `src/app/robots.ts` ensuring dashboard isolation (`/dashboard/`, `/login`) from search indexing.
  - Resilient Error Boundaries & Fallbacks: Created luxury-themed global runtime error boundary (`src/app/error.tsx`) with recovery action and custom 404 page (`src/app/not-found.tsx`).
  - Core Domain Invariants & Rules Testing: Authored comprehensive test suite in `src/lib/test/domain-invariants.test.ts` covering travel-only makeup artist constraint, guest booking invariants (no password/account creation), quotation and payment verification requirements, and mandatory client photo consent gates.
  - Complete Quality Verification:
    - Vitest unit & integration tests: All 9 test suites and 49 tests passing cleanly.
    - TypeScript compilation: `npm run typecheck` passes with zero errors.
    - Code quality & linting: `npm run lint` passes with zero errors.
    - Next.js production build (`next build`): 100% successful compilation across all 21 static and partially prerendered routes (`/`, `/_not-found`, `/book`, `/booking-access`, `/booking/[bookingId]`, `/contact`, `/dashboard`, `/dashboard/availability`, `/dashboard/bookings`, `/dashboard/bookings/[bookingId]`, `/dashboard/portfolio`, `/dashboard/requests`, `/dashboard/services`, `/dashboard/settings`, `/login`, `/portfolio`, `/robots.txt`, `/services`, `/sitemap.xml`).
- **Phase 7 Complete (Live Backend API Integration & E2E Verification):**
  - Configured local environment with `.env.local` pointing `NEXT_PUBLIC_API_BASE_URL` to `http://localhost:4000/api/v1`.
  - Harmonized API client layer (`src/lib/api/client.ts`) to automatically unwrap standard Express `{ data, meta }` response envelopes while preserving fallback compatibility.
  - Enhanced error normalization (`src/lib/api/errors.ts`) to unwrap nested backend error structures (`{ error: { code, message, details }, requestId }`) and map Zod validation issues directly to form `fieldErrors`.
  - Upgraded guest booking service (`src/features/booking/services/booking.service.ts`) with high-entropy access token persistence (`localStorage`) upon booking request creation and access verification, and bearer token header transmission for status tracking and payment claims.
  - Aligned artist authentication (`src/features/auth/services/auth.service.ts`) with `OWNER_LOGIN_SECRET` credentials and cookie-based session hydration.
  - Enhanced dashboard data layer (`src/features/dashboard/services/dashboard.service.ts`) to wire real-time overview metrics, requests queue, quotations issuing, payment claim verification/rejection, and active service toggles.
  - Live End-to-End Test: Verified full real-world lifecycle against running Express/Neon backend:
    1. Service Catalog discovery: 3 live services loaded from Neon DB.
    2. Business Profile: Public profile and travel policies loaded.
    3. Guest Booking creation: Booking created atomically with reference and access token.
    4. Guest Access verification: Verified with booking reference + customer phone.
    5. Artist Login: Authenticated with owner secret, receiving 24hr session cookie.
    6. Dashboard Overview: Live counts for pending requests, quotes, confirmed bookings, and verified revenue.
    7. Quotation Issuance: Issued quote revision 1 with payment deadline.
    8. Payment Claim submission: Customer submitted UPI UTR claim.
    9. Payment Verification: Artist verified claim, moving booking to `confirmed` status.
- **Milestone Status:** All Frontend Phases & Backend Integration completed and 100% verified.
- **Git State:** All modifications and files remain **strictly uncommitted** in the working tree per the user safety rule. ZERO Git commits made. Awaiting explicit user command.
