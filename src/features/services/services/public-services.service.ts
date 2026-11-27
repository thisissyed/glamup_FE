import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { PublicService } from "@/types/api";

export async function getPublicServices(): Promise<PublicService[]> {
  return apiRequest<PublicService[]>(API_ENDPOINTS.public.services, {
    method: "GET",
  });
}
