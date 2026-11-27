# Glamup With Rumsha — Frontend User Flows

## 1. Actors

- **Visitor/customer:** browses the public website and submits a booking request without creating an account.
- **Artist:** signs into the protected dashboard and manages the business.
- **Backend:** validates all requests, controls booking state, issues quotations, verifies payment, and returns authoritative status.

## 2. Public website discovery

1. Visitor opens the home page.
2. Sees brand introduction, service highlights, selected portfolio work, service-location explanation, and a clear booking call to action.
3. Visitor opens Services to compare available services and indicative pricing if the backend provides it.
4. Visitor opens Portfolio to browse published work.
5. Visitor selects Book Now.

UI requirements:
- Clearly state that the artist travels to the customer's location.
- Do not display a studio address or studio appointment option.
- Do not promise availability until the backend confirms it.
- Do not display unpublished portfolio items.

## 3. Guest booking request

1. Visitor selects a service.
2. Enters event date and preferred time.
3. Enters name and phone number; email is optional if supported by the API.
4. Enters event/customer location address and any required location details.
5. Enters people count and optional notes.
6. Reviews the request summary.
7. Submits the request.
8. Frontend shows a success state with booking reference and explains that the request is awaiting artist review.

Validation:
- Required fields are visibly marked.
- Phone number input supports India by default but must preserve the backend's E.164 contract.
- Date/time cannot be presented as guaranteed availability.
- Prevent accidental duplicate submission while a request is in progress.
- Use an idempotency key if the backend endpoint requires or supports it.
- Backend validation errors are mapped to relevant fields where possible.

## 4. Artist review and quotation

This flow occurs in the dashboard:
1. Artist opens Requests.
2. Opens a request and reviews customer, service, date/time, location, and notes.
3. Artist accepts the request for quotation or rejects it.
4. If proceeding, artist enters quote amount, travel fee if applicable, advance amount, and a payment deadline.
5. Artist reviews the quotation preview.
6. Artist sends the quotation.
7. Customer sees the quote and its deadline through the booking access flow.

Frontend must not calculate the final quote independently. It may display a live preview from form values, but the backend response is authoritative.

## 5. Customer quote and advance payment

1. Customer opens the booking status link or completes the backend's booking-access verification flow.
2. Customer sees the latest quotation, payment deadline, advance amount, balance, and cancellation terms.
3. Customer follows the configured payment instructions (UPI-first MVP).
4. Customer submits payment claim details and proof if the backend supports proof upload.
5. UI shows “Payment submitted — awaiting verification”.
6. UI must not say “Paid” or “Confirmed” based only on the customer's claim.

## 6. Artist payment verification and confirmation

1. Artist opens the payment-verification queue.
2. Reviews the claim, amount, transaction reference, and proof.
3. Artist verifies or rejects the claim.
4. On verified advance, backend transitions the booking to confirmed.
5. Dashboard and customer status page display the backend's returned confirmed state.
6. If rejected, customer sees a clear action message supplied by the backend.

## 7. Booking history/status access

- Customer access must use the backend's OTP or secure booking-access mechanism.
- Never treat phone number or email alone as proof of identity.
- Do not put reusable access tokens in analytics, logs, or public UI.
- Show only bookings authorized by the backend.

## 8. Artist dashboard flows

### Dashboard overview
- Summary cards for new requests, awaiting customer advance, payment claims needing verification, upcoming confirmed bookings.
- Each card links to its relevant filtered view.
- Empty states explain the next useful action.

### Requests and bookings
- Search/filter by status and date.
- Open a booking detail view.
- Show timeline, customer details, service snapshot, location, quote revisions, and payment state.
- Actions are displayed only when relevant; backend still enforces permissions and state transitions.

### Services
- List, create, edit, activate/deactivate services.
- Confirm destructive or deactivation actions.
- Do not silently delete services already referenced by bookings.

### Availability
- Display working availability and unavailable periods returned by the API.
- Add/edit/remove availability according to backend endpoints.
- Explain that availability is not a confirmed booking until the booking workflow completes.

### Portfolio
- Upload image/video using the backend's upload flow.
- Preview before publishing.
- Require explicit consent confirmation before publishing customer imagery.
- Show upload progress, processing state, and clear file-size/type errors.

### Settings
- Edit business contact details, service area, travel fee policy, UPI details, cancellation policy, and relevant reminder settings if exposed by the API.
- Clearly distinguish saved from unsaved changes.

## 9. Error and edge-case flows

- Network unavailable: retain safe form input where possible and show retry.
- Session expired: redirect to sign-in and preserve intended dashboard destination.
- Booking slot conflict: show backend message and ask customer to choose another preference.
- Quote expired: show expired state and explain that a new quote/request is required.
- Payment rejected: show reason if returned and the allowed next action.
- Upload interrupted: allow retry without creating duplicate portfolio records.
- Unknown status: show neutral fallback text; do not crash or assume confirmation.

## 10. Flow completion criteria

Every flow has loading, success, empty, validation-error, server-error, and retry states where applicable. Every status label is derived from backend data, not inferred by the frontend.
