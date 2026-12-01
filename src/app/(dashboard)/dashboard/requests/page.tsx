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
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormLabel } from "@/components/forms/form-field";
import { StatusBadge } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { Dialog } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useDashboardRequests,
  useCreateQuotation,
} from "@/features/dashboard/hooks/useDashboard";
import { BookingStatusView } from "@/types/api";

export default function RequestsQueuePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRequest, setSelectedRequest] = useState<BookingStatusView | null>(null);

  // Quotation Builder Form State
  const [servicePrice, setServicePrice] = useState<number>(15000);
  const [travelFee, setTravelFee] = useState<number>(2500);
  const [advanceRequired, setAdvanceRequired] = useState<number>(5000);
  const [paymentDeadline, setPaymentDeadline] = useState<string>("2026-12-10T18:00");
  const [quoteSuccessMsg, setQuoteSuccessMsg] = useState<string | null>(null);
  const [quoteErrorMsg, setQuoteErrorMsg] = useState<string | null>(null);

  const { data: remoteRequests, isLoading, isError, error } = useDashboardRequests({ search: searchTerm });
  const requests = remoteRequests || [];

  const createQuoteMutation = useCreateQuotation(selectedRequest?.id || "");

  const openQuoteBuilder = (req: BookingStatusView) => {
    setSelectedRequest(req);
    setQuoteErrorMsg(null);
    setQuoteSuccessMsg(null);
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
  };

  const handleSendQuotation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRequest) return;

    try {
      setQuoteErrorMsg(null);
      await createQuoteMutation.mutateAsync({
        servicePrice,
        travelFee,
        advanceRequired,
        paymentDeadline: new Date(paymentDeadline).toISOString(),
        cancellationPolicy: "Advance deposit is non-refundable if canceled within 48 hours of event.",
      });
      setQuoteSuccessMsg("Quotation successfully issued to customer!");
      setTimeout(() => {
        setSelectedRequest(null);
      }, 1500);
    } catch (err) {
      setQuoteErrorMsg(err instanceof Error ? err.message : "Failed to issue quotation.");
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
          Review incoming client inquiries, customize pricing and travel logistics, and issue binding advance quotations.
        </p>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-muted)]" />
          <Input
            type="text"
            placeholder="Search by client reference, address or venue..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 text-xs"
          />
        </div>
      </div>

      {/* Requests List */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28 rounded-2xl w-full" />
          ))}
        </div>
      ) : isError ? (
        <div className="p-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>Error loading requests: {error?.message || "Please check your authentication."}</span>
        </div>
      ) : requests.length === 0 ? (
        <EmptyState
          title="No Requests in Queue"
          description="When clients submit booking requests through your booking drawer or website, they will appear here immediately for quotation review."
        />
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

      {/* Custom Quotation Builder Modal */}
      <Dialog
        isOpen={Boolean(selectedRequest)}
        onClose={() => setSelectedRequest(null)}
        title={`Custom Quotation · ${selectedRequest?.reference}`}
      >
        {selectedRequest && (
          <form onSubmit={handleSendQuotation} className="space-y-6">
            <div className="p-4 rounded-xl bg-[var(--color-sand)]/30 border border-[var(--color-line)] space-y-1">
              <span className="text-[10px] uppercase font-bold text-[var(--color-rose-deep)] tracking-wider">
                Inquiry Context
              </span>
              <p className="text-xs font-semibold text-[var(--color-ink)]">
                {selectedRequest.serviceName} for {selectedRequest.peopleCount} person(s)
              </p>
              <p className="text-[11px] text-[var(--color-muted)] truncate">
                {selectedRequest.eventAddress}
              </p>
            </div>

            {quoteSuccessMsg && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{quoteSuccessMsg}</span>
              </div>
            )}

            {quoteErrorMsg && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                <span>{quoteErrorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField>
                <FormLabel>Artistry Service Fee (₹) *</FormLabel>
                <Input
                  type="number"
                  value={servicePrice}
                  onChange={(e) => setServicePrice(Number(e.target.value))}
                  min={0}
                  required
                />
              </FormField>

              <FormField>
                <FormLabel>Travel & Logistics Surcharge (₹) *</FormLabel>
                <Input
                  type="number"
                  value={travelFee}
                  onChange={(e) => setTravelFee(Number(e.target.value))}
                  min={0}
                  required
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField>
                <FormLabel>Advance Required to Lock Slot (₹) *</FormLabel>
                <Input
                  type="number"
                  value={advanceRequired}
                  onChange={(e) => setAdvanceRequired(Number(e.target.value))}
                  min={0}
                  max={totalQuoted}
                  required
                />
              </FormField>

              <FormField>
                <FormLabel>Payment Deadline *</FormLabel>
                <Input
                  type="datetime-local"
                  value={paymentDeadline}
                  onChange={(e) => setPaymentDeadline(e.target.value)}
                  required
                />
              </FormField>
            </div>

            {/* Calculations Breakdown */}
            <div className="p-4 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-line)] space-y-2 text-xs">
              <div className="flex justify-between text-[var(--color-muted)]">
                <span>Total Quotation Sum:</span>
                <span className="font-semibold text-[var(--color-ink)]">₹{totalQuoted.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[var(--color-muted)]">
                <span>Advance to Confirm:</span>
                <span className="font-semibold text-[var(--color-rose-deep)]">₹{advanceRequired.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--color-line)] pt-2 font-bold text-[var(--color-ink)]">
                <span>Remaining Balance Due on Event Day:</span>
                <span>₹{balanceDue.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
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
                disabled={createQuoteMutation.isPending}
                className="gap-2"
              >
                <Send className="h-4 w-4" />
                {createQuoteMutation.isPending ? "Issuing Quote..." : "Issue & Send Quote"}
              </Button>
            </div>
          </form>
        )}
      </Dialog>
    </div>
  );
}
