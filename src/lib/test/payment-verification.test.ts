import { describe, it, expect } from "vitest";

/**
 * Pure simulation of the verify_booking_payment RPC business logic rules.
 * This unit test validates state-transition invariants independently of a live Postgres engine.
 */
interface Booking {
  id: string;
  status: "requested" | "quoted" | "awaiting_advance" | "payment_verification" | "confirmed" | "rejected" | "cancelled" | "expired" | "completed";
  payment_status: "pending" | "submitted" | "paid" | "failed" | "refunded" | "partially_refunded";
  quoted_price: number;
  advance_required: number;
  advance_paid: number;
  balance_due: number;
  payment_deadline: string | null;
  confirmed_at: string | null;
}

interface Payment {
  id: string;
  booking_id: string;
  verified_amount: number | null;
  payment_status: "pending" | "submitted" | "paid" | "failed";
}

function simulateVerifyBookingPayment(
  booking: Booking,
  payment: Payment,
  verifiedAmount: number,
  paymentReceivedAt: Date,
  previousVerifiedSum: number = 0
) {
  // 1. Booking status eligibility
  if (["cancelled", "rejected", "expired", "completed"].includes(booking.status)) {
    throw new Error(`INVALID_BOOKING_STATUS: Cannot verify payment for booking in ${booking.status} status`);
  }

  // 2. Duplicate verification prevention
  if (payment.payment_status === "paid") {
    throw new Error("ALREADY_VERIFIED: Payment has already been verified");
  }

  // 3. Amount and timestamp validation
  if (verifiedAmount <= 0) {
    throw new Error("INVALID_AMOUNT: Verified amount must be positive");
  }

  // 4. Deadline enforcement
  if (booking.payment_deadline) {
    const deadline = new Date(booking.payment_deadline);
    if (paymentReceivedAt > deadline) {
      throw new Error(`DEADLINE_EXCEEDED: Payment was received after the configured payment deadline of ${booking.payment_deadline}`);
    }
  }

  // 5. Calculations
  const newAdvancePaid = previousVerifiedSum + verifiedAmount;
  const newBalanceDue = Math.max(0, booking.quoted_price - newAdvancePaid);
  const advanceMet = newAdvancePaid >= booking.advance_required;

  // 6. Payment status logic: ONLY 'paid' when full balance is settled
  const newPaymentStatus = newBalanceDue === 0 ? "paid" : "submitted";

  // 7. Booking status logic:
  // INVARIANT: Never mark 'completed' here. Preserving 'confirmed' protects GiST exclusion slot constraint.
  const newBookingStatus = advanceMet ? "confirmed" : booking.status;

  return {
    booking_id: booking.id,
    payment_id: payment.id,
    status: newBookingStatus,
    payment_status: newPaymentStatus,
    advance_paid: newAdvancePaid,
    advance_required: booking.advance_required,
    balance_due: newBalanceDue,
    advance_met: advanceMet,
  };
}

describe("Payment Verification Business Invariants", () => {
  const baseBooking: Booking = {
    id: "b-001",
    status: "awaiting_advance",
    payment_status: "pending",
    quoted_price: 5000,
    advance_required: 1500,
    advance_paid: 0,
    balance_due: 5000,
    payment_deadline: "2026-12-01T18:00:00Z",
    confirmed_at: null,
  };

  const basePayment: Payment = {
    id: "p-001",
    booking_id: "b-001",
    verified_amount: null,
    payment_status: "submitted",
  };

  it("transitions booking to 'confirmed' when advance requirement is met", () => {
    const result = simulateVerifyBookingPayment(
      baseBooking,
      basePayment,
      1500,
      new Date("2026-11-25T12:00:00Z")
    );

    expect(result.status).toBe("confirmed");
    expect(result.advance_met).toBe(true);
    expect(result.advance_paid).toBe(1500);
    expect(result.balance_due).toBe(3500);
    expect(result.payment_status).toBe("submitted");
  });

  it("NEVER marks booking as 'completed' even when full payment (100%) is settled upfront", () => {
    // Crucial invariant: 'completed' status removes slot protection in GiST exclusion constraint.
    const result = simulateVerifyBookingPayment(
      baseBooking,
      basePayment,
      5000,
      new Date("2026-11-25T12:00:00Z")
    );

    expect(result.status).toBe("confirmed");
    expect(result.status).not.toBe("completed");
    expect(result.balance_due).toBe(0);
    expect(result.payment_status).toBe("paid");
  });

  it("leaves booking unconfirmed if payment is below advance requirement (partial payment)", () => {
    const result = simulateVerifyBookingPayment(
      baseBooking,
      basePayment,
      1000, // advance required is 1500
      new Date("2026-11-25T12:00:00Z")
    );

    expect(result.status).toBe("awaiting_advance");
    expect(result.advance_met).toBe(false);
    expect(result.advance_paid).toBe(1000);
    expect(result.balance_due).toBe(4000);
    expect(result.payment_status).toBe("submitted");
  });

  it("rejects verification if payment was received after the configured deadline", () => {
    expect(() =>
      simulateVerifyBookingPayment(
        baseBooking,
        basePayment,
        1500,
        new Date("2026-12-02T10:00:00Z") // after 2026-12-01T18:00:00Z
      )
    ).toThrow(/DEADLINE_EXCEEDED/);
  });

  it("rejects duplicate verification on an already verified payment", () => {
    const alreadyVerifiedPayment: Payment = {
      ...basePayment,
      payment_status: "paid",
      verified_amount: 1500,
    };

    expect(() =>
      simulateVerifyBookingPayment(
        baseBooking,
        alreadyVerifiedPayment,
        1500,
        new Date("2026-11-25T12:00:00Z")
      )
    ).toThrow(/ALREADY_VERIFIED/);
  });

  it("rejects verification for cancelled, rejected, or completed bookings", () => {
    const cancelledBooking: Booking = { ...baseBooking, status: "cancelled" };
    const rejectedBooking: Booking = { ...baseBooking, status: "rejected" };
    const completedBooking: Booking = { ...baseBooking, status: "completed" };

    expect(() =>
      simulateVerifyBookingPayment(cancelledBooking, basePayment, 1500, new Date("2026-11-25T12:00:00Z"))
    ).toThrow(/INVALID_BOOKING_STATUS/);

    expect(() =>
      simulateVerifyBookingPayment(rejectedBooking, basePayment, 1500, new Date("2026-11-25T12:00:00Z"))
    ).toThrow(/INVALID_BOOKING_STATUS/);

    expect(() =>
      simulateVerifyBookingPayment(completedBooking, basePayment, 1500, new Date("2026-11-25T12:00:00Z"))
    ).toThrow(/INVALID_BOOKING_STATUS/);
  });
});
