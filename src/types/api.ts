export type UUID = string;
export type ISODate = string; // YYYY-MM-DD
export type ISODateTime = string; // ISO 8601 with offset/Z
export type CurrencyCode = "INR";

export interface ApiError {
  code: string;
  message: string;
  fieldErrors?: Record<string, string>;
  requestId?: string;
  status?: number;
}

export interface PublicService {
  id: UUID;
  name: string;
  description: string | null;
  durationMinutes: number;
  displayPrice?: string | null;
  basePrice?: string | number;
  currency: CurrencyCode;
  isActive?: boolean;
}

export interface AdminService {
  id: UUID;
  businessId?: UUID;
  name: string;
  description: string;
  durationMinutes: number;
  basePrice: string | number;
  displayPrice?: string;
  isActive: boolean;
  prepBufferMinutes?: number;
  cleanupBufferMinutes?: number;
  displayOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ServicePayload {
  name: string;
  description?: string;
  durationMinutes: number;
  basePrice: number | string;
  isActive?: boolean;
}

export interface PortfolioItem {
  id: UUID;
  title: string;
  description: string | null;
  category: string;
  mediaType: "image" | "video";
  mimeType?: string;
  publicUrl: string;
  thumbnailUrl: string | null;
  width: number | null;
  height: number | null;
  durationSeconds: number | null;
  altText: string | null;
  isPublished?: boolean;
  consentGiven?: boolean;
}

export interface FeaturedReel {
  id: UUID;
  businessId?: UUID;
  title: string;
  lookCategory: string;
  instagramUrl: string;
  thumbnailUrl: string;
  videoPreviewUrl?: string | null;
  viewCountRaw: number;
  viewCountDisplay: string;
  audioTitle?: string | null;
  captionSnippet?: string | null;
  displayOrder: number;
  isFeatured: boolean;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ReelPayload {
  title: string;
  lookCategory?: string;
  instagramUrl: string;
  thumbnailUrl: string;
  videoPreviewUrl?: string;
  viewCountRaw?: number;
  viewCountDisplay: string;
  audioTitle?: string;
  captionSnippet?: string;
  displayOrder?: number;
  isFeatured?: boolean;
  isActive?: boolean;
}

export interface CreateBookingRequest {
  serviceId: UUID;
  customer: {
    fullName: string;
    phone: string;
    email?: string;
  };
  eventStart: ISODateTime;
  eventEnd?: ISODateTime;
  peopleCount: number;
  eventAddress: string;
  customerNotes?: string;
  idempotencyKey?: UUID;
}

export interface CreateBookingResponse {
  bookingId: UUID;
  bookingReference: string;
  status: "requested";
  submittedAt: ISODateTime;
  message: string;
}

export type BookingStatus =
  | "requested"
  | "awaiting_advance"
  | "payment_verification"
  | "confirmed"
  | "rejected"
  | "cancelled"
  | "expired"
  | "completed";

export type PaymentStatus =
  | "pending"
  | "submitted"
  | "verified"
  | "rejected"
  | "refunded"
  | "partially_refunded";

export interface QuotationView {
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
}

export interface PaymentSummaryView {
  status: PaymentStatus;
  claimedAmount: string | null;
  verifiedAmount: string | null;
  currency: CurrencyCode;
  method: "upi" | "cash" | "bank_transfer" | "razorpay" | "other" | null;
  transactionReference: string | null;
  submittedAt: ISODateTime | null;
  verifiedAt: ISODateTime | null;
}

export interface BookingStatusView {
  id: UUID;
  reference: string;
  status: BookingStatus;
  serviceName: string;
  eventStart: ISODateTime;
  eventAddress: string;
  peopleCount: number;
  currentQuotation: QuotationView | null;
  paymentSummary: PaymentSummaryView | null;
}

export interface DashboardBooking extends BookingStatusView {
  customer: {
    fullName: string;
    phone: string;
    email: string | null;
    internalNotes?: string | null;
  };
  quoteHistory: QuotationView[];
  payments: PaymentSummaryView[];
  availableActions: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}
