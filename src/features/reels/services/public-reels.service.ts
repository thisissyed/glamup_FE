import { apiRequest } from "@/lib/api/client";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { FeaturedReel } from "@/types/api";

export async function getPublicReels(): Promise<FeaturedReel[]> {
  const raw = await apiRequest<Record<string, unknown>[]>(
    API_ENDPOINTS.public.reels,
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
