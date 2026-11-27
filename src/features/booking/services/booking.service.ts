import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import {
  CreateBookingRequest,
  CreateBookingResponse,
  BookingStatusView,
  PaymentSummaryView,
} from "@/types/api";

export async function createBookingRequest(
  payload: CreateBookingRequest
): Promise<CreateBookingResponse> {
  return apiRequest<CreateBookingResponse>(API_ENDPOINTS.booking.create, {
    method: "POST",
    body: payload,
  });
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
  return apiRequest<BookingAccessResponse>(API_ENDPOINTS.booking.access, {
    method: "POST",
    body: payload,
  });
}

export async function getBookingStatus(
  bookingId: string
): Promise<BookingStatusView> {
  return apiRequest<BookingStatusView>(API_ENDPOINTS.booking.status(bookingId), {
    method: "GET",
  });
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
  return apiRequest<PaymentSummaryView>(
    API_ENDPOINTS.customerPayment.submitClaim(bookingId),
    {
      method: "POST",
      body: payload,
    }
  );
}
