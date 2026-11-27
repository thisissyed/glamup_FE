"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  CreditCard,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardBookings } from "@/features/dashboard/hooks/useDashboard";
import { BookingStatusView } from "@/types/api";

const DEMO_BOOKINGS: BookingStatusView[] = [
  {
    id: "bk-101",
    reference: "GLAM-6192",
    status: "confirmed",
    serviceName: "Bridal Signature Artistry",
    eventStart: "2026-12-05T08:00:00Z",
    eventAddress: "Hyatt Regency, Bhikaji Cama Place, Ring Road",
    peopleCount: 1,
    currentQuotation: {
      id: "q-101",
      revisionNumber: 1,
      quotedTotal: "16,500",
      travelFee: "1,500",
      advanceRequired: "5,000",
      balanceDue: "11,500",
      currency: "INR",
      paymentDeadline: "2026-11-28T18:00:00Z",
      cancellationPolicy: "Standard",
      createdAt: "2026-11-15T10:00:00Z",
    },
    paymentSummary: {
      status: "verified",
      claimedAmount: "5000",
      verifiedAmount: "5000",
      currency: "INR",
      method: "upi",
      transactionReference: "331902881123",
      submittedAt: "2026-11-16T12:00:00Z",
      verifiedAt: "2026-11-16T15:00:00Z",
    },
  },
  {
    id: "bk-102",
    reference: "GLAM-7731",
    status: "payment_verification",
    serviceName: "Bridal Signature Artistry",
    eventStart: "2026-12-24T06:30:00Z",
    eventAddress: "ITC Maurya, Diplomatic Enclave, New Delhi",
    peopleCount: 1,
    currentQuotation: {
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
  },
  {
    id: "bk-103",
    reference: "GLAM-5520",
    status: "awaiting_advance",
    serviceName: "Engagement & Reception Glam",
    eventStart: "2026-12-30T17:00:00Z",
    eventAddress: "Radisson Blu, Dwarka, Sector 13",
    peopleCount: 2,
    currentQuotation: {
      id: "q-103",
      revisionNumber: 1,
      quotedTotal: "12,500",
      travelFee: "2,500",
      advanceRequired: "4,000",
      balanceDue: "8,500",
      currency: "INR",
      paymentDeadline: "2026-12-15T18:00:00Z",
      cancellationPolicy: "Standard",
      createdAt: "2026-11-22T10:00:00Z",
    },
    paymentSummary: null,
  },
];

const STATUS_FILTERS: { label: string; value: string }[] = [
  { label: "All Bookings", value: "all" },
  { label: "Needs Verification", value: "payment_verification" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Awaiting Advance", value: "awaiting_advance" },
  { label: "Completed", value: "completed" },
];

export default function BookingsManagementPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const { data: remoteBookings, isLoading } = useDashboardBookings({
    status: selectedFilter !== "all" ? selectedFilter : undefined,
  });

  const bookings = remoteBookings && remoteRequestsHaveItems(remoteBookings)
    ? remoteBookings
    : DEMO_BOOKINGS.filter((b) => {
        if (selectedFilter !== "all" && b.status !== selectedFilter) return false;
        if (searchTerm && !b.reference.toLowerCase().includes(searchTerm.toLowerCase()) && !b.eventAddress.toLowerCase().includes(searchTerm.toLowerCase())) return false;
        return true;
      });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
          Schedule & Dossiers
        </span>
        <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
          Bookings Management
        </h1>
        <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
          Review client dossiers, verify incoming advance payment claims, and monitor confirmed on-location dates.
        </p>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setSelectedFilter(f.value)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedFilter === f.value
                  ? "bg-[var(--color-rose-deep)] text-white shadow-sm"
                  : "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-line)] hover:bg-[var(--color-sand)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Input
            placeholder="Search reference or venue..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
          <Search className="h-4 w-4 text-[var(--color-muted)] absolute left-3 top-3" />
        </div>
      </div>

      {/* Bookings Table / Cards */}
      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 rounded-2xl w-full" />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm overflow-hidden">
          <div className="divide-y divide-[var(--color-line)]">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="p-6 hover:bg-[var(--color-cream)]/40 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-[var(--color-ink)]">
                      {b.reference}
                    </span>
                    <StatusBadge status={b.status} />
                    <span className="text-xs font-semibold text-[var(--color-ink)]">
                      {b.serviceName}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[var(--color-muted)] pt-1">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                      <span>{new Date(b.eventStart).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                      <span>{b.peopleCount} person(s)</span>
                    </div>
                    <div className="flex items-center gap-1.5 truncate">
                      <MapPin className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                      <span className="truncate">{b.eventAddress}</span>
                    </div>
                  </div>

                  {b.paymentSummary && b.paymentSummary.transactionReference && (
                    <div className="text-xs text-[var(--color-ink)] pt-1 flex items-center gap-2 font-mono">
                      <CreditCard className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                      <span>UTR: {b.paymentSummary.transactionReference}</span>
                      <span className="text-[var(--color-muted)]">(₹{b.paymentSummary.claimedAmount})</span>
                    </div>
                  )}
                </div>

                {/* Dossier Link */}
                <div className="flex items-center gap-3 shrink-0">
                  <Link href={`/dashboard/bookings/${b.id}`}>
                    <Button
                      variant={b.status === "payment_verification" ? "primary" : "outline"}
                      size="sm"
                      className="gap-2"
                    >
                      {b.status === "payment_verification" ? "Verify Payment Claim" : "Open Dossier"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function remoteRequestsHaveItems(list: unknown): boolean {
  return Array.isArray(list) && list.length > 0;
}
