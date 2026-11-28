"use client";

import { useQuery } from "@tanstack/react-query";
import { getPublicServices } from "../services/public-services.service";
import { PublicService } from "@/types/api";

export const PUBLIC_SERVICES_QUERY_KEY = ["public-services"] as const;

export function usePublicServices() {
  return useQuery<PublicService[], Error>({
    queryKey: PUBLIC_SERVICES_QUERY_KEY,
    queryFn: getPublicServices,
    staleTime: 1000 * 10, // 10 seconds cache for reactive synchronization
    retry: 1,
  });
}
