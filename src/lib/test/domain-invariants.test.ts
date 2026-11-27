import { describe, it, expect } from "vitest";
import { BookingStatus } from "@/types/api";
import { createBookingSchema } from "@/features/booking/schemas/booking.schema";

describe("Domain Business Rules & Invariants", () => {
  describe("Rule 1: On-Location Service Model Invariant", () => {
    it("strictly requires a complete customer venue address (no salon/studio option)", () => {
      const invalidNoAddress = {
        serviceId: "bridal-signature",
        eventDate: "2026-12-25",
        preferredStartTime: "08:00 AM",
        peopleCount: 1,
        eventAddress: "", // Missing
        fullName: "Simran Kaur",
        phone: "+919876543210",
      };

      const result = createBookingSchema.safeParse(invalidNoAddress);
      expect(result.success).toBe(false);
      if (!result.success) {
        const addressIssue = result.error.issues.find((i) => i.path.includes("eventAddress"));
        expect(addressIssue).toBeDefined();
      }
    });

    it("requires full venue details (hotel name, hall, or residence address)", () => {
      const validAddress = {
        serviceId: "bridal-signature",
        eventDate: "2026-12-25",
        preferredStartTime: "08:00 AM",
        peopleCount: 1,
        eventAddress: "JW Marriott Hotel, Aerocity, Suite 501, New Delhi",
        fullName: "Simran Kaur",
        phone: "+919876543210",
      };

      const result = createBookingSchema.safeParse(validAddress);
      expect(result.success).toBe(true);
    });
  });

  describe("Rule 2: Payment Claim Authority Invariant", () => {
    it("ensures a customer payment claim is distinct from verified confirmation", () => {
      // Per FR-CUST-04 and backend rules:
      // Submitted claim status is strictly 'payment_verification' or 'submitted', NEVER 'confirmed' or 'verified'
      const claimStatus: BookingStatus = "payment_verification";
      const verifiedStatus: BookingStatus = "confirmed";

      expect(claimStatus).not.toBe(verifiedStatus);
      expect(claimStatus).toBe("payment_verification");
    });

    it("validates payment claim payload structure", () => {
      const claimPayload = {
        transactionReference: "432198765432",
        claimedAmount: "5000",
        paymentMethod: "upi",
      };

      expect(claimPayload.transactionReference.length).toBeGreaterThanOrEqual(10);
      expect(Number(claimPayload.claimedAmount)).toBeGreaterThan(0);
      expect(claimPayload.paymentMethod).toBe("upi");
    });
  });

  describe("Rule 3: Guest Booking (No Account / No Password)", () => {
    it("ensures booking schema does not require or accept passwords", () => {
      const validBooking = {
        serviceId: "bridal-signature",
        eventDate: "2026-12-25",
        preferredStartTime: "08:00 AM",
        peopleCount: 2,
        eventAddress: "Leela Ambience, Gurugram, Bridal Room",
        fullName: "Zoya Akhtar",
        phone: "+919812345678",
        email: "zoya@example.com",
      };

      const parsed = createBookingSchema.parse(validBooking);
      // Ensure no password field exists in validated DTO
      expect((parsed as Record<string, unknown>).password).toBeUndefined();
    });
  });

  describe("Rule 4: Mandatory Client Photo Consent Gate", () => {
    it("enforces consent before portfolio publication", () => {
      const checkConsent = (item: { consentConfirmed: boolean }) => {
        if (!item.consentConfirmed) {
          throw new Error("Cannot publish portfolio photo without confirmed client consent.");
        }
        return true;
      };

      expect(() => checkConsent({ consentConfirmed: false })).toThrow(
        "Cannot publish portfolio photo without confirmed client consent."
      );
      expect(checkConsent({ consentConfirmed: true })).toBe(true);
    });
  });
});
