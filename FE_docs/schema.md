# Glamup With Rumsha — Frontend Data Contracts

**Purpose:** Define the frontend's view models and API-facing types. This is not a database schema and must not redefine backend persistence.

## 1. Contract authority

The Node.js backend owns the canonical API request/response contracts. Before implementation, compare these frontend types with the backend's OpenAPI specification or shared contract package. If a mismatch exists, update the frontend to the approved backend contract; do not silently change the backend's database model from the UI.

Use ISO 8601 timestamps with timezone offsets for instants. Use `YYYY-MM-DD` for date-only values. Currency amounts should be represented consistently according to the API contract; prefer integer minor units if the backend exposes them, otherwise use documented decimal strings. Do not use floating-point arithmetic for payment totals.

## 2. Shared primitives

```ts
export type UUID = string;
export type ISODate = string;       // YYYY-MM-DD
export type ISODateTime = string;   // ISO 8601 with offset/Z
export type CurrencyCode = "INR";

export type ApiError = {
  code: string;
  message: string;
  fieldErrors?: Record<string, string>;
  requestId?: string;
};
```

## 3. Public service view

```ts
export type PublicService = {
  id: UUID;
  name: string;
  description: string | null;
  durationMinutes: number;
  displayPrice?: string | null; // only if backend chooses to expose indicative price
  currency: CurrencyCode;
};
```

## 4. Public portfolio item

```ts
export type PortfolioItem = {
  id: UUID;
  title: string;
  description: string | null;
  category: string;
  mediaType: "image" | "video";
  publicUrl: string;
  thumbnailUrl: string | null;
  width: number | null;
  height: number | null;
  durationSeconds: number | null;
  altText: string | null;
};
```

Only published items for which consent requirements are satisfied should be returned by the public API.

## 5. Booking request

```ts
export type CreateBookingRequest = {
  serviceId: UUID;
  customer: {
    fullName: string;
    phone: string;
    email?: string;
  };
  eventStart: ISODateTime;
  eventEnd?: ISODateTime; // include only if required by backend contract
  peopleCount: number;
  eventAddress: string;
  customerNotes?: string;
  idempotencyKey?: UUID;
};

export type CreateBookingResponse = {
  bookingId: UUID;
  bookingReference: string;
  status: "requested";
  submittedAt: ISODateTime;
  message: string;
};
```

The frontend must not send trusted price, final duration, advance amount, payment status, or a `confirmed` status in a public booking request.

## 6. Booking status view

```ts
export type BookingStatus =
  | "requested"
  | "awaiting_advance"
  | "payment_verification"
  | "confirmed"
  | "rejected"
  | "cancelled"
  | "expired"
  | "completed";

export type BookingStatusView = {
  id: UUID;
  reference: string;
  status: BookingStatus;
  serviceName: string;
  eventStart: ISODateTime;
  eventAddress: string;
  peopleCount: number;
  currentQuotation: QuotationView | null;
  paymentSummary: PaymentSummaryView | null;
};
```

## 7. Quotation view

```ts
export type QuotationView = {
  id: UUID;
  revisionNumber: number;
  quotedTotal: string;
  travelFee: string;
  advanceRequired: string;
  balanceDue: string;
  currency: CurrencyCode;
  paymentDeadline: ISODateTime;
  cancellationPolicy: string | null;
  createdAt: ISODateTime;
};
```

Treat a quotation revision as immutable. The UI may show the latest revision prominently and provide previous revisions in a history section when the API exposes them.

## 8. Payment views

```ts
export type PaymentStatus =
  | "pending"
  | "submitted"
  | "verified"
  | "rejected"
  | "refunded"
  | "partially_refunded";

export type PaymentSummaryView = {
  status: PaymentStatus;
  claimedAmount: string | null;
  verifiedAmount: string | null;
  currency: CurrencyCode;
  method: "upi" | "cash" | "bank_transfer" | "razorpay" | "other" | null;
  transactionReference: string | null;
  submittedAt: ISODateTime | null;
  verifiedAt: ISODateTime | null;
};
```

A customer claim is not equivalent to a verified payment. Render the exact status returned by the backend.

## 9. Dashboard booking view

Dashboard responses may include customer contact details, internal notes, quote history, payment records, and action permissions. These must be typed separately from public booking views so private fields cannot accidentally appear on public pages.

```ts
export type DashboardBooking = BookingStatusView & {
  customer: {
    fullName: string;
    phone: string;
    email: string | null;
    internalNotes?: string | null;
  };
  quoteHistory: QuotationView[];
  payments: PaymentSummaryView[];
  availableActions: string[];
};
```

`availableActions` is a display hint only. The backend remains the authorization authority.

## 10. Pagination and list responses

```ts
export type PaginatedResponse<T> = {
  data: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
};
```

Use the exact backend pagination convention. Do not build a second incompatible pagination format.

## 11. Contract rules

- Keep public and dashboard DTOs separate.
- Do not use database row types directly in React components.
- Do not duplicate status unions across files; define them once in the relevant feature type module or approved shared contract package.
- Do not invent response fields because a screen would find them convenient.
- Nullability must match the backend.
- Unknown enum values must be handled with a safe fallback at runtime.
