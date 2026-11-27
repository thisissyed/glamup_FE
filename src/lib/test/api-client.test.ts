import { describe, it, expect, vi, beforeEach } from "vitest";
import { apiRequest, buildUrl, getApiBaseUrl } from "../api/client";
import { ApiException, normalizeApiError } from "../api/errors";

describe("API Client Infrastructure", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    process.env.NEXT_PUBLIC_API_BASE_URL = "https://api.glamup.com/api/v1";
  });

  describe("buildUrl & getApiBaseUrl", () => {
    it("returns configured base URL without trailing slash", () => {
      process.env.NEXT_PUBLIC_API_BASE_URL = "https://api.glamup.com/api/v1/";
      expect(getApiBaseUrl()).toBe("https://api.glamup.com/api/v1");
    });

    it("correctly constructs endpoint URL and query parameters", () => {
      const url = buildUrl("/bookings", { page: 2, limit: 10, search: "bridal" });
      expect(url).toBe("https://api.glamup.com/api/v1/bookings?page=2&limit=10&search=bridal");
    });
  });

  describe("apiRequest", () => {
    it("successfully parses JSON responses on 200 OK", async () => {
      const mockData = { id: "123", name: "Bridal Makeup" };
      vi.spyOn(global, "fetch").mockResolvedValueOnce(
        new Response(JSON.stringify(mockData), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        })
      );

      const result = await apiRequest<{ id: string; name: string }>("/services");
      expect(result).toEqual(mockData);
    });

    it("handles 204 No Content without failing JSON parsing", async () => {
      vi.spyOn(global, "fetch").mockResolvedValueOnce(
        new Response(null, {
          status: 204,
        })
      );

      const result = await apiRequest<void>("/session", { method: "DELETE" });
      expect(result).toBeUndefined();
    });

    it("throws ApiException with fieldErrors on 400 Bad Request", async () => {
      const errorPayload = {
        code: "VALIDATION_FAILED",
        message: "Invalid booking request parameters",
        fieldErrors: {
          phone: "Phone number must be in E.164 format",
        },
      };

      vi.spyOn(global, "fetch").mockResolvedValueOnce(
        new Response(JSON.stringify(errorPayload), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        })
      );

      await expect(
        apiRequest("/bookings/request", {
          method: "POST",
          body: { phone: "invalid" },
        })
      ).rejects.toThrowError("Invalid booking request parameters");
    });

    it("throws ApiException with NETWORK_ERROR code when fetch fails", async () => {
      vi.spyOn(global, "fetch").mockRejectedValueOnce(new TypeError("Failed to fetch"));

      try {
        await apiRequest("/health");
        expect.unreachable();
      } catch (err) {
        expect(err).toBeInstanceOf(ApiException);
        const apiErr = (err as ApiException).toApiError();
        expect(apiErr.code).toBe("NETWORK_ERROR");
      }
    });
  });

  describe("normalizeApiError", () => {
    it("normalizes standard backend error objects", () => {
      const raw = {
        code: "UNAUTHORIZED",
        message: "Session expired",
        requestId: "req-abc",
      };
      const normalized = normalizeApiError(raw, 401);
      expect(normalized.code).toBe("UNAUTHORIZED");
      expect(normalized.message).toBe("Session expired");
      expect(normalized.status).toBe(401);
      expect(normalized.requestId).toBe("req-abc");
    });

    it("normalizes unknown exception instances", () => {
      const err = new Error("Something broke");
      const normalized = normalizeApiError(err);
      expect(normalized.code).toBe("CLIENT_ERROR");
      expect(normalized.message).toBe("Something broke");
    });
  });
});
