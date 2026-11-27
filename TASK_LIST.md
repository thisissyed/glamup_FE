# Glamup with Rumsha — Phase-Wise Task List

> **Rule:** Update this file continuously as tasks are completed. Do not mark items as checked without completing and verifying them. Do not create Git commits without explicit user instruction.

---

## Phase 1: Environment, Dependencies & Design System Foundation
- [x] **1.1 Dependency Installation**
  - [x] Install `@tanstack/react-query`
  - [x] Install `react-hook-form` and `@hookform/resolvers`
  - [x] Install `zod`
  - [x] Install `date-fns`
  - [x] Verify `package.json` and resolve peer dependencies
- [x] **1.2 Environment Configuration**
  - [x] Add `NEXT_PUBLIC_API_BASE_URL` to `.env.example`
  - [x] Ensure local `.env` is configured with placeholder/development API base URL
- [x] **1.3 Centralized Design Tokens**
  - [x] Create `src/styles/tokens.css` with approved brand palette (`ink`, `muted`, `cream`, `surface`, `rose`, `rose-deep`, `sand`, `line`)
  - [x] Add semantic tokens (`success`, `warning`, `danger`) and typography variables
  - [x] Import `tokens.css` in `src/app/globals.css` and configure Tailwind CSS variables
- [x] **1.4 Verification**
  - [x] Run `npm run typecheck`
  - [x] Run `npm run lint`

---

## Phase 2: Centralized API Infrastructure & Shared Primitives
- [x] **2.1 Core API Client Layer**
  - [x] Implement `src/lib/api/errors.ts` (`ApiError` type and response normalizer)
  - [x] Implement `src/lib/api/client.ts` (`apiRequest<T>()` with JSON/204/credentials/network error handling)
  - [x] Implement `src/lib/api/endpoints.ts` (centralized endpoint paths registry)
  - [x] Create TanStack Query client & root provider wrapper (`src/app/providers.tsx`)
- [x] **2.2 Shared UI Primitives (`src/components/ui/`)**
  - [x] `Button` (with primary rose, outline, ghost, loading state)
  - [x] `Input` and `Textarea`
  - [x] `Select` / Dropdown primitives
  - [x] `Dialog` / Modal primitive
  - [x] `Skeleton` loading placeholder
  - [x] `Card` and `Badge`
- [x] **2.3 Shared Layout & Feedback Components (`src/components/shared/`)**
  - [x] `Header` and Navigation
  - [x] `Footer`
  - [x] `PageContainer` and `PageHeader`
  - [x] `StatusBadge` (mapping booking and payment status variants)
  - [x] `EmptyState`
  - [x] `ConfirmDialog`
- [x] **2.4 Form Infrastructure (`src/components/forms/`)**
  - [x] `FormField`, `FormLabel`, `FormMessage`, `FormDescription`
- [x] **2.5 Unit Verification**
  - [x] Write unit test for `src/lib/api/client.ts`
  - [x] Write unit test for `src/lib/api/errors.ts`
  - [x] Run `npm run test`

---

## Phase 3: Public Website & Brand Discovery Experience
- [x] **3.1 Public Layout & Shell**
  - [x] Implement responsive public navigation and mobile drawer in `src/app/(public)/layout.tsx`
  - [x] Implement brand footer with service area info and social links
- [x] **3.2 Home Page (`src/app/(public)/page.tsx`)**
  - [x] Hero section with editorial photography and brand tagline
  - [x] Artist positioning statement (traveling makeup artist to client location)
  - [x] Service highlights preview
  - [x] Curated portfolio preview
  - [x] Prominent "Book Now" CTA
- [x] **3.3 Services Page (`src/app/(public)/services/page.tsx`)**
  - [x] Feature hook `usePublicServices` and service API call
  - [x] Service cards with duration, description, and indicative pricing
  - [x] Empty and skeleton loading states
- [x] **3.4 Portfolio Gallery (`src/app/(public)/portfolio/page.tsx`)**
  - [x] Feature hook `usePublicPortfolio`
  - [x] Category filter pills (Bridal, Editorial, Party, Occasion)
  - [x] Image/video gallery grid with lightbox preview
  - [x] Filter enforcement (consent-cleared and published items only)
- [x] **3.5 Contact Page (`src/app/(public)/contact/page.tsx`)**
  - [x] Direct inquiry contacts, service radius notice, and FAQs
- [x] **3.6 Verification**
  - [x] Validate responsive rendering across mobile (360px) and desktop
  - [x] Run `npm run build`

---

## Phase 4: Guest Booking & Customer Status Portal
- [x] **4.1 Guest Booking Form (`src/app/(public)/book/page.tsx`)**
  - [x] Booking schema with Zod validation in `features/booking/schemas/booking.schema.ts`
  - [x] Step 1: Active service selection
  - [x] Step 2: Event date, preferred start time, people count, customer venue address
  - [x] Step 3: Customer full name, phone number (E.164), optional notes (no account creation)
  - [x] Step 4: Summary review with clear disclaimer that appointment is an inquiry awaiting review
  - [x] Idempotent submission hook `useCreateBookingRequest`
  - [x] Success screen displaying generated `bookingReference`
- [x] **4.2 Booking Access & Verification (`src/app/(public)/booking-access/page.tsx`)**
  - [x] Reference lookup + phone OTP / access token form
  - [x] Redirect to secure booking detail page
- [x] **4.3 Booking Detail & Payment Claim (`src/app/(public)/booking/[bookingId]/page.tsx`)**
  - [x] Status timeline visualizer (`requested` → `quoted` → `awaiting_advance` → `payment_verification` → `confirmed`)
  - [x] Active quotation breakdown (total quote, travel fee, required advance, payment deadline)
  - [x] Quotation history viewer for earlier revisions
  - [x] UPI QR asset display and payment instructions
  - [x] Payment claim submission form (transaction reference, payment method, claimed amount)
  - [x] Immediate feedback display ("Payment Submitted — Awaiting Verification")
- [x] **4.4 Verification**
  - [x] Write Zod validation unit tests for booking request & payment claim
  - [x] Run `npm run test`

---

## Phase 5: Artist Operations Dashboard
- [x] **5.1 Artist Authentication**
  - [x] Login screen (`src/app/login/page.tsx`) with email and password
  - [x] Auth service and hook (`features/auth/services/auth.service.ts`)
  - [x] Protected dashboard route guard in `src/app/(dashboard)/layout.tsx`
  - [x] Sign-out functionality and query cache clearing
- [x] **5.2 Dashboard Overview (`src/app/(dashboard)/dashboard/page.tsx`)**
  - [x] Metrics cards: pending requests, quotes awaiting payment, upcoming confirmed bookings
  - [x] Recent requests and upcoming events quick list
- [x] **5.3 Requests Queue (`src/app/(dashboard)/dashboard/requests/page.tsx`)**
  - [x] Incoming requests list with search and filter
  - [x] Request details drawer/modal
  - [x] Quotation Builder Modal: input service price, travel fee, advance required, individual payment deadline
  - [x] Rejection dialog with reason prompt
- [x] **5.4 Bookings Management (`src/app/(dashboard)/dashboard/bookings/`)**
  - [x] Bookings schedule list and date/status filter (`confirmed`, `payment_verification`, `completed`, `cancelled`)
  - [x] Booking dossier (`/dashboard/bookings/[bookingId]`): customer info, location details, quote history, payment claims
  - [x] Payment Verification action: verify or reject customer payment claim with authoritative status update
- [x] **5.5 Service Catalog Management (`src/app/(dashboard)/dashboard/services/page.tsx`)**
  - [x] List existing services with pricing, duration, and display order
  - [x] Create / Edit service dialog with Zod validation
  - [x] Activate / Deactivate toggle
- [x] **5.6 Availability Management (`src/app/(dashboard)/dashboard/availability/page.tsx`)**
  - [x] Weekly working hours editor
  - [x] Blocked date override manager
- [x] **5.7 Portfolio Management (`src/app/(dashboard)/dashboard/portfolio/page.tsx`)**
  - [x] Media item upload interface
  - [x] Metadata form: title, description, category, display order
  - [x] Mandatory client consent checkbox prior to publishing
  - [x] Publish / Unpublish toggle and item deletion
- [x] **5.8 Settings Management (`src/app/(dashboard)/dashboard/settings/page.tsx`)**
  - [x] Business profile, service area radius, travel fee policies
  - [x] UPI ID and QR code configuration
  - [x] Cancellation policy template editor
- [x] **5.9 Verification**
  - [x] Verify role-based navigation and route guards
  - [x] Run `npm run typecheck` && `npm run lint`

---

## Phase 6: Testing, Polish & Quality Assurance
- [x] **6.1 Comprehensive Unit & Integration Tests**
  - [x] Test API client error states and retries
  - [x] Test booking form validation rules
  - [x] Test quotation generation schema
  - [x] Test payment verification display invariants
- [x] **6.2 Accessibility & Mobile Optimization**
  - [x] Verify responsive layout down to 360px viewport width
  - [x] Ensure full keyboard accessibility and screen-reader labels on forms and modals
- [x] **6.3 Final Production Build Validation**
  - [x] Run `npm run typecheck`
  - [x] Run `npm run lint`
  - [x] Run `npm run test`
  - [x] Run `npm run build`
- [x] **6.4 Backend API Integration & Live Verification**
  - [x] Configure `.env.local` with `NEXT_PUBLIC_API_BASE_URL`
  - [x] Integrate standard `{ data, meta }` response unwrapping in `client.ts`
  - [x] Support nested error detail normalization in `errors.ts`
  - [x] Implement guest access token persistence and Authorization header transmission in `booking.service.ts`
  - [x] Implement artist owner secret authentication in `auth.service.ts`
  - [x] Wire live dashboard overview, quotation creation, and payment verification in `dashboard.service.ts`
  - [x] Verify live E2E lifecycle (Services → Booking → Quotation → Payment Claim → Payment Verification → Confirmed)
- [ ] **6.5 User Review & Approval**
  - [ ] Present completed Milestone for user inspection
  - [ ] Await explicit command before creating any Git commit
