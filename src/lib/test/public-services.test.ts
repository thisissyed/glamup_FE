import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getPublicServices } from "@/features/services/services/public-services.service";
import { getPublicPortfolio } from "@/features/portfolio/services/public-portfolio.service";
import { API_ENDPOINTS } from "@/lib/api/endpoints";

describe("Public Services and Portfolio API Integration", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:4000/api/v1");
  });

  afterEach(() => {
    global.fetch = originalFetch;
    vi.unstubAllEnvs();
  });

  it("fetches public services successfully", async () => {
    const mockServices = [
      {
        id: "svc-1",
        name: "Bridal Artistry",
        description: "Full bridal glam",
        durationMinutes: 180,
        basePrice: undefined,
        displayPrice: "15000",
        currency: "INR" as const,
        isActive: true,
      },
    ];

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Headers({ "content-type": "application/json" }),
      json: async () => mockServices,
    } as unknown as Response);

    const result = await getPublicServices();
    expect(result).toEqual(mockServices);
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1" + API_ENDPOINTS.public.services,
      expect.objectContaining({ method: "GET" })
    );
  });

  it("fetches public portfolio with category query param", async () => {
    const mockPortfolio = [
      {
        id: "port-1",
        title: "Regal Bride",
        description: null,
        category: "bridal",
        mediaType: "image" as const,
        mimeType: undefined,
        publicUrl: "https://example.com/img1.jpg",
        thumbnailUrl: null,
        width: 1200,
        height: 1600,
        durationSeconds: null,
        altText: "Regal Bride",
        isPublished: true,
        consentGiven: true,
      },
    ];

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Headers({ "content-type": "application/json" }),
      json: async () => mockPortfolio,
    } as unknown as Response);

    const result = await getPublicPortfolio("bridal");
    expect(result).toEqual(mockPortfolio);
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1" + API_ENDPOINTS.public.portfolio + "?category=bridal",
      expect.objectContaining({ method: "GET" })
    );
  });
});
