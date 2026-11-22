export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type BookingStatus =
  | "requested"
  | "quoted"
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
  | "paid"
  | "failed"
  | "refunded"
  | "partially_refunded";

export type PaymentMethod = "upi" | "cash" | "bank_transfer" | "razorpay";

export type BusinessRole = "owner" | "staff";

export type ServiceMode = "home" | "customer_location";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          display_name?: string;
          avatar_url?: string | null;
          created_at?: string;
        };
      };
      businesses: {
        Row: {
          id: string;
          name: string;
          timezone: string;
          service_area_label: string | null;
          travel_fees_policy: Json | null;
          upi_id: string | null;
          upi_qr_asset_id: string | null;
          cancellation_policy_template: string | null;
          verification_reminder_hours: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          timezone?: string;
          service_area_label?: string | null;
          travel_fees_policy?: Json | null;
          upi_id?: string | null;
          upi_qr_asset_id?: string | null;
          cancellation_policy_template?: string | null;
          verification_reminder_hours?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          timezone?: string;
          service_area_label?: string | null;
          travel_fees_policy?: Json | null;
          upi_id?: string | null;
          upi_qr_asset_id?: string | null;
          cancellation_policy_template?: string | null;
          verification_reminder_hours?: number;
          created_at?: string;
        };
      };
      business_members: {
        Row: {
          id: string;
          business_id: string;
          profile_id: string;
          role: BusinessRole;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          profile_id: string;
          role: BusinessRole;
          created_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          profile_id?: string;
          role?: BusinessRole;
          created_at?: string;
        };
      };
      services: {
        Row: {
          id: string;
          business_id: string;
          name: string;
          description: string | null;
          duration_minutes: number;
          price: number;
          display_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          name: string;
          description?: string | null;
          duration_minutes: number;
          price: number;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          name?: string;
          description?: string | null;
          duration_minutes?: number;
          price?: number;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
      };
      availability_rules: {
        Row: {
          id: string;
          business_id: string;
          weekday: number;
          start_time: string;
          end_time: string;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          business_id: string;
          weekday: number;
          start_time: string;
          end_time: string;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          business_id?: string;
          weekday?: number;
          start_time?: string;
          end_time?: string;
          is_active?: boolean;
        };
      };
      blocked_dates: {
        Row: {
          id: string;
          business_id: string;
          blocked_date: string;
          all_day: boolean;
          start_time: string | null;
          end_time: string | null;
          reason: string | null;
        };
        Insert: {
          id?: string;
          business_id: string;
          blocked_date: string;
          all_day?: boolean;
          start_time?: string | null;
          end_time?: string | null;
          reason?: string | null;
        };
        Update: {
          id?: string;
          business_id?: string;
          blocked_date?: string;
          all_day?: boolean;
          start_time?: string | null;
          end_time?: string | null;
          reason?: string | null;
        };
      };
      customers: {
        Row: {
          id: string;
          business_id: string;
          name: string;
          phone_e164: string;
          email: string | null;
          notes: string | null;
          booking_count: number;
          last_booking_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          name: string;
          phone_e164: string;
          email?: string | null;
          notes?: string | null;
          booking_count?: number;
          last_booking_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          name?: string;
          phone_e164?: string;
          email?: string | null;
          notes?: string | null;
          booking_count?: number;
          last_booking_at?: string | null;
          created_at?: string;
        };
      };
      bookings: {
        Row: {
          id: string;
          idempotency_key: string | null;
          business_id: string;
          customer_id: string;
          service_id: string;
          status: BookingStatus;
          payment_status: PaymentStatus;
          event_date: string;
          preferred_time: string;
          service_mode: ServiceMode;
          people_count: number;
          event_address: string | null;
          quoted_price: number | null;
          advance_required: number | null;
          advance_paid: number | null;
          balance_due: number | null;
          payment_deadline: string | null;
          currency: string;
          service_duration_minutes: number;
          prep_buffer_minutes: number;
          cleanup_buffer_minutes: number;
          travel_buffer_minutes: number;
          starts_at: string;
          ends_at: string;
          booking_slot: string | null;
          quoted_at: string | null;
          confirmed_at: string | null;
          completed_at: string | null;
          cancelled_at: string | null;
          cancellation_policy_snapshot: string | null;
          access_token_hash: string | null;
          access_token_expires_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          idempotency_key?: string | null;
          business_id: string;
          customer_id: string;
          service_id: string;
          status: BookingStatus;
          payment_status: PaymentStatus;
          event_date: string;
          preferred_time: string;
          service_mode?: ServiceMode;
          people_count?: number;
          event_address?: string | null;
          quoted_price?: number | null;
          advance_required?: number | null;
          advance_paid?: number | null;
          balance_due?: number | null;
          payment_deadline?: string | null;
          currency?: string;
          service_duration_minutes: number;
          prep_buffer_minutes?: number;
          cleanup_buffer_minutes?: number;
          travel_buffer_minutes?: number;
          starts_at: string;
          ends_at: string;
          quoted_at?: string | null;
          confirmed_at?: string | null;
          completed_at?: string | null;
          cancelled_at?: string | null;
          cancellation_policy_snapshot?: string | null;
          access_token_hash?: string | null;
          access_token_expires_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          idempotency_key?: string | null;
          business_id?: string;
          customer_id?: string;
          service_id?: string;
          status?: BookingStatus;
          payment_status?: PaymentStatus;
          event_date?: string;
          preferred_time?: string;
          service_mode?: ServiceMode;
          people_count?: number;
          event_address?: string | null;
          quoted_price?: number | null;
          advance_required?: number | null;
          advance_paid?: number | null;
          balance_due?: number | null;
          payment_deadline?: string | null;
          currency?: string;
          service_duration_minutes?: number;
          prep_buffer_minutes?: number;
          cleanup_buffer_minutes?: number;
          travel_buffer_minutes?: number;
          starts_at?: string;
          ends_at?: string;
          quoted_at?: string | null;
          confirmed_at?: string | null;
          completed_at?: string | null;
          cancelled_at?: string | null;
          cancellation_policy_snapshot?: string | null;
          access_token_hash?: string | null;
          access_token_expires_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      booking_status_history: {
        Row: {
          id: string;
          booking_id: string;
          old_status: string;
          new_status: string;
          changed_by: string;
          changed_at: string;
          reason: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          old_status: string;
          new_status: string;
          changed_by: string;
          changed_at?: string;
          reason: string;
        };
        Update: {
          id?: string;
          booking_id?: string;
          old_status?: string;
          new_status?: string;
          changed_by?: string;
          changed_at?: string;
          reason?: string;
        };
      };
      quotation_revisions: {
        Row: {
          id: string;
          booking_id: string;
          quoted_price: number;
          advance_required: number;
          payment_deadline: string;
          cancellation_policy_snapshot: string | null;
          revision_number: number;
          created_at: string;
          created_by: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          quoted_price: number;
          advance_required: number;
          payment_deadline: string;
          cancellation_policy_snapshot?: string | null;
          revision_number: number;
          created_at?: string;
          created_by: string;
        };
        Update: {
          id?: string;
          booking_id?: string;
          quoted_price?: number;
          advance_required?: number;
          payment_deadline?: string;
          cancellation_policy_snapshot?: string | null;
          revision_number?: number;
          created_at?: string;
          created_by?: string;
        };
      };
      payments: {
        Row: {
          id: string;
          booking_id: string;
          quotation_revision_id: string | null;
          claimed_amount: number | null;
          verified_amount: number | null;
          currency: string;
          payment_method: PaymentMethod | null;
          payment_status: PaymentStatus;
          transaction_reference: string | null;
          claimed_payment_at: string | null;
          claim_submitted_at: string | null;
          payment_received_at: string | null;
          verified_by: string | null;
          verified_at: string | null;
          paid_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          booking_id: string;
          quotation_revision_id?: string | null;
          claimed_amount?: number | null;
          verified_amount?: number | null;
          currency?: string;
          payment_method?: PaymentMethod | null;
          payment_status: PaymentStatus;
          transaction_reference?: string | null;
          claimed_payment_at?: string | null;
          claim_submitted_at?: string | null;
          payment_received_at?: string | null;
          verified_by?: string | null;
          verified_at?: string | null;
          paid_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          booking_id?: string;
          quotation_revision_id?: string | null;
          claimed_amount?: number | null;
          verified_amount?: number | null;
          currency?: string;
          payment_method?: PaymentMethod | null;
          payment_status?: PaymentStatus;
          transaction_reference?: string | null;
          claimed_payment_at?: string | null;
          claim_submitted_at?: string | null;
          payment_received_at?: string | null;
          verified_by?: string | null;
          verified_at?: string | null;
          paid_at?: string | null;
          created_at?: string;
        };
      };
      portfolio_items: {
        Row: {
          id: string;
          business_id: string;
          title: string;
          description: string | null;
          category: string;
          image_asset_id: string;
          display_order: number;
          is_published: boolean;
          consent_given: boolean;
          consent_date: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_id: string;
          title: string;
          description?: string | null;
          category: string;
          image_asset_id: string;
          display_order?: number;
          is_published?: boolean;
          consent_given?: boolean;
          consent_date?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          business_id?: string;
          title?: string;
          description?: string | null;
          category?: string;
          image_asset_id?: string;
          display_order?: number;
          is_published?: boolean;
          consent_given?: boolean;
          consent_date?: string | null;
          created_at?: string;
        };
      };
      rate_limits: {
        Row: {
          id: string;
          ip_hash: string;
          action: string;
          window_start: string;
          count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          ip_hash: string;
          action: string;
          window_start: string;
          count?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          ip_hash?: string;
          action?: string;
          window_start?: string;
          count?: number;
          created_at?: string;
        };
      };
    };
  };
}
