export interface Customer {
  id: string;
  business_id: string;
  name: string;
  phone_e164: string;
  email?: string | null;
  notes?: string | null;
  booking_count: number;
  last_booking_at?: string | null;
  created_at: string;
}

export interface CustomerInput {
  name: string;
  phone_e164: string;
  email?: string;
  notes?: string;
}
