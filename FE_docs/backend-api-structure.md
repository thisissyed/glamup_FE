# Glamup With Rumsha — Frontend API Integration Structure

**Scope:** Frontend integration boundary only. This document does not define or replace the backend API specification.

## 1. Base URL

Read the backend origin from:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

Production value is supplied by deployment configuration. Do not hardcode it in source files. `NEXT_PUBLIC_` is acceptable only for the public API origin; never place secrets in public environment variables.

## 2. Centralized client

Create `src/lib/api/client.ts` as the only low-level HTTP client. It owns:
- Base URL joining.
- JSON headers when body is JSON.
- Credential/session behavior as defined by backend authentication.
- Response parsing.
- Common API error normalization.
- Request ID extraction where provided.
- Network error conversion.

It must not own feature-specific endpoint paths or UI behavior.

Illustrative interface:

```ts
export type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
};

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T>;
```

Implementation must handle `204 No Content`, non-JSON errors, and network failures. It must not assume every successful response contains JSON.

## 3. Endpoint registry

Create `src/lib/api/endpoints.ts`. Keep endpoint paths in one place, grouped by feature. Use exact paths from the backend's approved API contract; do not infer routes from database table names.

Suggested grouping (path strings are intentionally not fabricated here):
- `public`: business profile, services, portfolio.
- `booking`: create request, secure access, booking status.
- `customerPayment`: submit payment claim.
- `auth`: sign-in, sign-out, session.
- `dashboard`: overview, requests, booking details.
- `quotations`: create/send quote, list revisions.
- `payments`: list claims, verify/reject claim.
- `services`: list/create/update/activate.
- `availability`: read/create/update/delete availability.
- `portfolio`: upload initialization, upload completion, publish/unpublish/reorder.
- `settings`: read/update business settings.

Before coding a call, map it to the exact backend endpoint, HTTP method, request schema, response schema, and authorization requirement.

## 4. Feature service layer

Each feature owns typed functions under `features/<feature>/services/`. These functions call `apiRequest`; components do not.

Example:

```ts
// features/booking/services/booking.service.ts
export function createBookingRequest(
  payload: CreateBookingRequest
): Promise<CreateBookingResponse> {
  return apiRequest<CreateBookingResponse>(
    API_ENDPOINTS.booking.create,
    { method: "POST", body: payload }
  );
}
```

The endpoint constant above must be populated from the actual backend contract before the code is considered complete.

## 5. Query hooks

Create feature hooks under `features/<feature>/hooks/`. Use TanStack Query for backend state.

Requirements:
- Query keys are centralized per feature.
- Mutations invalidate only affected queries.
- Do not cache private dashboard data beyond the authenticated session's safe lifecycle.
- Clear private query cache on sign-out.
- Avoid retrying non-idempotent mutations automatically.
- Use stale times appropriate to the data; availability and payment state should not be cached for long periods.

## 6. Authentication

Use the backend's documented session strategy. If it uses secure HTTP-only cookies, configure fetch credentials accordingly and ensure the frontend and API deployment have compatible cookie, CORS, and CSRF settings.

Do not:
- Store admin passwords in localStorage.
- Treat a client-side `isAdmin` flag as authorization.
- protect dashboard routes only with conditional rendering.
- expose private dashboard responses to public routes.

## 7. Error contract

Normalize errors to a single frontend shape:

```ts
export type ApiError = {
  code: string;
  message: string;
  fieldErrors?: Record<string, string>;
  requestId?: string;
};
```

Map:
- Field validation errors to form fields.
- Authentication errors to sign-in/session handling.
- Authorization errors to a safe forbidden state.
- Booking conflict errors to date/time selection feedback.
- Expired quote errors to an expired quote state.
- Network errors to retry UI.
- Unknown errors to a generic message with request ID when available.

Do not display stack traces or internal backend messages to customers.

## 8. Upload integration

Large media must use the backend-approved upload flow. A typical flow may be:
1. Frontend requests upload authorization/metadata.
2. Backend returns a signed upload URL or resumable upload session.
3. Browser uploads directly to the approved object storage endpoint.
4. Frontend reports completion to backend.
5. Backend validates and records the media asset.
6. Frontend refreshes portfolio data.

This sequence is a pattern, not an assumed existing endpoint. Implement only after the backend defines the upload contract. Support progress, retry, cancellation if available, and upload failure states.

## 9. API integration checklist

For every endpoint, document:
- Feature and user flow.
- HTTP method and exact path.
- Public/authenticated access.
- Request type.
- Success response type.
- Error codes.
- Cache behavior.
- Mutation invalidation.
- Loading, empty, error, and success UI.

No frontend feature is “integrated” until it uses a real approved endpoint and has tested success and failure behavior.
