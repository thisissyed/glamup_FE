# Glamup with Rumsha — Frontend Implementation Plan

## 1. Executive Summary & Architectural Overview

Glamup With Rumsha is the dedicated digital brand presence and booking application for an independent makeup artist who travels to clients' venues and homes.

### System Decoupling
- **Frontend (this repository):** Next.js App Router (React, TypeScript, Tailwind CSS, TanStack Query, React Hook Form, Zod, date-fns).
- **Backend (separate application):** Node.js + TypeScript + Express REST API backed by Neon PostgreSQL and object storage.
- **Integration Boundary:** Centralized typed `fetch` API client (`NEXT_PUBLIC_API_BASE_URL`). The frontend never connects directly to PostgreSQL, stores no database credentials, and treats the backend as the sole authority for business logic, status transitions, availability, and pricing.

---

## 2. Core Constraints & Guardrails

1. **Travel-Only Service Model:** The artist travels to the client's venue/home. No studio address, studio selection, or customer travel to a studio is offered.
2. **No Customer Account Friction:** Customers submit booking requests as guests with phone verification/OTP access. No customer passwords or registration.
3. **No False Certainty:**
   - Booking submission produces a `requested` state, NOT a confirmed appointment.
   - Quotation issuance produces an `awaiting_advance` state with a specific payment deadline.
   - Customer payment submission produces a `payment_verification` claim, NOT a confirmed booking.
   - Confirmation occurs **only** after artist verifies the advance payment via the backend.
4. **Git Safety:** NEVER create commits or stage files without explicit user instruction.
5. **Living Context & Tracking:** Keep `CONTEXT.md` updated upon significant architectural changes; update `TASK_LIST.md` continuously as tasks complete.

---

## 3. Phase-by-Phase Implementation Plan

### Phase 1: Environment, Dependencies & Design System Foundation
- Update `package.json` to install `@tanstack/react-query`, `react-hook-form`, `@hookform/resolvers`, `zod`, and `date-fns`.
- Configure `NEXT_PUBLIC_API_BASE_URL` in `.env.example`.
- Build the centralized design token system in `src/styles/tokens.css`:
  - Ink (`#25201F`), Muted (`#756B68`), Cream (`#FAF7F2`), Surface (`#FFFFFF`), Rose (`#B97978`), Deep Rose (`#8E5557`), Sand (`#E9DED2`), Line (`#E8E1DA`).
  - Semantic colors: Success (`#28664D`), Warning (`#94651D`), Danger (`#A33F3F`).
  - Fluid typography scale (display serif + modern sans-serif).
- Configure `src/app/globals.css` with token variables and reset styles.

### Phase 2: Centralized API Infrastructure & Shared Primitives
- Implement `src/lib/api/errors.ts`: Unified `ApiError` normalization (`code`, `message`, `fieldErrors`, `requestId`).
- Implement `src/lib/api/client.ts`: Resilient `apiRequest<T>()` with JSON parsing, `204 No Content` handling, credentials, and network error mapping.
- Implement `src/lib/api/endpoints.ts`: Centralized registry of all public, booking, and dashboard API paths.
- Setup TanStack Query client and root provider wrapper.
- Build generic reusable UI primitives in `src/components/ui/`:
  - `Button`, `Input`, `Textarea`, `Select`, `Dialog`, `Skeleton`, `Badge`, `Card`.
- Build cross-cutting shared components in `src/components/shared/`:
  - `Header`, `Footer`, `PageContainer`, `StatusBadge`, `EmptyState`, `ConfirmDialog`.
- Build form wrappers in `src/components/forms/`:
  - `FormField`, `FormLabel`, `FormMessage`, `FormDescription`.

### Phase 3: Public Website & Brand Discovery Experience
- Public layout shell and responsive navigation (desktop + mobile drawer).
- **Home Page (`/(public)/page.tsx`):**
  - Editorial hero section, brand story, service highlights, curated portfolio, and direct booking CTA.
- **Services Page (`/(public)/services/page.tsx`):**
  - Active services grid with duration, descriptions, and indicative prices.
- **Portfolio Page (`/(public)/portfolio/page.tsx`):**
  - Category filters (Bridal, Editorial, Party), lightbox viewer, and strict consent-cleared media filtering.
- **Contact Page (`/(public)/contact/page.tsx`):**
  - Direct inquiry channels, travel radius information, and business hours.

### Phase 4: Guest Booking & Customer Status Portal
- **Booking Request Workflow (`/(public)/book/page.tsx`):**
  - Step 1: Service selection.
  - Step 2: Event details (date, preferred time, people count, event venue address).
  - Step 3: Customer contact info (name, phone, notes).
  - Step 4: Transparent request review stating this is an inquiry, not guaranteed availability.
  - Idempotent submission returning a unique `bookingReference`.
- **Customer Booking Access & Tracking (`/(public)/booking-access/` & `/booking/[bookingId]/`):**
  - Secure phone/OTP verification for booking access.
  - Visual status progress bar.
  - Active quotation breakdown (total, travel fee, advance required, payment deadline).
  - Payment instructions (UPI ID / QR asset) and payment claim submission form.

### Phase 5: Artist Operations Dashboard
- **Authentication (`/login/page.tsx`):**
  - Artist email/password authentication via backend `/auth/login`.
  - Session verification and protected route guard in `(dashboard)/dashboard/layout.tsx`.
- **Dashboard Overview (`/(dashboard)/dashboard/page.tsx`):**
  - High-level KPIs: pending requests, pending verifications, upcoming confirmed bookings.
- **Requests Queue (`/(dashboard)/dashboard/requests/page.tsx`):**
  - Request review, quote builder modal (setting custom travel fee, advance amount, payment deadline), and rejection with reason.
- **Bookings Management (`/(dashboard)/dashboard/bookings/`):**
  - Calendar schedule and list views with status filters.
  - Booking dossier: customer details, event location, quote revision history, payment transactions.
  - Payment verification tool: verify or reject customer payment claims.
- **Catalog & Schedule Management:**
  - Services manager (`/dashboard/services`): CRUD, active/inactive toggle.
  - Availability manager (`/dashboard/availability`): recurring hours, date overrides, travel buffers.
  - Portfolio manager (`/dashboard/portfolio`): media uploads with mandatory photo consent check.
  - Business settings (`/dashboard/settings`): travel radius, cancellation terms, UPI details.

### Phase 6: Testing, Polish & Quality Assurance
- Unit test suite for API client, error normalization, and Zod schemas.
- Component tests for booking flow and dashboard state updates.
- Accessibility verification (WCAG 2.1 AA keyboard nav, ARIA attributes, contrast ratios).
- Performance validation: Next.js production build check (`npm run build`).

---

## 4. Governance & Maintenance Rules

- **Living Context File:** Every major architecture decision or milestone completion must be recorded in `CONTEXT.md`.
- **Living Task List:** Completed sub-tasks must be marked off in `TASK_LIST.md` immediately upon verification.
- **No Direct Commits:** Changes remain staged or unstaged until the user explicitly directs a Git commit.
