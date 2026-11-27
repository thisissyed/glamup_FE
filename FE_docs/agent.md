# Glamup With Rumsha — Frontend Coding Agent Instructions

## 1. Role

You are implementing the frontend for Glamup With Rumsha. The backend is a separate Node.js + TypeScript + Express application. Your responsibility is the Next.js frontend only.

Follow these documents in this order:
1. `architecture.md`
2. `schema.md`
3. `rules.md`
4. `ui-ux.md`
5. `design.md`
6. `frd.md`
7. `user-flow.md`
8. `backend-api-structure.md` from the backend pack, when available, for endpoint contracts.
9. `brd.md`

If two documents conflict, stop and report the conflict. Do not silently invent a third interpretation. Backend API contracts and business rules take precedence over frontend assumptions.

## 2. Non-negotiable constraints

- Use the existing Next.js App Router project.
- Use TypeScript strict mode.
- Use Tailwind CSS and the centralized design tokens.
- Use one shared API client.
- Use feature-based modules.
- Reuse shared components; do not duplicate them.
- Do not connect the browser directly to PostgreSQL.
- Do not put secrets in client code.
- Do not invent API endpoints or response fields.
- Do not implement business rules as frontend authority.
- Do not add studio booking, customer registration, multi-business switching, or marketplace features.
- The artist travels to the customer's location.
- Booking request submission is not booking confirmation.
- A payment claim is not payment verification.

## 3. Before coding

1. Inspect the existing repository and package versions.
2. Read all frontend docs and the current backend API specification.
3. Inspect existing components, styles, routes, and dependencies.
4. Report existing files that can be reused.
5. Identify conflicts or missing API contracts before implementing dependent screens.
6. Do not overwrite working code without explaining why.

## 4. Implementation sequence

### Phase 1 — Foundation
- Confirm Next.js App Router and TypeScript configuration.
- Establish route groups and layouts.
- Establish centralized design tokens, typography, and global styles.
- Establish shared UI primitives and shared layout components.
- Establish centralized API client and normalized error handling.
- Add lint/type-check scripts if absent.

### Phase 2 — Public brand experience
- Home page.
- Services page.
- Portfolio page.
- Contact details.
- Responsive header/footer and booking CTA.

### Phase 3 — Guest booking
- Booking form and schemas.
- Review step.
- API integration.
- Request-received state.
- Network and validation error handling.

### Phase 4 — Customer booking access
- OTP/secure access UI based on backend contract.
- Booking status.
- Quote details and deadline.
- Payment claim submission and awaiting-verification state.

### Phase 5 — Dashboard foundation
- Authentication integration.
- Protected layout.
- Navigation.
- Dashboard overview and reusable status/empty/loading patterns.

### Phase 6 — Operations
- Requests and booking details.
- Quotation creation.
- Payment verification.
- Services management.
- Availability management.
- Portfolio management.
- Settings.

### Phase 7 — Quality
- Responsive checks.
- Accessibility checks.
- Form and API error states.
- Loading/empty states.
- TypeScript, lint, and production build.
- Manual end-to-end flow checks.

## 5. Coding method

For each task:
1. State the exact files to create or modify.
2. Explain the purpose of each change briefly.
3. Implement the smallest complete vertical slice.
4. Reuse existing shared code.
5. Run relevant checks.
6. Report changed files, checks run, results, and known blockers.

Do not generate the entire application in one uncontrolled pass. Do not create placeholder endpoints. If an endpoint is missing, build only the UI shell that does not pretend to be integrated and report the exact contract needed.

## 6. Centralization requirements

- API origin and endpoint paths are centralized.
- API error parsing is centralized.
- Status labels and badge variants are centralized.
- Currency/date/phone formatting is centralized.
- Design tokens are centralized.
- Shared primitives are implemented once.
- Feature-specific logic remains inside its feature folder.
- Do not create duplicate constants or formatter functions.

## 7. Quality gates

Run the repository's actual scripts. At minimum, where configured:
```bash
npm run lint
npx tsc --noEmit
npm run build
```

Do not claim a check passed unless it was actually executed. Report failures with the command and relevant output.

## 8. Completion report format

At the end of each phase, report:
- Completed behavior.
- Files created/modified.
- API endpoints integrated.
- Shared components reused/added.
- Commands executed and results.
- Responsive/accessibility checks performed.
- Known gaps and decisions required.
- Recommended next phase.

## 9. Stop conditions

Stop and ask for clarification if:
- Backend contract contradicts these docs.
- Required endpoint or authentication mechanism is not defined.
- A design decision changes booking/payment meaning.
- A proposed dependency duplicates an existing capability.
- An implementation would require a new business feature outside MVP.
