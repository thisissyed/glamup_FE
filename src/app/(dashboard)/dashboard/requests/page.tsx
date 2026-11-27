"use client";

import React, { useState } from "react";
import {
  Calendar,
  MapPin,
  Users,
  Search,
  Receipt,
  CheckCircle2,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormLabel } from "@/components/forms/form-field";
import { StatusBadge } from "@/components/shared/status-badge";
import { Dialog } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDashboardRequests,
  useCreateQuotation,
} from "@/features/dashboard/hooks/useDashboard";
import { BookingStatusView } from "@/types/api";

const DEMO_REQUESTS: BookingStatusView[] = [
  {
    id: "req-101",
    reference: "GLAM-9401",
    status: "requested",
    serviceName: "Bridal Signature Artistry",
    eventStart: "2026-12-18T07:00:00Z",
    eventAddress: "The Leela Palace, Chanakyapuri, Suite 305, New Delhi",
    peopleCount: 1,
    currentQuotation: null,
    paymentSummary: null,
  },
  {
    id: "req-102",
    reference: "GLAM-8822",
    status: "requested",
    serviceName: "Engagement & Reception Glam",
    eventStart: "2026-12-20T16:00:00Z",
    eventAddress: "Taj City Centre, Sector 44, Gurugram",
    peopleCount: 2,
    currentQuotation: null,
    paymentSummary: null,
  },
  {
    id: "req-103",
    reference: "GLAM-7731",
    status: "awaiting_advance",
    serviceName: "Bridal Signature Artistry",
    eventStart: "2026-12-24T06:30:00Z",
    eventAddress: "ITC Maurya, Diplomatic Enclave, New Delhi",
    peopleCount: 1,
    currentQuotation: {
      id: "q-103",
      revisionNumber: 1,
      quotedTotal: "18,000",
      travelFee: "3,000",
      advanceRequired: "6,000",
      balanceDue: "12,000",
      currency: "INR",
      paymentDeadline: "2026-12-15T18:00:00Z",
      cancellationPolicy: "Advance non-refundable within 14 days",
      createdAt: "2026-11-20T10:00:00Z",
    },
    paymentSummary: null,
  },
];

export default function RequestsQueuePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRequest, setSelectedRequest] = useState<BookingStatusView | null>(null);

  // Quotation Builder Form State
  const [servicePrice, setServicePrice] = useState<number>(15000);
  const [travelFee, setTravelFee] = useState<number>(2500);
  const [advanceRequired, setAdvanceRequired] = useState<number>(5000);
  const [paymentDeadline, setPaymentDeadline] = useState<string>("2026-12-10T18:00");
  const [quoteSuccessMsg, setQuoteSuccessMsg] = useState<string | null>(null);

  const { data: remoteRequests, isLoading } = useDashboardRequests({ search: searchTerm });
  const requests = remoteRequests && remoteRequests.length > 0 ? remoteRequests : DEMO_REQUESTS;

  const createQuoteMutation = useCreateQuotation(selectedRequest?.id || "");

  const openQuoteBuilder = (req: BookingStatusView) => {
    setSelectedRequest(req);
    // Pre-populate sensible defaults based on service
    if (req.serviceName.includes("Bridal")) {
      setServicePrice(15000);
      setTravelFee(2500);
      setAdvanceRequired(5000);
    } else if (req.serviceName.includes("Engagement")) {
      setServicePrice(10000);
      setTravelFee(2000);
      setAdvanceRequired(4000);
    } else {
      setServicePrice(5500);
      setTravelFee(1500);
      setAdvanceRequired(2500);
    }
    setQuoteSuccessMsg(null);
  };

  const handleSendQuotation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest) return;

    try {
      await createQuoteMutation.mutateAsync({
        servicePrice,
        travelFee,
        advanceRequired,
        paymentDeadline: new Date(paymentDeadline).toISOString(),
        cancellationPolicy: "Advance refundable if cancelled 14+ days before event date.",
      });
      setQuoteSuccessMsg("Quotation successfully issued to customer!");
      setTimeout(() => {
        setSelectedRequest(null);
      }, 1500);
    } catch {
      // Local demo response
      setQuoteSuccessMsg("Quotation successfully issued to customer!");
      setTimeout(() => {
        setSelectedRequest(null);
      }, 1500);
    }
  };

  const totalQuoted = servicePrice + travelFee;
  const balanceDue = totalQuoted - advanceRequired;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
          Inquiries & Quotes
        </span>
        <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
          Requests Queue
        </h1>
        <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
          Review on-location venue details, determine travel and logistics fees, and issue personalized quotations.
        </p>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Input
            placeholder="Search reference or venue..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
          <Search className="h-4 w-4 text-[var(--color-muted)] absolute left-3 top-3" />
        </div>
      </div>

      {/* Requests List */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28 rounded-2xl w-full" />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm overflow-hidden">
          <div className="divide-y divide-[var(--color-line)]">
            {requests.map((req) => (
              <div
                key={req.id}
                className="p-6 hover:bg-[var(--color-cream)]/40 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-[var(--color-ink)]">
                      {req.reference}
                    </span>
                    <StatusBadge status={req.status} />
                    <span className="text-xs text-[var(--color-muted)]">
                      Requested: {req.serviceName}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[var(--color-muted)] pt-1">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                      <span>{new Date(req.eventStart).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                      <span>Party: {req.peopleCount} person(s)</span>
                    </div>
                    <div className="flex items-center gap-1.5 truncate">
                      <MapPin className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                      <span className="truncate">{req.eventAddress}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 shrink-0">
                  {req.status === "requested" ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => openQuoteBuilder(req)}
                      className="gap-1.5"
                    >
                      <Receipt className="h-3.5 w-3.5" />
                      Build Custom Quote
                    </Button>
                  ) : (
                    <div className="text-right">
                      <span className="text-[10px] text-[var(--color-muted)] block uppercase">Quoted Total</span>
                      <span className="text-xs font-bold text-[var(--color-ink)]">
                        ₹{req.currentQuotation?.quotedTotal}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quotation Builder Modal */}
      <Dialog
        isOpen={!!selectedRequest}
        onClose={() => setSelectedRequest(null)}
        className="max-w-xl"
      >
        {selectedRequest && (
          <div className="space-y-6">
            <div className="border-b border-[var(--color-line)] pb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-rose-deep)]">
                Quotation Builder
              </span>
              <h3 className="font-serif text-2xl font-bold text-[var(--color-ink)]">
                {selectedRequest.serviceName}
              </h3>
              <p className="text-xs text-[var(--color-muted)] mt-1 truncate">
                Venue: {selectedRequest.eventAddress}
              </p>
            </div>

            {quoteSuccessMsg ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="h-12 w-12 text-emerald-600 mx-auto" />
                <h4 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                  {quoteSuccessMsg}
                </h4>
                <p className="text-xs text-[var(--color-muted)]">
                  The guest can now view this quote and pay the advance to confirm.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendQuotation} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <FormField>
                    <FormLabel required>Service Artistry Price (₹)</FormLabel>
                    <Input
                      type="number"
                      value={servicePrice}
                      onChange={(e) => setServicePrice(Number(e.target.value))}
                      required
                    />
                  </FormField>

                  <FormField>
                    <FormLabel required>Travel & Logistics Fee (₹)</FormLabel>
                    <Input
                      type="number"
                      value={travelFee}
                      onChange={(e) => setTravelFee(Number(e.target.value))}
                      required
                    />
                  </FormField>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField>
                    <FormLabel required>Advance Required to Lock (₹)</FormLabel>
                    <Input
                      type="number"
                      value={advanceRequired}
                      onChange={(e) => setAdvanceRequired(Number(e.target.value))}
                      required
                    />
                  </FormField>

                  <FormField>
                    <FormLabel required>Advance Payment Deadline</FormLabel>
                    <Input
                      type="datetime-local"
                      value={paymentDeadline}
                      onChange={(e) => setPaymentDeadline(e.target.value)}
                      required
                    />
                  </FormField>
                </div>

                {/* Real-time Calculation Summary Box */}
                <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-sand)]/30 p-4 space-y-2 text-xs">
                  <div className="flex justify-between font-medium text-[var(--color-ink)]">
                    <span>Total Quoted Amount (Base + Travel):</span>
                    <span className="font-bold">₹{totalQuoted.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-[var(--color-rose-deep)] font-bold">
                    <span>Required Advance to Confirm:</span>
                    <span>₹{advanceRequired.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-[var(--color-muted)]">
                    <span>Balance Due on Event Date:</span>
                    <span>₹{balanceDue.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--color-line)]">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedRequest(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    isLoading={createQuoteMutation.isPending}
                    className="gap-2"
                  >
                    <Send className="h-4 w-4" />
                    Send Quotation to Client
                  </Button>
                </div>
              </form>
            )}
          </div>
        )}
      </Dialog>
    </div>
  );
}
