import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { normalizeBookingStatusView } from "@/features/booking/services/booking.service";
import {
  BookingStatusView,
  DashboardBooking,
  QuotationView,
  PaymentSummaryView,
  AdminService,
  ServicePayload,
  FeaturedReel,
  ReelPayload,
  PortfolioItem,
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

export async function getAdminServices(): Promise<AdminService[]> {
  const raw = await apiRequest<Record<string, unknown>[]>(API_ENDPOINTS.services.list, {
    method: "GET",
  });
  return raw.map((item) => ({
    id: String(item.id),
    businessId: item.businessId || item.business_id ? String(item.businessId || item.business_id) : undefined,
    name: String(item.name || "Artistry Service"),
    description: String(item.description || ""),
    durationMinutes: Number(item.durationMinutes || item.duration_minutes || 120),
    basePrice: item.basePrice || item.base_price ? Number(item.basePrice || item.base_price) : 0,
    displayPrice: item.basePrice
      ? Number(item.basePrice).toLocaleString("en-IN")
      : item.base_price
      ? Number(item.base_price).toLocaleString("en-IN")
      : "10,000",
    isActive: Boolean(item.isActive ?? item.is_active ?? true),
    displayOrder: Number(item.displayOrder ?? item.display_order ?? 0),
    createdAt: item.createdAt || item.created_at ? String(item.createdAt || item.created_at) : undefined,
    updatedAt: item.updatedAt || item.updated_at ? String(item.updatedAt || item.updated_at) : undefined,
  }));
}

export async function createService(
  payload: ServicePayload
): Promise<AdminService> {
  return apiRequest<AdminService>(API_ENDPOINTS.services.create, {
    method: "POST",
    body: payload,
  });
}

export async function updateService(
  serviceId: string,
  payload: Partial<ServicePayload>
): Promise<AdminService> {
  return apiRequest<AdminService>(API_ENDPOINTS.services.update(serviceId), {
    method: "PUT",
    body: payload,
  });
}

export async function deleteService(
  serviceId: string
): Promise<{ success: boolean; message: string }> {
  return apiRequest<{ success: boolean; message: string }>(
    API_ENDPOINTS.services.delete(serviceId),
    {
      method: "DELETE",
    }
  );
}

// -------------------------------------------------------------
// REELS MANAGEMENT
// -------------------------------------------------------------

export async function getAdminReels(): Promise<FeaturedReel[]> {
  const raw = await apiRequest<Record<string, unknown>[]>(
    API_ENDPOINTS.reels.list,
    {
      method: "GET",
    }
  );
  return raw.map((item) => ({
    id: String(item.id),
    businessId: item.businessId || item.business_id ? String(item.businessId || item.business_id) : undefined,
    title: String(item.title || "Featured Reel"),
    lookCategory: String(item.lookCategory || item.look_category || "Bridal Glam"),
    instagramUrl: String(item.instagramUrl || item.instagram_url || ""),
    thumbnailUrl: String(item.thumbnailUrl || item.thumbnail_url || ""),
    videoPreviewUrl: item.videoPreviewUrl || item.video_preview_url ? String(item.videoPreviewUrl || item.video_preview_url) : null,
    viewCountRaw: Number(item.viewCountRaw || item.view_count_raw || 1000000),
    viewCountDisplay: String(item.viewCountDisplay || item.view_count_display || "1M"),
    audioTitle: item.audioTitle || item.audio_title ? String(item.audioTitle || item.audio_title) : null,
    captionSnippet: item.captionSnippet || item.caption_snippet ? String(item.captionSnippet || item.caption_snippet) : null,
    displayOrder: Number(item.displayOrder || item.display_order || 0),
    isFeatured: Boolean(item.isFeatured ?? item.is_featured ?? true),
    isActive: Boolean(item.isActive ?? item.is_active ?? true),
    createdAt: item.createdAt || item.created_at ? String(item.createdAt || item.created_at) : undefined,
    updatedAt: item.updatedAt || item.updated_at ? String(item.updatedAt || item.updated_at) : undefined,
  }));
}

export async function createReel(payload: ReelPayload): Promise<FeaturedReel> {
  return apiRequest<FeaturedReel>(API_ENDPOINTS.reels.create, {
    method: "POST",
    body: payload,
  });
}

export async function updateReel(
  reelId: string,
  payload: Partial<ReelPayload>
): Promise<FeaturedReel> {
  return apiRequest<FeaturedReel>(API_ENDPOINTS.reels.update(reelId), {
    method: "PUT",
    body: payload,
  });
}

export async function toggleReelActive(
  reelId: string,
  isActive: boolean
): Promise<{ success: boolean; id: string; isActive: boolean }> {
  return apiRequest<{ success: boolean; id: string; isActive: boolean }>(
    API_ENDPOINTS.reels.toggleActive(reelId),
    {
      method: "POST",
      body: { isActive },
    }
  );
}

export async function deleteReel(
  reelId: string
): Promise<{ success: boolean; message: string }> {
  return apiRequest<{ success: boolean; message: string }>(
    API_ENDPOINTS.reels.delete(reelId),
    {
      method: "DELETE",
    }
  );
}

// -------------------------------------------------------------
// PORTFOLIO / GALLERY MANAGEMENT
// -------------------------------------------------------------

export async function getAdminPortfolio(): Promise<PortfolioItem[]> {
  const raw = await apiRequest<Record<string, unknown>[]>(
    API_ENDPOINTS.portfolio.list,
    {
      method: "GET",
    }
  );
  return raw.map((item) => ({
    id: String(item.id),
    title: String(item.title || "Artistry Look"),
    description: item.description ? String(item.description) : null,
    category: String(item.category || "portfolio"),
    mediaType: String(item.mime_type || item.mimeType || "").startsWith("video/") ? "video" : "image",
    mimeType: item.mime_type || item.mimeType ? String(item.mime_type || item.mimeType) : undefined,
    publicUrl: String(item.public_url || item.publicUrl || ""),
    thumbnailUrl: item.thumbnail_url || item.thumbnailUrl ? String(item.thumbnail_url || item.thumbnailUrl) : null,
    width: item.width ? Number(item.width) : null,
    height: item.height ? Number(item.height) : null,
    durationSeconds: item.duration_seconds || item.durationSeconds ? Number(item.duration_seconds || item.durationSeconds) : null,
    altText: String(item.title || "Makeup transformation"),
    isPublished: Boolean(item.is_published ?? item.isPublished ?? false),
    consentGiven: Boolean(item.consent_given ?? item.consentGiven ?? false),
  }));
}

export async function createPortfolioItem(payload: {
  title: string;
  description?: string;
  category: string;
  mimeType: string;
  publicUrl: string;
  thumbnailUrl?: string;
  fileSizeBytes?: number;
  width?: number;
  height?: number;
  durationSeconds?: number;
  displayOrder?: number;
  consentGiven: boolean;
}): Promise<PortfolioItem> {
  return apiRequest<PortfolioItem>(API_ENDPOINTS.portfolio.create, {
    method: "POST",
    body: {
      fileSizeBytes: 1000000,
      ...payload,
    },
  });
}

export async function deletePortfolioItem(
  contentId: string
): Promise<{ success: boolean; message: string }> {
  return apiRequest<{ success: boolean; message: string }>(
    API_ENDPOINTS.portfolio.delete(contentId),
    {
      method: "DELETE",
    }
  );
}
