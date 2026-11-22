# API_DESIGN.md

## 1. Overview

All business logic lives server-side. Public APIs use Route Handlers (`route.ts`). Form mutations use Server Actions (`"use server"`). Authentication via Supabase SSR cookies.

## 2. Public APIs (Guest)

### POST /api/bookings/create

Creates guest booking request. Idempotent via `idempotency_key`.

**Request**:
```json
{
  "idempotency_key": "uuid",
  "service_id": "uuid",
  "customer": {
    "name": "string",
    "phone_e164": "string",
    "email": "string?"
  },
  "event_date": "YYYY-MM-DD",
  "preferred_time": "HH:MM",
  "event_address": "string",
  "service_mode": "home|customer_location",
  "people_count": 1,
  "additional_requirements": "string?",
  "inspiration_image_asset_id": "uuid?"
}
```

**Response 201**: `{ "booking_id": "uuid", "status": "requested" }`
**Response 409**: `{ "error": "SLOT_UNAVAILABLE" }` (slot overlap)
**Response 429**: Rate limited

### GET /api/bookings/check-availability

Checks availability for a service on a date.

**Query**: `service_id=uuid&date=YYYY-MM-DD&preferred_time=HH:MM`

**Response 200**:
```json
{
  "available": true,
  "starts_at": "timestamptz",
  "ends_at": "timestamptz",
  "buffer_minutes": 30
}
```

### POST /api/customers/create

Auto-creates/updates customer. Idempotent on phone.

**Request**: customer object (same as booking create)

**Response 200**: `{ "customer_id": "uuid" }`

## 3. Protected APIs (Dashboard - Server Actions)

### Bookings

| Action | Purpose |
|---|---|
| `approveBooking(booking_id)` | `requested → quoted → awaiting_advance`, inserts revision |
| `rejectBooking(booking_id, reason)` | `requested → rejected` |
| `extendDeadline(booking_id, new_deadline)` | Updates deadline, inserts new revision |
| `reviseQuotation(booking_id, {price, advance, deadline, policy})` | Inserts new revision, updates booking |
| `getBookingDetails(booking_id)` | Full booking + payment + history |
| `listBookings(filters)` | Paginated, filterable |

### Payment Verification

**Server Action**: `verifyBookingPayment(booking_id, payment_id, verified_amount, payment_received_at)`

Invokes RPC `verify_booking_payment`. Returns confirmed booking/payment IDs.

### Payments

| Action | Purpose |
|---|---|
| `recordManualPayment(booking_id, {amount, method, reference})` | Creates payment row `paid` |
| `listPayments(booking_id)` | Returns all payment rows |

### Customers

| Action | Purpose |
|---|---|
| `updateCustomer(customer_id, {notes, name, email})` | Partial update |
| `listCustomers(search, page)` | Paginated |

### Services

| Action | Purpose |
|---|---|
| `createService(data)` | Insert service |
| `updateService(id, data)` | Update (new snapshot) |
| `deleteService(id)` | Soft delete `is_active=false` |
| `listServices(activeOnly)` | Ordered |

### Portfolio

| Action | Purpose |
|---|---|
| `createPortfolioItem({category, title, description, image_asset_id, consent_given})` | Insert |
| `updatePortfolioItem(id, data)` | Update |
| `deletePortfolioItem(id)` | Delete |
| `listPortfolioItems(category, publishedOnly)` | Filtered |

### Settings

| Action | Purpose |
|---|---|
| `updateBusinessSettings(data)` | Single-row upsert |
| `getBusinessSettings()` | Returns settings |
| `uploadUPIQR(image)` | Signed URL → private bucket → updates business |

## 4. Auth Endpoints

| Route | Purpose |
|---|---|
| POST /api/auth/callback | Supabase OAuth callback |
| POST /api/auth/signout | Sign out, clear cookies |

## 5. Webhooks & Cron

| Route | Purpose |
|---|---|
| POST /api/webhooks/razorpay | Razorpay webhook (Phase 2) |
| GET /api/cron/expire-quotations | Expiry job fallback (Bearer token) |

## 6. Uploads

| Route | Purpose |
|---|---|
| POST /api/uploads/signed-url | Returns signed URL for private upload |
| POST /api/uploads/portfolio | Confirms portfolio image upload |

## 6.1 UPI QR Signed URL

Returned after quotation issue. TTL: 10 minutes. Asset in private bucket.

## 7. Error Format

```json
{
  "error": "CODE",
  "message": "Human readable",
  "details": {}
}
```

Common codes: `UNAUTHORIZED`, `FORBIDDEN`, `NOT_FOUND`, `SLOT_UNAVAILABLE`, `RATE_LIMITED`, `VALIDATION_ERROR`, `DEADLINE_PASSED`, `AMOUNT_MISMATCH`, `ALREADY_VERIFIED`.

## 8. Rate Limiting

Postgres-backed: `rate_limits(ip_hash, action, window_start, count)` with unique constraint. Limit: 5 requests/minute/IP for guest booking.

## 9. Cross-References

- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) — table structure
- [SECURITY_PLAN.md](SECURITY_PLAN.md) — authorization
- [FOLDER_STRUCTURE.md](FOLDER_STRUCTURE.md) — file locations