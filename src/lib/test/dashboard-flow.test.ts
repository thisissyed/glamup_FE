import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  loginArtist,
  getAuthSession,
} from "@/features/auth/services/auth.service";
import {
  createQuotation,
  verifyPaymentClaim,
  rejectPaymentClaim,
} from "@/features/dashboard/services/dashboard.service";
import { API_ENDPOINTS } from "@/lib/api/endpoints";

describe("Artist Operations & Dashboard API Integration", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:4000/api/v1");
  });

  afterEach(() => {
    global.fetch = originalFetch;
    vi.unstubAllEnvs();
  });

  describe("Authentication Service", () => {
    it("submits login credentials and returns session", async () => {
      const mockSession = {
        user: {
          id: "u-1",
          email: "rumsha@glamup.com",
          name: "Rumsha",
          role: "artist" as const,
        },
        token: "jwt-token-xyz",
      };

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ "content-type": "application/json" }),
        json: async () => mockSession,
      } as unknown as Response);

      const res = await loginArtist({
        email: "rumsha@glamup.com",
        password: "securepassword",
      });

      expect(res).toEqual(mockSession);
      expect(global.fetch).toHaveBeenCalledWith(
        "http://localhost:4000/api/v1" + API_ENDPOINTS.auth.login,
        expect.objectContaining({ method: "POST" })
      );
    });

    it("fetches active user session", async () => {
      const mockUser = {
        id: "u-1",
        email: "rumsha@glamup.com",
        name: "Rumsha",
        role: "artist" as const,
      };

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ "content-type": "application/json" }),
        json: async () => mockUser,
      } as unknown as Response);

      const session = await getAuthSession();
      expect(session).toEqual(mockUser);
    });
  });

  describe("Quotation Management", () => {
    it("creates custom quotation revision for booking request", async () => {
      const mockQuote = {
        id: "q-rev-1",
        revisionNumber: 1,
        quotedTotal: "17,500",
        travelFee: "2,500",
        advanceRequired: "5,000",
        balanceDue: "12,500",
        currency: "INR" as const,
        paymentDeadline: "2026-12-15T18:00:00Z",
        cancellationPolicy: "Standard",
        createdAt: "2026-11-27T10:00:00Z",
      };

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ "content-type": "application/json" }),
        json: async () => mockQuote,
      } as unknown as Response);

      const result = await createQuotation("b-123", {
        servicePrice: 15000,
        travelFee: 2500,
        advanceRequired: 5000,
        paymentDeadline: "2026-12-15T18:00:00Z",
      });

      expect(result).toEqual(mockQuote);
      expect(global.fetch).toHaveBeenCalledWith(
        "http://localhost:4000/api/v1" + API_ENDPOINTS.quotations.create("b-123"),
        expect.objectContaining({ method: "POST" })
      );
    });
  });

  describe("Payment Claim Verification", () => {
    it("verifies payment claim and returns updated summary", async () => {
      const mockVerified = {
        status: "verified" as const,
        claimedAmount: "5000",
        verifiedAmount: "5000",
        currency: "INR" as const,
        method: "upi" as const,
        transactionReference: "UTR123456789",
        submittedAt: "2026-11-26T12:00:00Z",
        verifiedAt: "2026-11-27T10:00:00Z",
      };

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ "content-type": "application/json" }),
        json: async () => mockVerified,
      } as unknown as Response);

      const res = await verifyPaymentClaim("pay-101", "Verified via HDFC statement");
      expect(res).toEqual(mockVerified);
      expect(global.fetch).toHaveBeenCalledWith(
        "http://localhost:4000/api/v1" + API_ENDPOINTS.payments.verify("pay-101"),
        expect.objectContaining({ method: "POST" })
      );
    });

    it("rejects payment claim with a recorded reason", async () => {
      const mockRejected = {
        status: "rejected" as const,
        claimedAmount: "5000",
        verifiedAmount: null,
        currency: "INR" as const,
        method: "upi" as const,
        transactionReference: "INVALID_UTR",
        submittedAt: "2026-11-26T12:00:00Z",
        verifiedAt: null,
      };

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        headers: new Headers({ "content-type": "application/json" }),
        json: async () => mockRejected,
      } as unknown as Response);

      const res = await rejectPaymentClaim("pay-101", "UTR not matching statement");
      expect(res).toEqual(mockRejected);
      expect(global.fetch).toHaveBeenCalledWith(
        "http://localhost:4000/api/v1" + API_ENDPOINTS.payments.reject("pay-101"),
        expect.objectContaining({ method: "POST" })
      );
    });
  });
});
