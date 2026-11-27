import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  createBookingSchema,
  paymentClaimSchema,
} from "@/features/booking/schemas/booking.schema";
import {
  createBookingRequest,
  submitPaymentClaim,
} from "@/features/booking/services/booking.service";
import { API_ENDPOINTS } from "@/lib/api/endpoints";

describe("Booking Form Validation Schemas", () => {
  describe("createBookingSchema", () => {
    it("validates valid booking request input", () => {
      const validData = {
        serviceId: "bridal-signature",
        eventDate: "2026-12-25",
        preferredStartTime: "08:00 AM",
        peopleCount: 1,
        eventAddress: "Hotel Taj Palace, Suite 201, Delhi",
        fullName: "Ayesha Khan",
        phone: "+919876543210",
        email: "ayesha@example.com",
        customerNotes: "Soft glam preference",
      };

      const result = createBookingSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("fails when phone number is invalid", () => {
      const invalidData = {
        serviceId: "bridal-signature",
        eventDate: "2026-12-25",
        preferredStartTime: "08:00 AM",
        peopleCount: 1,
        eventAddress: "Hotel Taj Palace, Suite 201, Delhi",
        fullName: "Ayesha Khan",
        phone: "123", // Too short
      };

      const result = createBookingSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((i) => i.path.includes("phone"))).toBe(true);
      }
    });

    it("fails when event address is too short", () => {
      const invalidData = {
        serviceId: "bridal-signature",
        eventDate: "2026-12-25",
        preferredStartTime: "08:00 AM",
        peopleCount: 1,
        eventAddress: "Home", // Less than 8 chars
        fullName: "Ayesha Khan",
        phone: "+919876543210",
      };

      const result = createBookingSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it("coerces peopleCount to number and validates minimum", () => {
      const validData = {
        serviceId: "bridal-signature",
        eventDate: "2026-12-25",
        preferredStartTime: "08:00 AM",
        peopleCount: "3", // string input coerced
        eventAddress: "Hotel Taj Palace, Delhi",
        fullName: "Ayesha Khan",
        phone: "+919876543210",
      };

      const result = createBookingSchema.safeParse(validData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.peopleCount).toBe(3);
      }
    });
  });

  describe("paymentClaimSchema", () => {
    it("validates a proper payment claim", () => {
      const claim = {
        transactionReference: "432198765432",
        claimedAmount: 5000,
        paymentMethod: "upi",
        notes: "Paid via GPay",
      };

      const result = paymentClaimSchema.safeParse(claim);
      expect(result.success).toBe(true);
    });

    it("rejects non-positive payment amount", () => {
      const claim = {
        transactionReference: "432198765432",
        claimedAmount: -500,
        paymentMethod: "upi",
      };

      const result = paymentClaimSchema.safeParse(claim);
      expect(result.success).toBe(false);
    });

    it("rejects invalid payment method", () => {
      const claim = {
        transactionReference: "432198765432",
        claimedAmount: 5000,
        paymentMethod: "bitcoin",
      };

      const result = paymentClaimSchema.safeParse(claim);
      expect(result.success).toBe(false);
    });
  });
});

describe("Booking Service Layer", () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:4000/api/v1");
  });

  afterEach(() => {
    global.fetch = originalFetch;
    vi.unstubAllEnvs();
  });

  it("submits booking request to correct endpoint", async () => {
    const mockResponse = {
      bookingId: "b-123",
      bookingReference: "GLAM-9999",
      status: "requested",
      submittedAt: "2026-11-27T10:00:00Z",
      message: "Request received",
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Headers({ "content-type": "application/json" }),
      json: async () => mockResponse,
    } as unknown as Response);

    const payload = {
      serviceId: "svc-1",
      customer: {
        fullName: "Ayesha Khan",
        phone: "+919876543210",
      },
      eventStart: "2026-12-25T08:00:00Z",
      peopleCount: 1,
      eventAddress: "Hotel Taj Palace, Delhi",
    };

    const res = await createBookingRequest(payload);
    expect(res).toEqual(mockResponse);
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1" + API_ENDPOINTS.booking.create,
      expect.objectContaining({ method: "POST" })
    );
  });

  it("submits payment claim to customer payment endpoint", async () => {
    const mockSummary = {
      status: "submitted",
      claimedAmount: "5000",
      verifiedAmount: null,
      currency: "INR",
      method: "upi",
      transactionReference: "UTR123456789",
      submittedAt: "2026-11-27T12:00:00Z",
      verifiedAt: null,
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Headers({ "content-type": "application/json" }),
      json: async () => mockSummary,
    } as unknown as Response);

    const res = await submitPaymentClaim("b-123", {
      transactionReference: "UTR123456789",
      claimedAmount: 5000,
      paymentMethod: "upi",
    });

    expect(res).toEqual(mockSummary);
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:4000/api/v1" + API_ENDPOINTS.customerPayment.submitClaim("b-123"),
      expect.objectContaining({ method: "POST" })
    );
  });
});
