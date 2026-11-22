import { BookingStatus, PaymentStatus, ServiceMode } from "./database";

export interface Booking {
  id: string;
  idempotency_key?: string | null;
  business_id: string;
  customer_id: string;
  service_id: string;
  status: BookingStatus;
  payment_status: PaymentStatus;
  event_date: string;
  preferred_time: string;
  service_mode: ServiceMode;
  people_count: number;
  event_address?: string | null;
  quoted_price?: number | null;
  advance_required?: number | null;
  advance_paid?: number | null;
  balance_due?: number | null;
  payment_deadline?: string | null;
  currency: string;
  service_duration_minutes: number;
  prep_buffer_minutes: number;
  cleanup_buffer_minutes: number;
  travel_buffer_minutes: number;
  starts_at: string;
  ends_at: string;
  booking_slot?: string | null;
  quoted_at?: string | null;
  confirmed_at?: string | null;
  completed_at?: string | null;
  cancelled_at?: string | null;
  cancellation_policy_snapshot?: string | null;
  access_token_hash?: string | null;
  access_token_expires_at?: string | null;
  created_at: string;
  updated_at: string;
}

export interface GuestBookingRequest {
  idempotency_key: string;
  service_id: string;
  customer: {
    name: string;
    phone_e164: string;
    email?: string;
  };
  event_date: string;
  preferred_time: string;
  event_address?: string;
  service_mode: ServiceMode;
  people_count?: number;
  additional_requirements?: string;
  inspiration_image_asset_id?: string;
}
