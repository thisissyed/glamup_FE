# Glamup With Rumsha — Frontend Architecture

**Status:** Frontend implementation specification  
**Scope:** Frontend only. The Node.js/TypeScript/Express backend is a separate application.

## 1. Product context

Glamup With Rumsha is a single independent makeup artist's business. The artist travels to customers' locations. The MVP does not offer studio appointments, customer accounts, multi-business switching, staff management, or a customer-facing marketplace.

The frontend has two experiences:

1. **Public website:** brand discovery, services, portfolio, booking request, quote/payment instructions, and booking status access.
2. **Artist dashboard:** protected operational workspace for requests, quotations, payment claims, bookings, services, availability, portfolio content, and business settings.

The UI must never imply that submitting a booking request confirms an appointment. Confirmation happens only after the backend verifies the required advance payment.

## 2. Frontend stack

Use the existing Next.js App Router project with:

- Next.js App Router
- React
- TypeScript in strict mode
- Tailwind CSS
- shadcn/ui primitives where appropriate
- React Hook Form + Zod for form state and validation
- TanStack Query for server state, caching, retries, and invalidation
- A single typed API client built on `fetch`
- `date-fns` for date formatting and calendar calculations
- `lucide-react` for icons

Do not introduce a second frontend framework, a second styling system, or a second data-fetching library without an approved architecture change.

## 3. Application boundaries

```text
Browser
  |
  v
Next.js Frontend
  |-- Public routes
  |-- Dashboard routes
  |-- Shared UI/design system
  |-- Feature modules
  |-- Typed API client
  |
  | HTTPS JSON / multipart upload requests
  v
Node.js + TypeScript + Express API
  |
  v
Neon PostgreSQL + object storage
```

Frontend responsibilities:
- Render screens and interaction states.
- Collect and validate user input for usability.
- Call documented backend endpoints.
- Display backend validation and business-rule errors.
- Keep public and dashboard navigation separate.
- Upload files using backend-issued upload instructions where the backend supports them.

Backend responsibilities:
- Authentication and authorization.
- Final validation and business rules.
- Availability checks and booking conflict prevention.
- Quotation calculations and deadlines.
- Payment claim verification and booking confirmation.
- Persistence, file authorization, and secrets.

The browser must never connect directly to Neon PostgreSQL or contain database credentials, storage secret keys, payment secrets, or admin authorization logic.

## 4. Route map

```text
src/app/
  (public)/
    page.tsx
    services/page.tsx
    portfolio/page.tsx
    book/page.tsx
    booking/[bookingId]/page.tsx
    booking-access/page.tsx
    contact/page.tsx
  (dashboard)/
    dashboard/
      layout.tsx
      page.tsx
      requests/page.tsx
      bookings/page.tsx
      bookings/[bookingId]/page.tsx
      services/page.tsx
      availability/page.tsx
      portfolio/page.tsx
      settings/page.tsx
  layout.tsx
  globals.css
  not-found.tsx
  error.tsx
```

Use route groups to separate public and dashboard layouts without adding URL segments. Do not put all screens into one page component.

## 5. Centralized source structure

```text
src/
  app/
    (public)/
    (dashboard)/
    api/                         # Only frontend-owned Next handlers if genuinely required
    layout.tsx
    globals.css
  components/
    ui/                          # Shared primitive components only
    shared/                      # Header, footer, page shell, status badge
    forms/                       # Reusable field wrappers and form controls
  features/
    booking/
      components/
      hooks/
      schemas/
      services/
      types/
    services/
    portfolio/
    dashboard/
    payments/
    availability/
    settings/
  lib/
    api/
      client.ts
      errors.ts
      endpoints.ts
    auth/
    date/
    format/
    validation/
  config/
    brand.ts
    navigation.ts
    routes.ts
  styles/
    tokens.css
  types/
    api.ts
```

Rules:
- Feature-specific UI, hooks, schemas, and types live inside that feature.
- `components/ui` contains generic reusable primitives, not business-specific components.
- `components/shared` contains cross-feature layout and presentation components.
- `lib` contains infrastructure helpers, not page-specific business logic.
- `config` contains static configuration only.
- Do not create a file for a one-line wrapper unless it improves reuse or clarity.
- Do not create parallel `utils`, `helpers`, `common`, and `shared` folders with overlapping purposes.

## 6. Data and API architecture

All backend calls must pass through `src/lib/api/client.ts` or a typed feature service that uses that client. Components must not construct arbitrary API URLs or duplicate fetch/error handling.

- `endpoints.ts` owns endpoint paths.
- `client.ts` owns base URL, headers, credentials, JSON parsing, and common error handling.
- Feature `services/` files own endpoint-specific request/response typing and calls.
- TanStack Query hooks own query keys, cache policy, mutations, and invalidation.
- Forms own client-side validation schemas; the backend remains authoritative.

Use environment variable `NEXT_PUBLIC_API_BASE_URL` for the public API origin. Never expose secret values through `NEXT_PUBLIC_*`.

## 7. State management

Use the smallest state mechanism that fits:
- Component state for local UI toggles and temporary form steps.
- React Hook Form for form state.
- TanStack Query for backend/server state.
- URL search parameters for shareable filters, pagination, and tabs when appropriate.
- Do not add Redux or Zustand for the MVP unless a concrete cross-route client-state requirement is demonstrated.

Do not copy API data into global client state. Invalidate or update the relevant query after mutations.

## 8. Responsive behavior

Design mobile-first. Public booking must be comfortable on a narrow phone. Dashboard tables must become cards or horizontally scrollable only when necessary; do not shrink text until it becomes unreadable.

Primary breakpoints should follow Tailwind defaults unless the design system documents a reason to change them. Test at 360px, 390px, 768px, 1024px, and 1440px widths.

## 9. Accessibility and quality

- Semantic HTML and correct heading order.
- Every form control has a visible label.
- Keyboard-operable menus, dialogs, tabs, and date selection.
- Visible focus states.
- Sufficient text and control contrast.
- Error messages associated with fields.
- Status is conveyed by text and not color alone.
- Images have meaningful alt text; decorative images use empty alt text.
- Respect reduced-motion preferences.
- Avoid autoplay audio/video.

## 10. Non-goals

No direct database access, no frontend-enforced authorization, no duplicate backend rules, no customer registration requirement for initial booking, no studio booking flow, no multi-tenant admin interface, and no premature state-management framework.

## 11. Architecture acceptance criteria

- Every backend request uses the centralized API client.
- Shared UI is implemented once and reused.
- Feature logic is grouped by feature.
- Public and dashboard layouts are separate.
- No secrets are present in client bundles.
- No page contains a large collection of unrelated feature logic.
- A new feature can be added without copying another feature's API client, status component, form primitives, or styling tokens.
