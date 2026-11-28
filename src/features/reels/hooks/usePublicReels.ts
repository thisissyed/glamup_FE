"use client";

import { useQuery } from "@tanstack/react-query";
import { getPublicReels } from "../services/public-reels.service";
import { FeaturedReel } from "@/types/api";

export const PUBLIC_REELS_QUERY_KEY = ["public-reels"] as const;

export function usePublicReels() {
  return useQuery<FeaturedReel[], Error>({
    queryKey: PUBLIC_REELS_QUERY_KEY,
    queryFn: getPublicReels,
    staleTime: 1000 * 30, // 30s cache
    retry: 1,
  });
}
