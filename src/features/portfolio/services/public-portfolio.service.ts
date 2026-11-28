import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { PortfolioItem } from "@/types/api";

export async function getPublicPortfolio(category?: string): Promise<PortfolioItem[]> {
  const params = category && category !== "all" ? { category } : undefined;
  const raw = await apiRequest<Record<string, unknown>[]>(API_ENDPOINTS.public.portfolio, {
    method: "GET",
    params,
  });
  return raw.map((item) => ({
    id: String(item.id),
    title: String(item.title || "Artistry Transformation"),
    description: item.description ? String(item.description) : null,
    category: String(item.category || "bridal"),
    mediaType: String(item.mime_type || item.mimeType || "").startsWith("video/") ? "video" : "image",
    mimeType: item.mime_type || item.mimeType ? String(item.mime_type || item.mimeType) : undefined,
    publicUrl: String(item.public_url || item.publicUrl || ""),
    thumbnailUrl: item.thumbnail_url || item.thumbnailUrl ? String(item.thumbnail_url || item.thumbnailUrl) : null,
    width: item.width ? Number(item.width) : null,
    height: item.height ? Number(item.height) : null,
    durationSeconds: item.duration_seconds || item.durationSeconds ? Number(item.duration_seconds || item.durationSeconds) : null,
    altText: String(item.title || "Artistry look"),
    isPublished: Boolean(item.is_published ?? item.isPublished ?? true),
    consentGiven: Boolean(item.consent_given ?? item.consentGiven ?? true),
  }));
}
