"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getDashboardOverview,
  getDashboardRequests,
  getDashboardBookings,
  getDashboardBookingDetail,
  createQuotation,
  verifyPaymentClaim,
  rejectPaymentClaim,
  toggleServiceActive,
  CreateQuotationPayload,
} from "../services/dashboard.service";

export const DASHBOARD_KEYS = {
  overview: ["dashboard-overview"] as const,
  requests: (params?: unknown) => ["dashboard-requests", params] as const,
  bookings: (params?: unknown) => ["dashboard-bookings", params] as const,
  bookingDetail: (id: string) => ["dashboard-booking-detail", id] as const,
};

export function useDashboardOverview() {
  return useQuery({
    queryKey: DASHBOARD_KEYS.overview,
    queryFn: getDashboardOverview,
    staleTime: 1000 * 30, // 30s
  });
}

export function useDashboardRequests(params?: { status?: string; search?: string }) {
  return useQuery({
    queryKey: DASHBOARD_KEYS.requests(params),
    queryFn: () => getDashboardRequests(params),
    staleTime: 1000 * 30,
  });
}

export function useDashboardBookings(params?: { status?: string }) {
  return useQuery({
    queryKey: DASHBOARD_KEYS.bookings(params),
    queryFn: () => getDashboardBookings(params),
    staleTime: 1000 * 30,
  });
}

export function useDashboardBookingDetail(bookingId: string) {
  return useQuery({
    queryKey: DASHBOARD_KEYS.bookingDetail(bookingId),
    queryFn: () => getDashboardBookingDetail(bookingId),
    enabled: Boolean(bookingId),
  });
}

export function useCreateQuotation(bookingId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateQuotationPayload) =>
      createQuotation(bookingId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.requests() });
      queryClient.invalidateQueries({
        queryKey: DASHBOARD_KEYS.bookingDetail(bookingId),
      });
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.overview });
    },
  });
}

export function useVerifyPayment(bookingId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ paymentId, notes }: { paymentId: string; notes?: string }) =>
      verifyPaymentClaim(paymentId, notes),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: DASHBOARD_KEYS.bookingDetail(bookingId),
      });
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.bookings() });
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.overview });
    },
  });
}

export function useRejectPayment(bookingId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ paymentId, reason }: { paymentId: string; reason: string }) =>
      rejectPaymentClaim(paymentId, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: DASHBOARD_KEYS.bookingDetail(bookingId),
      });
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.bookings() });
      queryClient.invalidateQueries({ queryKey: DASHBOARD_KEYS.overview });
    },
  });
}

export function useToggleServiceActive() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ serviceId, isActive }: { serviceId: string; isActive: boolean }) =>
      toggleServiceActive(serviceId, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["public-services"] });
    },
  });
}
