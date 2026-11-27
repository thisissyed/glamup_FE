import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { normalizeBookingStatusView } from "@/features/booking/services/booking.service";
import {
  BookingStatusView,
  DashboardBooking,
  QuotationView,
  PaymentSummaryView,
} from "@/types/api";

export interface DashboardOverviewData {
  metrics: {
    pendingRequests: number;
    quotesAwaitingPayment: number;
    upcomingConfirmed: number;
    totalVerifiedRevenue: string;
  };
  recentRequests: BookingStatusView[];
  upcomingBookings: BookingStatusView[];
}

export interface CreateQuotationPayload {
  servicePrice: number;
  travelFee: number;
  advanceRequired: number;
  paymentDeadline: string; // ISO String
  cancellationPolicy?: string;
  notes?: string;
  quotedTotal?: string | number;
}

export async function getDashboardOverview(): Promise<DashboardOverviewData> {
  return apiRequest<DashboardOverviewData>(API_ENDPOINTS.dashboard.overview, {
    method: "GET",
  });
}

export async function getDashboardRequests(params?: {
  status?: string;
  search?: string;
}): Promise<BookingStatusView[]> {
  const raw = await apiRequest<unknown>(API_ENDPOINTS.dashboard.requests, {
    method: "GET",
    params: { status: "requested", ...params },
  });
  const list = Array.isArray(raw)
    ? raw
    : typeof raw === "object" && raw !== null && "bookings" in raw && Array.isArray((raw as { bookings: unknown[] }).bookings)
    ? (raw as { bookings: unknown[] }).bookings
    : [];
  return list.map(normalizeBookingStatusView);
}

export async function getDashboardBookings(params?: {
  status?: string;
  startDate?: string;
  endDate?: string;
}): Promise<BookingStatusView[]> {
  const raw = await apiRequest<unknown>(API_ENDPOINTS.dashboard.bookings, {
    method: "GET",
    params,
  });
  const list = Array.isArray(raw)
    ? raw
    : typeof raw === "object" && raw !== null && "bookings" in raw && Array.isArray((raw as { bookings: unknown[] }).bookings)
    ? (raw as { bookings: unknown[] }).bookings
    : [];
  return list.map(normalizeBookingStatusView);
}

export async function getDashboardBookingDetail(
  bookingId: string
): Promise<DashboardBooking> {
  const raw = await apiRequest<Record<string, unknown>>(
    API_ENDPOINTS.dashboard.bookingDetail(bookingId),
    { method: "GET" }
  );
  const base = normalizeBookingStatusView(raw);
  const customer = raw?.customer as DashboardBooking["customer"] | undefined;

  return {
    ...base,
    customer: customer || {
      fullName: String(raw?.customer_name || "Guest Customer"),
      phone: String(raw?.customer_phone || ""),
      email: typeof raw?.customer_email === "string" ? raw.customer_email : null,
      internalNotes: typeof raw?.customer_internal_notes === "string" ? raw.customer_internal_notes : null,
    },
    quoteHistory: Array.isArray(raw?.quoteHistory) ? (raw.quoteHistory as QuotationView[]) : [],
    payments: Array.isArray(raw?.payments) ? (raw.payments as PaymentSummaryView[]) : [],
    availableActions: Array.isArray(raw?.availableActions) ? (raw.availableActions as string[]) : [],
  };
}

export async function createQuotation(
  bookingId: string,
  payload: CreateQuotationPayload
): Promise<QuotationView> {
  const servicePriceNum = Number(payload.servicePrice) || 0;
  const travelFeeNum = Number(payload.travelFee) || 0;
  const quotedTotalNum =
    payload.quotedTotal !== undefined
      ? payload.quotedTotal
      : servicePriceNum + travelFeeNum;

  const customPayload = payload as CreateQuotationPayload & { cancellationPolicySnapshot?: string };
  const body = {
    ...payload,
    quotedTotal: String(quotedTotalNum),
    travelFee: String(travelFeeNum),
    advanceRequired: String(payload.advanceRequired),
    paymentDeadline: payload.paymentDeadline,
    cancellationPolicySnapshot:
      payload.cancellationPolicy || customPayload.cancellationPolicySnapshot,
  };

  return apiRequest<QuotationView>(API_ENDPOINTS.quotations.create(bookingId), {
    method: "POST",
    body,
  });
}

export async function verifyPaymentClaim(
  paymentId: string,
  payload?: { verifiedAmount?: string | number; notes?: string } | string
): Promise<PaymentSummaryView> {
  let body: Record<string, unknown>;
  if (typeof payload === "string") {
    body = { verificationNotes: payload, notes: payload };
  } else if (payload && typeof payload === "object") {
    body = {
      verifiedAmount: payload.verifiedAmount ? String(payload.verifiedAmount) : undefined,
      verificationNotes: payload.notes,
      ...payload,
    };
  } else {
    body = { notes: "Verified" };
  }

  return apiRequest<PaymentSummaryView>(API_ENDPOINTS.payments.verify(paymentId), {
    method: "POST",
    body,
  });
}

export async function rejectPaymentClaim(
  paymentId: string,
  reason: string
): Promise<PaymentSummaryView> {
  return apiRequest<PaymentSummaryView>(API_ENDPOINTS.payments.reject(paymentId), {
    method: "POST",
    body: { reason, verificationNotes: reason },
  });
}

export async function toggleServiceActive(
  serviceId: string,
  isActive: boolean
): Promise<{ success: boolean; id: string; isActive: boolean }> {
  return apiRequest<{ success: boolean; id: string; isActive: boolean }>(
    API_ENDPOINTS.services.toggleActive(serviceId),
    {
      method: "POST",
      body: { isActive },
    }
  );
}
