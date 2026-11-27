"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createBookingRequest,
  getBookingStatus,
  submitPaymentClaim,
  requestBookingAccess,
  SubmitPaymentClaimPayload,
  BookingAccessRequest,
} from "../services/booking.service";
import { CreateBookingRequest, BookingStatusView, PaymentSummaryView } from "@/types/api";

export const BOOKING_QUERY_KEYS = {
  detail: (bookingId: string) => ["booking", bookingId] as const,
};

export function useCreateBookingRequest() {
  return useMutation({
    mutationFn: (payload: CreateBookingRequest) => createBookingRequest(payload),
  });
}

export function useBookingAccess() {
  return useMutation({
    mutationFn: (payload: BookingAccessRequest) => requestBookingAccess(payload),
  });
}

export function useBookingStatus(bookingId: string, enabled = true) {
  return useQuery<BookingStatusView, Error>({
    queryKey: BOOKING_QUERY_KEYS.detail(bookingId),
    queryFn: () => getBookingStatus(bookingId),
    enabled: Boolean(bookingId) && enabled,
    staleTime: 1000 * 30, // 30 seconds for active booking tracking
    refetchInterval: (query) => {
      // Auto-poll every 15s if awaiting advance or payment verification
      const status = query.state.data?.status;
      if (status === "awaiting_advance" || status === "payment_verification") {
        return 15000;
      }
      return false;
    },
  });
}

export function useSubmitPaymentClaim(bookingId: string) {
  const queryClient = useQueryClient();

  return useMutation<PaymentSummaryView, Error, SubmitPaymentClaimPayload>({
    mutationFn: (payload) => submitPaymentClaim(bookingId, payload),
    onSuccess: () => {
      // Invalidate booking status so status badge and payment summary update immediately
      queryClient.invalidateQueries({
        queryKey: BOOKING_QUERY_KEYS.detail(bookingId),
      });
    },
  });
}
