import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { PortfolioItem } from "@/types/api";

export async function getPublicPortfolio(category?: string): Promise<PortfolioItem[]> {
  const params = category && category !== "all" ? { category } : undefined;
  return apiRequest<PortfolioItem[]>(API_ENDPOINTS.public.portfolio, {
    method: "GET",
    params,
  });
}
