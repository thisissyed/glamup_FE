# Glamup With Rumsha — Frontend Functional Requirements

## 1. Purpose

Define the user-visible behavior required for the public website and artist dashboard. Backend behavior is referenced only to define frontend interactions and display states.

## 2. Public website

### FR-PUB-01 Home
Display brand identity, makeup service positioning, selected work, service-location model, and clear booking CTA.

### FR-PUB-02 Services
Display active services returned by the API. Show service description and duration. Show pricing only when the API provides an approved public price.

### FR-PUB-03 Portfolio
Display published, consent-cleared portfolio media. Support image viewing and appropriate video playback. Provide loading and empty states.

### FR-PUB-04 Contact
Display business contact details returned by public configuration. Provide direct contact links where supplied.

## 3. Guest booking

### FR-BOOK-01 Service selection
Allow visitor to select one active service.

### FR-BOOK-02 Event details
Collect date, preferred time, people count, and event address/customer location.

### FR-BOOK-03 Customer details
Collect full name and phone; collect email only if supported/desired. No registration or password creation.

### FR-BOOK-04 Review
Show a summary before submission. Clearly label date/time as requested preference, not guaranteed availability.

### FR-BOOK-05 Submit
Submit through the backend booking-request endpoint. Prevent repeated clicks and show the returned booking reference.

### FR-BOOK-06 Confirmation language
After submission, show “Request received” or the exact backend message. Never show “Appointment confirmed” at this stage.

## 4. Customer booking access

### FR-CUST-01 Secure access
Use the backend's OTP or secure booking-access mechanism.

### FR-CUST-02 Booking status
Display booking status, event details, current quote, deadline, payment summary, and next action according to authorized API response.

### FR-CUST-03 Quote history
Where the API exposes quote revisions, show the latest quote and allow the customer to inspect earlier revisions.

### FR-CUST-04 Payment claim
Allow customer to submit payment claim details and proof according to the backend contract. Display “awaiting verification” after claim submission.

## 5. Artist dashboard

### FR-ADM-01 Authentication
Provide sign-in and sign-out using the backend-approved session mechanism. Protected routes must not rely on client-side checks alone.

### FR-ADM-02 Overview
Show actionable summary counts and upcoming confirmed bookings.

### FR-ADM-03 Requests
List and filter booking requests. Open detailed request view.

### FR-ADM-04 Quote management
Allow artist to create a quotation with total, travel fee, advance, and individual deadline. Preview before sending.

### FR-ADM-05 Payment verification
Show submitted payment claims. Allow authorized artist to verify or reject based on backend response.

### FR-ADM-06 Bookings
Show bookings with status/date filters, detail timeline, customer details, quote revisions, and payment records.

### FR-ADM-07 Services
Create, edit, activate, and deactivate services using API-supported operations.

### FR-ADM-08 Availability
View and manage availability/unavailable periods according to API capabilities.

### FR-ADM-09 Portfolio management
Upload, preview, reorder, publish/unpublish, and remove media according to API capabilities. Require consent confirmation before publishing.

### FR-ADM-10 Settings
Edit only settings exposed by the backend, including contact details, service area, travel fee policy, UPI instructions, and cancellation policy.

## 6. Cross-cutting requirements

- Responsive from 360px mobile width upward.
- Accessible controls and form validation.
- Consistent loading, empty, error, and success states.
- Friendly network retry behavior.
- No secret values in client code.
- No direct database calls.
- No UI-only status transitions.
- All displayed money and deadlines must come from backend data or clearly identified unsaved form preview values.

## 7. Acceptance checks

Each functional requirement must have a test or manual acceptance check. Do not mark a screen complete merely because it renders; verify its API integration and failure states.
