# Glamup With Rumsha — Frontend Business Requirements

## 1. Business overview

Glamup With Rumsha is the digital presence and booking interface for an independent makeup artist who travels to customers. The frontend should establish trust, showcase work, simplify booking enquiries, and give the artist a manageable operational dashboard.

## 2. Business goals

1. Present the brand professionally and consistently.
2. Convert interested visitors into complete booking requests.
3. Showcase portfolio work without compromising customer consent.
4. Reduce manual coordination by presenting booking status and quotations clearly.
5. Give the artist one dashboard for daily booking operations.
6. Make the experience credible and polished on mobile, where many visitors are expected to browse.

## 3. Target audiences

### Prospective customers
Need to understand services, see examples, know the artist travels to their location, and submit a request quickly.

### Artist/business owner
Needs a clear view of incoming requests, upcoming bookings, quote deadlines, payment claims, services, availability, and portfolio content.

## 4. MVP business scope

Included:
- Public brand website.
- Service listing.
- Portfolio gallery.
- Guest booking request.
- Secure booking status access.
- Artist dashboard.
- Quote and payment-claim visibility.
- Manual payment verification workflow.
- Service, availability, portfolio, and settings management where supported by the backend.

Excluded:
- Studio bookings.
- Customer account registration.
- Multi-artist marketplace.
- Multi-business tenant switcher.
- Staff scheduling and role management.
- Automated payment gateway checkout unless separately approved.
- Loyalty, coupons, subscriptions, and complex CRM.

## 5. Brand and experience objectives

The product should feel premium, warm, editorial, confident, and beauty-focused without looking like a generic salon template. Premium quality comes from typography, whitespace, photography, clear hierarchy, subtle motion, and reliable interactions — not excessive gradients, animation, or decorative elements.

## 6. Conversion principles

- A prominent booking action on key public pages.
- Short, progressive booking form.
- Explain the request/approval/payment sequence before the user submits.
- Make service location explicit: the artist travels to the customer.
- Avoid misleading availability or confirmation claims.
- Show clear next steps after every submission.

## 7. Operational principles

- Dashboard should prioritize work requiring action.
- New requests and payment claims must be easy to find.
- Status labels must be understandable and consistent.
- The artist should not need to navigate through unrelated screens to complete a quote or verify an advance.
- Important actions require confirmation; routine actions should remain fast.

## 8. Business success indicators

Frontend analytics may measure:
- Public page visits.
- Service and portfolio engagement.
- Booking form starts and completions.
- Booking form abandonment step.
- Contact CTA clicks.

Do not collect sensitive payment proof, full addresses, or personal notes in analytics. Backend reporting remains the source for confirmed bookings and revenue.

## 9. Business acceptance criteria

A first-time visitor can understand the service model and submit a booking request on mobile without creating an account. The artist can review the request, send a quote, inspect a payment claim, and understand the booking's current state from the dashboard.
