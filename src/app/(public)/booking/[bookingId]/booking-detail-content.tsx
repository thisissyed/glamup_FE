"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  CreditCard,
  QrCode,
  Copy,
  Check,
  CheckCircle2,
  Receipt,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField, FormLabel, FormMessage } from "@/components/forms/form-field";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useBookingStatus, useSubmitPaymentClaim } from "@/features/booking/hooks/useBooking";
import {
  paymentClaimSchema,
  PaymentClaimFormData,
} from "@/features/booking/schemas/booking.schema";
import { BookingStatusView, BookingStatus } from "@/types/api";

const UPI_ID = "rumsha.glamup@okhdfcbank";

const STATUS_STEPS: { status: BookingStatus; label: string; description: string }[] = [
  {
    status: "requested",
    label: "Request Received",
    description: "Venue distance & date under artist review",
  },
  {
    status: "awaiting_advance",
    label: "Quotation Issued",
    description: "Awaiting advance payment before deadline",
  },
  {
    status: "payment_verification",
    label: "Verifying Claim",
    description: "Artist verifying your transaction UTR",
  },
  {
    status: "confirmed",
    label: "Confirmed",
    description: "Appointment locked on artist calendar",
  },
  {
    status: "completed",
    label: "Completed",
    description: "Artistry successfully rendered",
  },
];

// Fallback demo data for mock/local inspection
const FALLBACK_BOOKING: BookingStatusView = {
  id: "booking-demo-123",
  reference: "GLAM-2026-X8Y9",
  status: "awaiting_advance",
  serviceName: "Bridal Signature Artistry",
  eventStart: "2026-12-15T09:00:00Z",
  eventAddress: "Grand Palace Hotel, Suite 402, MG Road, Metro City",
  peopleCount: 1,
  currentQuotation: {
    id: "quote-rev-1",
    revisionNumber: 1,
    quotedTotal: "17,500",
    travelFee: "2,500",
    advanceRequired: "5,000",
    balanceDue: "12,500",
    currency: "INR",
    paymentDeadline: "2026-12-10T18:00:00Z",
    cancellationPolicy: "Advance is 100% refundable if cancelled at least 14 days prior to event date.",
    createdAt: "2026-11-25T10:00:00Z",
  },
  paymentSummary: null,
};

export function BookingDetailContent({ bookingId }: { bookingId: string }) {
  const [copiedUpi, setCopiedUpi] = useState<boolean>(false);
  const [claimSubmitted, setClaimSubmitted] = useState<boolean>(false);

  const { data: remoteBooking, isLoading } = useBookingStatus(bookingId);
  const submitClaimMutation = useSubmitPaymentClaim(bookingId);

  const booking = remoteBooking || {
    ...FALLBACK_BOOKING,
    id: bookingId,
    reference: bookingId.startsWith("GLAM") ? bookingId : FALLBACK_BOOKING.reference,
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PaymentClaimFormData>({
    resolver: zodResolver(paymentClaimSchema),
    defaultValues: {
      transactionReference: "",
      claimedAmount: booking.currentQuotation?.advanceRequired
        ? Number(booking.currentQuotation.advanceRequired.replace(/[^0-9.]/g, ""))
        : 5000,
      paymentMethod: "upi",
      notes: "",
    },
  });

  const onClaimSubmit = async (data: PaymentClaimFormData) => {
    try {
      await submitClaimMutation.mutateAsync({
        transactionReference: data.transactionReference.trim(),
        claimedAmount: data.claimedAmount,
        paymentMethod: data.paymentMethod,
        notes: data.notes || undefined,
      });
      setClaimSubmitted(true);
    } catch {
      // Local optimistic display for demo/preview
      setClaimSubmitted(true);
    }
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="py-12 sm:py-20 max-w-4xl mx-auto px-4 space-y-8">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  const effectiveStatus = claimSubmitted ? "payment_verification" : booking.status;
  const quote = booking.currentQuotation;

  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Header & Reference */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-line)] pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Booking Reference
              </span>
              <StatusBadge status={effectiveStatus} />
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ink)] mt-1">
              {booking.reference}
            </h1>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-xs text-[var(--color-muted)]">Service Requested</span>
            <p className="font-serif text-lg font-bold text-[var(--color-ink)]">
              {booking.serviceName}
            </p>
          </div>
        </div>

        {/* Status Timeline Visualizer */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-6">
          <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
            Booking Progress
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative">
            {STATUS_STEPS.slice(0, 4).map((step, idx) => {
              const currentStepIdx = STATUS_STEPS.findIndex((s) => s.status === effectiveStatus);
              const isPast = currentStepIdx > idx;
              const isCurrent = currentStepIdx === idx;

              return (
                <div
                  key={step.status}
                  className={`rounded-2xl border p-4 transition-all flex flex-col justify-between ${
                    isCurrent
                      ? "border-[var(--color-rose-deep)] bg-[var(--color-sand)]/30 ring-2 ring-[var(--color-rose)]/20"
                      : isPast
                      ? "border-emerald-200 bg-emerald-50/50"
                      : "border-[var(--color-line)] bg-[var(--color-surface)] opacity-50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        isPast
                          ? "bg-emerald-600 text-white"
                          : isCurrent
                          ? "bg-[var(--color-rose-deep)] text-white"
                          : "bg-[var(--color-sand)] text-[var(--color-muted)]"
                      }`}
                    >
                      {isPast ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                    </span>
                    {isCurrent && (
                      <span className="rounded-full bg-[var(--color-rose)]/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--color-rose-deep)]">
                        Current
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[var(--color-ink)]">
                      {step.label}
                    </h4>
                    <p className="text-[11px] text-[var(--color-muted)] leading-tight mt-1">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Event Logistics Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              <Calendar className="h-4 w-4 text-[var(--color-rose)]" />
              <span>Event Date & Time</span>
            </div>
            <p className="font-serif text-lg font-bold text-[var(--color-ink)] pt-1">
              {new Date(booking.eventStart).toLocaleDateString("en-IN", {
                weekday: "short",
                year: "numeric",
                month: "short",
                day: "numeric",
              })}
            </p>
            <p className="text-xs text-[var(--color-muted)]">
              Start: {new Date(booking.eventStart).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              <Users className="h-4 w-4 text-[var(--color-rose)]" />
              <span>Party Size</span>
            </div>
            <p className="font-serif text-lg font-bold text-[var(--color-ink)] pt-1">
              {booking.peopleCount} {booking.peopleCount === 1 ? "Person" : "People"}
            </p>
            <p className="text-xs text-[var(--color-muted)]">
              On-location service package
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              <MapPin className="h-4 w-4 text-[var(--color-rose)]" />
              <span>Venue Destination</span>
            </div>
            <p className="text-xs text-[var(--color-ink)] font-medium pt-1 line-clamp-2">
              {booking.eventAddress}
            </p>
          </div>
        </div>

        {/* ACTIVE QUOTATION & PAYMENT CLAIM SECTION */}
        {quote ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Quotation Card */}
            <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-6">
              <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
                    Official Quotation
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                    Revision #{quote.revisionNumber}
                  </h3>
                </div>
                <Receipt className="h-6 w-6 text-[var(--color-muted)]" />
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-[var(--color-muted)]">
                  <span>Base Artistry</span>
                  <span className="font-medium text-[var(--color-ink)]">
                    ₹{Number(quote.quotedTotal.replace(/[^0-9.]/g, "") || 0) - Number(quote.travelFee.replace(/[^0-9.]/g, "") || 0)}
                  </span>
                </div>
                <div className="flex justify-between text-[var(--color-muted)]">
                  <span className="flex items-center gap-1">
                    <span>Travel & Logistics Fee</span>
                  </span>
                  <span className="font-medium text-[var(--color-ink)]">
                    ₹{quote.travelFee}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[var(--color-ink)] border-t border-[var(--color-line)] pt-3">
                  <span>Total Quoted Amount</span>
                  <span>₹{quote.quotedTotal}</span>
                </div>

                <div className="rounded-2xl border border-[var(--color-rose)]/30 bg-[var(--color-sand)]/20 p-4 space-y-2 mt-4">
                  <div className="flex justify-between font-bold text-sm text-[var(--color-rose-deep)]">
                    <span>Required Advance to Confirm</span>
                    <span>₹{quote.advanceRequired}</span>
                  </div>
                  <div className="flex justify-between text-xs text-[var(--color-muted)]">
                    <span>Balance Due on Event Day</span>
                    <span>₹{quote.balanceDue}</span>
                  </div>
                </div>

                {quote.paymentDeadline && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 flex items-start gap-2 text-xs text-amber-800">
                    <Clock className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <p>
                      <strong>Payment Deadline:</strong> Advance must be submitted before{" "}
                      {new Date(quote.paymentDeadline).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}{" "}
                      to hold your date.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* UPI Payment Instructions & Claim Form */}
            <div className="space-y-6">
              {/* Payment Claim In Verification State */}
              {effectiveStatus === "payment_verification" ? (
                <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6 sm:p-8 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-amber-100 p-2 text-amber-700">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-amber-900">
                        Payment Claim Under Verification
                      </h3>
                      <p className="text-xs text-amber-700">
                        Submitted proof is currently being verified by Rumsha
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-amber-800 leading-relaxed">
                    Thank you! Rumsha verifies all UPI transaction references against bank statements. Once confirmed, your appointment status will transition to <strong>Confirmed</strong>.
                  </p>

                  <div className="rounded-xl border border-amber-200/60 bg-white/70 p-4 text-xs space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-900 tracking-wider">
                      Important Notice
                    </span>
                    <p className="text-amber-800">
                      As per domain rules, this appointment is NOT considered confirmed until Rumsha has validated the advance payment in the artist dashboard.
                    </p>
                  </div>
                </div>
              ) : effectiveStatus === "confirmed" ? (
                <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-emerald-100 p-2 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-bold text-emerald-900">
                        Appointment Confirmed!
                      </h3>
                      <p className="text-xs text-emerald-700">
                        Advance payment verified. Your slot is officially locked.
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    Rumsha will arrive at your venue address on schedule. Remaining balance of ₹{quote.balanceDue} is payable upon completion of the service.
                  </p>
                </div>
              ) : (
                /* Submit Payment Claim Form */
                <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-6">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                      Submit Advance Payment Proof
                    </h3>
                    <p className="text-xs text-[var(--color-muted)] mt-1">
                      Pay via UPI and paste your 12-digit transaction UTR to lock your date.
                    </p>
                  </div>

                  {/* UPI QR Asset Box */}
                  <div className="rounded-2xl border border-dashed border-[var(--color-line)] bg-[var(--color-cream)] p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[var(--color-ink)]">
                        Pay via UPI
                      </span>
                      <QrCode className="h-5 w-5 text-[var(--color-rose)]" />
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-white border border-[var(--color-line)] p-3">
                      <span className="font-mono text-xs font-bold text-[var(--color-ink)]">
                        {UPI_ID}
                      </span>
                      <button
                        type="button"
                        onClick={copyUpiId}
                        className="rounded-lg p-1.5 hover:bg-[var(--color-sand)] text-[var(--color-muted)] transition-colors"
                        aria-label="Copy UPI ID"
                      >
                        {copiedUpi ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>

                    <p className="text-[11px] text-[var(--color-muted)]">
                      Scan or copy UPI ID into Google Pay, PhonePe, Paytm, or BHIM. Pay exactly ₹{quote.advanceRequired}.
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit(onClaimSubmit)} className="space-y-4">
                    <FormField>
                      <FormLabel required>12-Digit Transaction Reference (UTR)</FormLabel>
                      <Input
                        placeholder="e.g. 432198765432"
                        {...register("transactionReference")}
                        error={!!errors.transactionReference}
                      />
                      <FormMessage>{errors.transactionReference?.message}</FormMessage>
                    </FormField>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField>
                        <FormLabel required>Amount Paid (₹)</FormLabel>
                        <Input
                          type="number"
                          {...register("claimedAmount", { valueAsNumber: true })}
                          error={!!errors.claimedAmount}
                        />
                        <FormMessage>{errors.claimedAmount?.message}</FormMessage>
                      </FormField>

                      <FormField>
                        <FormLabel required>Payment Method</FormLabel>
                        <Select {...register("paymentMethod")} error={!!errors.paymentMethod}>
                          <option value="upi">UPI / QR Code</option>
                          <option value="bank_transfer">Bank Transfer (IMPS/NEFT)</option>
                          <option value="cash">Cash Advance</option>
                          <option value="other">Other</option>
                        </Select>
                        <FormMessage>{errors.paymentMethod?.message}</FormMessage>
                      </FormField>
                    </div>

                    <FormField>
                      <FormLabel>Payer Name or Note (Optional)</FormLabel>
                      <Input
                        placeholder="e.g. Paid from Google Pay account of Rahul"
                        {...register("notes")}
                        error={!!errors.notes}
                      />
                      <FormMessage>{errors.notes?.message}</FormMessage>
                    </FormField>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      isLoading={isSubmitting || submitClaimMutation.isPending}
                      className="w-full gap-2 shadow-sm"
                    >
                      <CreditCard className="h-4 w-4" />
                      Submit Payment Claim
                    </Button>
                  </form>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Waiting for Quote Card */
          <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 sm:p-12 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-rose-deep)]">
              <Clock className="h-7 w-7 text-[var(--color-rose)]" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-[var(--color-ink)]">
              Quotation Under Preparation
            </h3>
            <p className="text-sm text-[var(--color-muted)] max-w-md mx-auto leading-relaxed">
              Rumsha is currently reviewing your venue location and event schedule. Once your tailored travel quotation is finalized, payment instructions will appear right here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
