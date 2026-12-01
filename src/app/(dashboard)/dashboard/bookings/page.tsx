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
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { useDashboardBookings } from "@/features/dashboard/hooks/useDashboard";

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

  const { data: remoteBookings, isLoading, isError, error } = useDashboardBookings({
    status: selectedFilter !== "all" ? selectedFilter : undefined,
  });

  const allBookings = remoteBookings || [];
  const bookings = allBookings.filter((b) => {
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const refMatch = b.reference.toLowerCase().includes(q);
      const addrMatch = b.eventAddress.toLowerCase().includes(q);
      const svcMatch = b.serviceName.toLowerCase().includes(q);
      if (!refMatch && !addrMatch && !svcMatch) return false;
    }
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
            placeholder="Search reference, service, venue..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 text-xs"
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
      ) : isError ? (
        <div className="p-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>Error loading bookings: {error?.message || "Please check your authentication."}</span>
        </div>
      ) : bookings.length === 0 ? (
        <EmptyState
          title="No Bookings Found"
          description={
            selectedFilter !== "all"
              ? `No bookings currently match the "${selectedFilter.replace("_", " ")}" filter.`
              : "No confirmed or in-progress bookings found in the schedule."
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              {/* Left Column: Identifiers & Times */}
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm font-bold text-[var(--color-ink)]">
                    {booking.reference}
                  </span>
                  <StatusBadge status={booking.status} />
                  <span className="text-xs font-semibold text-[var(--color-ink)]">
                    {booking.serviceName}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[var(--color-muted)]">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                    <span>
                      {new Date(booking.eventStart).toLocaleDateString("en-IN", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                    <span>Party: {booking.peopleCount} person(s)</span>
                  </div>

                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                    <span className="truncate">{booking.eventAddress}</span>
                  </div>
                </div>
              </div>

              {/* Middle Column: Payment / Quotation Snapshot */}
              <div className="lg:border-l lg:border-[var(--color-line)] lg:pl-6 space-y-1 text-xs">
                {booking.paymentSummary?.status === "submitted" ? (
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800">
                    <CreditCard className="h-4 w-4 shrink-0 text-amber-600" />
                    <div>
                      <span className="font-bold block">Action Required</span>
                      <span className="text-[11px]">
                        Claimed ₹{booking.paymentSummary.claimedAmount} ({(booking.paymentSummary.method || "manual").toUpperCase()})
                      </span>
                    </div>
                  </div>
                ) : booking.status === "confirmed" ? (
                  <div>
                    <span className="text-[10px] text-[var(--color-muted)] block uppercase">Advance Verified</span>
                    <span className="font-bold text-emerald-700">
                      ₹{booking.currentQuotation?.advanceRequired || "Confirmed"}
                    </span>
                  </div>
                ) : (
                  <div>
                    <span className="text-[10px] text-[var(--color-muted)] block uppercase">Quoted Total</span>
                    <span className="font-semibold text-[var(--color-ink)]">
                      {booking.currentQuotation ? `₹${booking.currentQuotation.quotedTotal}` : "Pending Quote"}
                    </span>
                  </div>
                )}
              </div>

              {/* Right Column: CTA */}
              <div className="shrink-0 flex items-center justify-end">
                <Link href={`/dashboard/bookings/${booking.id}`}>
                  <Button variant="outline" size="sm" className="gap-2">
                    <span>Open Dossier</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
