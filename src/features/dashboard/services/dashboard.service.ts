import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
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
  return apiRequest<BookingStatusView[]>(API_ENDPOINTS.dashboard.requests, {
    method: "GET",
    params,
  });
}

export async function getDashboardBookings(params?: {
  status?: string;
  startDate?: string;
  endDate?: string;
}): Promise<BookingStatusView[]> {
  return apiRequest<BookingStatusView[]>(API_ENDPOINTS.dashboard.bookings, {
    method: "GET",
    params,
  });
}

export async function getDashboardBookingDetail(
  bookingId: string
): Promise<DashboardBooking> {
  return apiRequest<DashboardBooking>(
    API_ENDPOINTS.dashboard.bookingDetail(bookingId),
    { method: "GET" }
  );
}

export async function createQuotation(
  bookingId: string,
  payload: CreateQuotationPayload
): Promise<QuotationView> {
  return apiRequest<QuotationView>(API_ENDPOINTS.quotations.create(bookingId), {
    method: "POST",
    body: payload,
  });
}

export async function verifyPaymentClaim(
  paymentId: string,
  notes?: string
): Promise<PaymentSummaryView> {
  return apiRequest<PaymentSummaryView>(API_ENDPOINTS.payments.verify(paymentId), {
    method: "POST",
    body: { notes },
  });
}

export async function rejectPaymentClaim(
  paymentId: string,
  reason: string
): Promise<PaymentSummaryView> {
  return apiRequest<PaymentSummaryView>(API_ENDPOINTS.payments.reject(paymentId), {
    method: "POST",
    body: { reason },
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
