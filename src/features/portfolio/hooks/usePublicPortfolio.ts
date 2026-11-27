"use client";

import { useQuery } from "@tanstack/react-query";
import { getPublicPortfolio } from "../services/public-portfolio.service";
import { PortfolioItem } from "@/types/api";

export const PUBLIC_PORTFOLIO_QUERY_KEY = ["public-portfolio"] as const;

export function usePublicPortfolio(category?: string) {
  return useQuery<PortfolioItem[], Error>({
    queryKey: [...PUBLIC_PORTFOLIO_QUERY_KEY, category ?? "all"],
    queryFn: () => getPublicPortfolio(category),
    staleTime: 1000 * 60 * 10, // 10 minutes cache
    retry: 1,
  });
}
