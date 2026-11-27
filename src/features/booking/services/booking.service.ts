import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import {
  CreateBookingRequest,
  CreateBookingResponse,
  BookingStatusView,
  PaymentSummaryView,
  BookingStatus,
  QuotationView,
} from "@/types/api";

export function normalizeBookingStatusView(raw: unknown): BookingStatusView {
  if (!raw || typeof raw !== "object") return raw as BookingStatusView;
  const r = raw as Record<string, unknown>;
  const id = String(r.id || r.bookingId || "");
  const reference = String(
    r.reference ||
      r.bookingReference ||
      (id ? `GLM-${id.slice(0, 8).toUpperCase()}` : "GLM-BOOKING")
  );
  const eventStart = String(r.eventStart || r.eventStartsAt || new Date().toISOString());
  const serviceName = String(r.serviceName || r.serviceNameSnapshot || "Makeup Artistry");
  const status = (r.status as BookingStatus) || "requested";

  const currentQuotation =
    (r.currentQuotation as QuotationView | null) ||
    (r.quotedTotal
      ? {
          id: String(r.currentQuotationRevisionId || `quote-${id}`),
          revisionNumber: 1,
          quotedTotal: String(r.quotedTotal),
          travelFee: String(r.travelFee || "0.00"),
          advanceRequired: String(r.advanceRequired || "0.00"),
          balanceDue: String(r.balanceDue || "0.00"),
          currency: (r.currency as "INR") || "INR",
          paymentDeadline: String(
            r.paymentDeadline || r.payment_deadline || eventStart
          ),
          cancellationPolicy:
            typeof r.cancellationPolicy === "string"
              ? r.cancellationPolicy
              : typeof r.cancellationPolicySnapshot === "string"
              ? r.cancellationPolicySnapshot
              : null,
          createdAt: String(r.createdAt || new Date().toISOString()),
        }
      : null);

  const paymentSummary = (r.paymentSummary as PaymentSummaryView | null) || null;

  return {
    id,
    reference,
    status,
    serviceName,
    eventStart,
    eventAddress: String(r.eventAddress || "Client Venue"),
    peopleCount: Number(r.peopleCount || 1),
    currentQuotation,
    paymentSummary,
  };
}

export async function createBookingRequest(
  payload: CreateBookingRequest
): Promise<CreateBookingResponse> {
  const customPayload = payload as CreateBookingRequest & { eventStartsAt?: string };
  const body = {
    ...payload,
    eventStartsAt: payload.eventStart || customPayload.eventStartsAt,
  };

  const response = await apiRequest<CreateBookingResponse & { accessToken?: string }>(
    API_ENDPOINTS.booking.create,
    {
      method: "POST",
      body,
    }
  );

  if (typeof window !== "undefined" && response?.accessToken) {
    if (response.bookingId) {
      localStorage.setItem(`booking_token_${response.bookingId}`, response.accessToken);
    }
    if (response.bookingReference) {
      localStorage.setItem(`booking_token_${response.bookingReference}`, response.accessToken);
    }
  }

  return response;
}

export interface BookingAccessRequest {
  reference: string;
  phone: string;
}

export interface BookingAccessResponse {
  bookingId: string;
  bookingReference: string;
  accessToken?: string;
  booking?: BookingStatusView;
}

export async function requestBookingAccess(
  payload: BookingAccessRequest
): Promise<BookingAccessResponse> {
  const response = await apiRequest<BookingAccessResponse>(API_ENDPOINTS.booking.access, {
    method: "POST",
    body: payload,
  });

  if (typeof window !== "undefined" && response?.accessToken) {
    if (response.bookingId) {
      localStorage.setItem(`booking_token_${response.bookingId}`, response.accessToken);
    }
    if (response.bookingReference) {
      localStorage.setItem(`booking_token_${response.bookingReference}`, response.accessToken);
    }
  }

  return response;
}

export async function getBookingStatus(
  bookingId: string
): Promise<BookingStatusView> {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem(`booking_token_${bookingId}`)
      : null;

  const raw = await apiRequest<Record<string, unknown>>(API_ENDPOINTS.booking.status(bookingId), {
    method: "GET",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });

  return normalizeBookingStatusView(raw);
}

export interface SubmitPaymentClaimPayload {
  transactionReference: string;
  claimedAmount: string | number;
  paymentMethod: "upi" | "bank_transfer" | "cash" | "other";
  notes?: string;
}

export async function submitPaymentClaim(
  bookingId: string,
  payload: SubmitPaymentClaimPayload
): Promise<PaymentSummaryView> {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem(`booking_token_${bookingId}`)
      : null;

  return apiRequest<PaymentSummaryView>(
    API_ENDPOINTS.customerPayment.submitClaim(bookingId),
    {
      method: "POST",
      body: payload,
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    }
  );
}
