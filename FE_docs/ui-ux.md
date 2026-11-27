# Glamup With Rumsha — UI/UX Specification

## 1. Experience direction

**Design character:** premium beauty editorial — elegant, warm, calm, modern, and trustworthy.

The interface should feel like a carefully art-directed independent beauty brand, not a generic salon booking template or an overloaded SaaS admin theme.

Premium does not mean excessive ornament. Use:
- Strong photography.
- Generous whitespace.
- Confident typography.
- Restrained color.
- Clear content hierarchy.
- Deliberate, subtle motion.
- Short and reassuring interactions.

## 2. User experience principles

1. **Trust before conversion:** show real work, service details, and clear service-location information.
2. **Mobile-first booking:** the most important customer task must be easy on a phone.
3. **No false certainty:** distinguish request received, quote issued, payment submitted, payment verified, and booking confirmed.
4. **Progressive disclosure:** ask only for information needed at each step.
5. **One primary action per view:** avoid competing CTAs.
6. **Predictability:** use consistent navigation, buttons, fields, status labels, and feedback.
7. **Respect privacy:** do not expose customer details or payment evidence publicly.

## 3. Public information architecture

Primary navigation:
- Home
- Services
- Portfolio
- About
- Contact
- Book Now (primary CTA)

Mobile navigation:
- Compact brand mark.
- Menu button with accessible expanded state.
- Persistent or clearly visible Book Now action, without covering content.

Home page content order:
1. Hero: brand promise, concise supporting copy, primary Book Now CTA.
2. Selected portfolio imagery.
3. Services overview.
4. “Makeup at your location” explanation.
5. Simple booking process: request → artist review/quote → advance verification → confirmation.
6. About the artist.
7. Testimonials only when genuine and approved.
8. Contact and footer.

Do not invent testimonials, awards, client counts, years of experience, certifications, or service guarantees.

## 4. Booking UX

Use a short multi-step flow with a visible progress indicator:
1. Service.
2. Event details and location.
3. Contact details.
4. Review and submit.

Requirements:
- Preserve entered data when moving backward.
- Clearly label required/optional fields.
- Show date/time as preferred request details, not a confirmed slot.
- Address entry should explain that the artist travels to the customer.
- Provide a review summary before submission.
- On success, show booking reference and next step.
- Do not force account creation.
- Do not ask for payment before the artist has issued a quote.

## 5. Customer booking status UX

Use a clear vertical status timeline:
- Request received.
- Artist review / quotation.
- Advance payment required.
- Payment submitted / awaiting verification.
- Confirmed, or the relevant terminal state.

Only show stages supported by the backend response. Use a short explanation and one next action. Quote deadline must be visually clear and formatted in India time unless the backend returns another applicable timezone.

## 6. Dashboard UX

Dashboard should prioritize action, not decoration.

Overview:
- New requests.
- Quotes awaiting customer action.
- Payment claims awaiting verification.
- Upcoming confirmed bookings.

Navigation:
- Overview
- Requests
- Bookings
- Services
- Availability
- Portfolio
- Settings

Use a persistent sidebar on desktop and a compact mobile navigation pattern. On smaller screens, prioritize the page title, primary action, filters, and essential record details.

Tables:
- Use readable columns and clear row actions.
- On mobile, switch to structured record cards or a deliberate horizontal-scroll table.
- Do not hide critical status/date information.

Detail pages:
- Summary at top.
- Status and allowed next action.
- Customer/event information.
- Quote and revision history.
- Payment claims and verification state.
- Activity/timeline where available.

## 7. Form UX

- Labels remain visible; placeholders are examples, not labels.
- Validate on blur and submit without aggressively interrupting typing.
- Place errors next to the relevant field.
- Explain formatting expectations.
- Show pending state on submit.
- Prevent double submit.
- Preserve data on recoverable server/network errors.
- Confirm destructive actions.
- Use appropriate input modes on mobile (telephone, numeric, email).

## 8. Feedback states

Every data-driven screen must account for:
- Initial loading.
- Refreshing.
- Empty result.
- Validation failure.
- API/server failure.
- Network unavailable.
- Success.
- Permission/session failure where applicable.

Use skeletons for predictable layout loading. Use concise empty states with a next action. Use toast notifications for brief confirmations, not for critical information that must remain visible.

## 9. Motion

Use motion sparingly:
- Short fade/slide transitions for overlays and page-level elements.
- Subtle hover/focus transitions.
- Progress animation for uploads.
- Respect `prefers-reduced-motion`.
- No scroll hijacking, autoplay carousels, or decorative motion that delays booking.

## 10. Responsive requirements

Test:
- 360 × 800
- 390 × 844
- 768 × 1024
- 1024 × 768
- 1440 × 900

Mobile requirements:
- No horizontal page overflow.
- Touch targets approximately 44px or larger.
- Booking CTA remains easy to find.
- Form controls fit the viewport.
- Dialogs become full-screen sheets where necessary.
- Portfolio images preserve crop and subject visibility.

## 11. Accessibility

Target WCAG 2.2 AA practices:
- Semantic landmarks.
- Keyboard access.
- Visible focus.
- Accessible names for icon buttons.
- Proper dialog focus management.
- Contrast-compliant text and controls.
- Status not conveyed by color alone.
- Form errors programmatically associated with fields.
- Alt text for meaningful portfolio images.

## 12. UX acceptance tests

A first-time mobile visitor should be able to:
- Understand that the artist travels to their location.
- Find services and view portfolio.
- Start and complete a booking request without registering.
- Understand that the request is not yet confirmed.
- Understand how quotation and advance verification work.

The artist should be able to identify the next action for a request or payment claim without opening multiple unrelated pages.
