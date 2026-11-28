import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { PublicService } from "@/types/api";

export async function getPublicServices(): Promise<PublicService[]> {
  const raw = await apiRequest<Record<string, unknown>[]>(
    API_ENDPOINTS.public.services,
    {
      method: "GET",
    }
  );
  return raw.map((item) => ({
    id: String(item.id),
    name: String(item.name || "Artistry Service"),
    description: String(item.description || ""),
    durationMinutes: Number(item.durationMinutes || item.duration_minutes || 120),
    basePrice: item.basePrice || item.base_price ? String(item.basePrice || item.base_price) : undefined,
    displayPrice:
      item.displayPrice
        ? String(item.displayPrice)
        : item.basePrice
        ? Number(item.basePrice).toLocaleString("en-IN")
        : item.base_price
        ? Number(item.base_price).toLocaleString("en-IN")
        : "10,000",
    currency: "INR",
    isActive: Boolean(item.isActive ?? item.is_active ?? true),
  }));
}
