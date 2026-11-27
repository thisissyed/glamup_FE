# Glamup With Rumsha — Frontend Implementation Rules

## 1. Core rules

1. Backend is authoritative for business logic, access control, prices, availability, quotation deadlines, payment verification, and booking status.
2. The frontend is a presentation and interaction layer.
3. All API requests go through the centralized API client.
4. Shared components are created once and reused; do not copy/paste variants between pages.
5. Use feature folders for feature-specific components, hooks, schemas, and services.
6. Do not add dependencies without a concrete requirement.
7. Do not create generic abstractions before at least two real use cases exist.
8. Do not add comments that merely repeat the code. Explain non-obvious constraints only.

## 2. Component ownership

- `components/ui`: generic primitives such as Button, Input, Dialog, Select, Skeleton.
- `components/shared`: Header, Footer, PageContainer, StatusBadge, EmptyState, ConfirmDialog.
- `components/forms`: shared form field wrappers and input compositions.
- `features/<feature>/components`: components used by that feature only.
- Route `page.tsx`: composition and route-level data loading, not a 500-line implementation.

Do not create a second Button, Badge, Modal, or Input because one screen needs a different color. Extend the shared primitive through documented variants.

## 3. Styling rules

- Use design tokens for color, typography, radius, spacing, shadows, and motion.
- Tailwind utility classes are allowed for layout and one-off composition.
- Repeated visual patterns must become a shared component or token, not repeated long class strings.
- Do not use inline style objects for normal styling.
- Do not introduce CSS modules, styled-components, and a second design system alongside Tailwind.
- Avoid arbitrary hex values in feature components; add approved brand tokens centrally.
- Keep `globals.css` limited to global resets, font registration, token imports, and base styles.

## 4. API rules

- Components must not call `fetch` directly.
- Feature services call the centralized API client.
- Query hooks own cache keys and invalidation.
- Do not hardcode API origins or endpoint paths inside components.
- Handle loading, empty, error, and success states.
- Parse API errors through one shared error normalizer.
- Never expose secrets or admin credentials to the browser.

## 5. Forms

- Use React Hook Form and Zod for complex forms.
- Reuse field wrappers and validation messages.
- Client validation improves usability; backend validation is final.
- Disable submit while a mutation is pending.
- Preserve user input on recoverable failures.
- Show field-specific backend errors where possible.
- Do not accept price, status, verification, or role values from public users as trusted values.

## 6. Booking-specific rules

- Booking submission means “request received,” not “booking confirmed.”
- The frontend must not promise availability from a calendar display alone.
- The artist's travel-to-customer model is the only MVP service mode.
- No studio location, studio appointment toggle, or multi-branch selection in MVP.
- A customer does not need to register to submit a request.
- Booking access uses the backend's secure verification flow.
- A payment screenshot or claim never changes the UI to “paid” or “confirmed” unless the backend says it is verified/confirmed.
- Quote deadlines must be displayed with timezone-aware formatting.

## 7. Media upload rules

- Do not upload large media through a normal JSON endpoint.
- Use the backend's documented upload flow, such as a signed upload URL or resumable upload session.
- Validate allowed MIME type and size for early feedback, but backend validates again.
- Show progress, cancellation where supported, retry, and processing state.
- Do not store binary media in frontend source or PostgreSQL.
- Do not publish portfolio media until the artist has confirmed consent.

## 8. Accessibility rules

- All interactive elements must work with keyboard.
- Do not remove focus outlines without an equivalent visible focus style.
- Use buttons for actions and links for navigation.
- Associate labels and error messages with form controls.
- Announce asynchronous status updates appropriately.
- Do not use color alone to convey booking/payment state.
- Respect reduced-motion settings.

## 9. Code hygiene

- Strict TypeScript; avoid `any`.
- No duplicate endpoint constants, status labels, formatters, or validation rules.
- No circular imports.
- No giant barrel files that hide dependencies or create cycles.
- Use named exports by default; default export only where required by Next.js route conventions.
- Delete dead code and unused dependencies.
- Do not suppress TypeScript/ESLint errors without documenting the exact reason.
- Keep secrets in server-only environment variables.

## 10. Definition of done

A frontend task is complete only when:
- It follows the route and folder architecture.
- It uses shared design tokens/components.
- It uses the centralized API client.
- Loading, empty, error, and success states are handled.
- Mobile and desktop layouts are checked.
- Keyboard and form-label behavior are checked.
- TypeScript and lint checks pass.
- No backend business rule has been reimplemented as the source of truth.
