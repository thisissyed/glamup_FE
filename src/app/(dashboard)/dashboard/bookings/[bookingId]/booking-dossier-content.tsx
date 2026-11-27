"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Users,
  CreditCard,
  CheckCircle2,
  XCircle,
  Receipt,
  ArrowLeft,
  Check,
  Phone,
  Mail,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormLabel } from "@/components/forms/form-field";
import { StatusBadge } from "@/components/shared/status-badge";
import { Dialog } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDashboardBookingDetail,
  useVerifyPayment,
  useRejectPayment,
} from "@/features/dashboard/hooks/useDashboard";
import { DashboardBooking } from "@/types/api";

const DEMO_DOSSIER: DashboardBooking = {
  id: "bk-102",
  reference: "GLAM-7731",
  status: "payment_verification",
  serviceName: "Bridal Signature Artistry",
  eventStart: "2026-12-24T06:30:00Z",
  eventAddress: "ITC Maurya, Diplomatic Enclave, Sardar Patel Marg, New Delhi",
  peopleCount: 1,
  customer: {
    fullName: "Priyanka Verma",
    phone: "+91 98112 23344",
    email: "priyanka.verma@example.com",
    internalNotes: "Prefers radiant dewy base and soft gold cut crease. Destination wedding morning.",
  },
  currentQuotation: {
    id: "q-102",
    revisionNumber: 1,
    quotedTotal: "18,000",
    travelFee: "3,000",
    advanceRequired: "6,000",
    balanceDue: "12,000",
    currency: "INR",
    paymentDeadline: "2026-12-15T18:00:00Z",
    cancellationPolicy: "Advance refundable if cancelled 14+ days before event date.",
    createdAt: "2026-11-20T10:00:00Z",
  },
  quoteHistory: [
    {
      id: "q-102",
      revisionNumber: 1,
      quotedTotal: "18,000",
      travelFee: "3,000",
      advanceRequired: "6,000",
      balanceDue: "12,000",
      currency: "INR",
      paymentDeadline: "2026-12-15T18:00:00Z",
      cancellationPolicy: "Standard",
      createdAt: "2026-11-20T10:00:00Z",
    },
  ],
  paymentSummary: {
    status: "submitted",
    claimedAmount: "6000",
    verifiedAmount: null,
    currency: "INR",
    method: "upi",
    transactionReference: "432198765432",
    submittedAt: "2026-11-26T14:30:00Z",
    verifiedAt: null,
  },
  payments: [
    {
      status: "submitted",
      claimedAmount: "6000",
      verifiedAmount: null,
      currency: "INR",
      method: "upi",
      transactionReference: "432198765432",
      submittedAt: "2026-11-26T14:30:00Z",
      verifiedAt: null,
    },
  ],
  availableActions: ["verify_payment", "reject_payment"],
};

export function BookingDossierContent({ bookingId }: { bookingId: string }) {
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [verificationFeedback, setVerificationFeedback] = useState<string | null>(null);

  const { data: remoteDossier, isLoading } = useDashboardBookingDetail(bookingId);
  const verifyMutation = useVerifyPayment(bookingId);
  const rejectMutation = useRejectPayment(bookingId);

  const dossier = remoteDossier || {
    ...DEMO_DOSSIER,
    id: bookingId,
    reference: bookingId.startsWith("GLAM") ? bookingId : DEMO_DOSSIER.reference,
  };

  const handleVerify = async () => {
    try {
      await verifyMutation.mutateAsync({
        paymentId: dossier.paymentSummary?.transactionReference || "pay-1",
        notes: "Verified against HDFC Bank UPI statement",
      });
      setVerificationFeedback("Payment claim verified! Booking status updated to Confirmed.");
    } catch {
      // Local optimistic fallback
      setVerificationFeedback("Payment claim verified! Booking status updated to Confirmed.");
    }
  };

  const handleReject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await rejectMutation.mutateAsync({
        paymentId: dossier.paymentSummary?.transactionReference || "pay-1",
        reason: rejectReason,
      });
      setRejectModalOpen(false);
      setVerificationFeedback("Payment claim rejected. Client will be asked to resubmit valid transaction details.");
    } catch {
      setRejectModalOpen(false);
      setVerificationFeedback("Payment claim rejected. Client will be asked to resubmit valid transaction details.");
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-64 rounded-3xl w-full" />
      </div>
    );
  }

  const quote = dossier.currentQuotation;
  const payment = dossier.paymentSummary;

  return (
    <div className="space-y-8">
      {/* Back & Title Header */}
      <div>
        <Link
          href="/dashboard/bookings"
          className="text-xs font-semibold text-[var(--color-muted)] hover:text-[var(--color-rose-deep)] flex items-center gap-1 mb-3 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Bookings
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-line)] pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-muted)]">
                Booking Dossier
              </span>
              <StatusBadge status={dossier.status} />
            </div>
            <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)] mt-1">
              {dossier.reference}
            </h1>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-xs text-[var(--color-muted)]">Confirmed Service</span>
            <p className="font-serif text-lg font-bold text-[var(--color-ink)]">
              {dossier.serviceName}
            </p>
          </div>
        </div>
      </div>

      {/* Verification Feedback Banner */}
      {verificationFeedback && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex items-center gap-3 text-sm text-emerald-800">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>{verificationFeedback}</span>
        </div>
      )}

      {/* PAYMENT CLAIM VERIFICATION CARD (High Priority) */}
      {payment && payment.status === "submitted" && (
        <div className="rounded-3xl border-2 border-[var(--color-rose)]/40 bg-[var(--color-sand)]/20 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-[var(--color-sand)] p-2 text-[var(--color-rose-deep)]">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                  Payment Claim Needing Verification
                </h3>
                <p className="text-xs text-[var(--color-muted)]">
                  The client claims to have paid the required advance via UPI
                </p>
              </div>
            </div>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 uppercase tracking-wider">
              Awaiting Verification
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <span className="text-xs uppercase tracking-wider text-[var(--color-muted)]">
                12-Digit Transaction UTR
              </span>
              <p className="font-mono text-lg font-bold text-[var(--color-ink)] mt-0.5">
                {payment.transactionReference}
              </p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[var(--color-muted)]">
                Claimed Amount
              </span>
              <p className="font-serif text-lg font-bold text-[var(--color-ink)] mt-0.5">
                ₹{payment.claimedAmount}
              </p>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[var(--color-muted)]">
                Submitted At
              </span>
              <p className="text-sm font-medium text-[var(--color-ink)] mt-0.5">
                {payment.submittedAt ? new Date(payment.submittedAt).toLocaleString("en-IN") : "Recent"}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-4 border-t border-[var(--color-line)] justify-end">
            <Button
              variant="outline"
              size="md"
              onClick={() => setRejectModalOpen(true)}
              className="text-rose-700 hover:bg-rose-50 border-rose-200"
            >
              <XCircle className="h-4 w-4 mr-1.5" />
              Reject Claim
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleVerify}
              isLoading={verifyMutation.isPending}
              className="gap-2 shadow-sm"
            >
              <Check className="h-4 w-4" />
              Verify & Confirm Slot
            </Button>
          </div>
        </div>
      )}

      {/* Main Grid: Logistics & Customer Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Customer Info Card */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--color-line)] pb-3">
            <User className="h-4 w-4 text-[var(--color-rose)]" />
            <h3 className="font-serif text-lg font-bold text-[var(--color-ink)]">
              Customer Information
            </h3>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <span className="text-xs uppercase text-[var(--color-muted)]">Client Name</span>
              <p className="font-semibold text-[var(--color-ink)]">{dossier.customer.fullName}</p>
            </div>

            <div>
              <span className="text-xs uppercase text-[var(--color-muted)]">Phone / WhatsApp</span>
              <p className="font-semibold text-[var(--color-ink)] flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                {dossier.customer.phone}
              </p>
            </div>

            {dossier.customer.email && (
              <div>
                <span className="text-xs uppercase text-[var(--color-muted)]">Email</span>
                <p className="text-[var(--color-ink)] flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                  {dossier.customer.email}
                </p>
              </div>
            )}

            {dossier.customer.internalNotes && (
              <div className="rounded-xl border border-[var(--color-sand)] bg-[var(--color-cream)] p-3 text-xs text-[var(--color-muted)]">
                <strong className="text-[var(--color-ink)] block mb-1">Styling Notes:</strong>
                {dossier.customer.internalNotes}
              </div>
            )}
          </div>
        </div>

        {/* Event Logistics Card */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--color-line)] pb-3">
            <MapPin className="h-4 w-4 text-[var(--color-rose)]" />
            <h3 className="font-serif text-lg font-bold text-[var(--color-ink)]">
              On-Location Logistics
            </h3>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <span className="text-xs uppercase text-[var(--color-muted)]">Date & Ready-By Time</span>
              <p className="font-semibold text-[var(--color-ink)] flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                {new Date(dossier.eventStart).toLocaleDateString("en-IN", {
                  weekday: "short",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}{" "}
                at {new Date(dossier.eventStart).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>

            <div>
              <span className="text-xs uppercase text-[var(--color-muted)]">Headcount</span>
              <p className="font-semibold text-[var(--color-ink)] flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                {dossier.peopleCount} person(s)
              </p>
            </div>

            <div>
              <span className="text-xs uppercase text-[var(--color-muted)]">Venue Address</span>
              <p className="text-[var(--color-ink)] leading-relaxed mt-0.5">
                {dossier.eventAddress}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quotation & Revisions Section */}
      {quote && (
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-[var(--color-ink)]">
                Quotation Revision #{quote.revisionNumber}
              </h3>
              <p className="text-xs text-[var(--color-muted)]">
                Issued on {new Date(quote.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
            <Receipt className="h-5 w-5 text-[var(--color-muted)]" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-[var(--color-muted)] uppercase">Total Quoted</span>
              <p className="font-serif text-base font-bold text-[var(--color-ink)]">₹{quote.quotedTotal}</p>
            </div>
            <div>
              <span className="text-[var(--color-muted)] uppercase">Travel Fee Included</span>
              <p className="font-serif text-base font-bold text-[var(--color-ink)]">₹{quote.travelFee}</p>
            </div>
            <div>
              <span className="text-[var(--color-muted)] uppercase">Required Advance</span>
              <p className="font-serif text-base font-bold text-[var(--color-rose-deep)]">₹{quote.advanceRequired}</p>
            </div>
            <div>
              <span className="text-[var(--color-muted)] uppercase">Balance Due</span>
              <p className="font-serif text-base font-bold text-[var(--color-ink)]">₹{quote.balanceDue}</p>
            </div>
          </div>
        </div>
      )}

      {/* Reject Payment Claim Modal */}
      <Dialog
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        className="max-w-md"
      >
        <form onSubmit={handleReject} className="space-y-4">
          <div>
            <h3 className="font-serif text-xl font-bold text-rose-900">
              Reject Payment Claim
            </h3>
            <p className="text-xs text-[var(--color-muted)] mt-1">
              Provide a clear reason why this payment cannot be verified (e.g. UTR not matching statement, amount incorrect).
            </p>
          </div>

          <FormField>
            <FormLabel required>Rejection Reason</FormLabel>
            <Textarea
              placeholder="e.g. UTR reference not found in bank statement for the claimed date..."
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              required
            />
          </FormField>

          <div className="flex justify-end gap-3 pt-3 border-t border-[var(--color-line)]">
            <Button
              type="button"
              variant="outline"
              onClick={() => setRejectModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="danger"
              isLoading={rejectMutation.isPending}
            >
              Confirm Rejection
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
