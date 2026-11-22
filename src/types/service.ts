export interface Service {
  id: string;
  business_id: string;
  name: string;
  description?: string | null;
  duration_minutes: number;
  price: number;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface ServiceInput {
  name: string;
  description?: string;
  duration_minutes: number;
  price: number;
  display_order?: number;
  is_active?: boolean;
}
