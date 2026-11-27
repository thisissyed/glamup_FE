"use client";

import React from "react";
import Link from "next/link";
import {
  Inbox,
  Clock,
  CalendarCheck,
  TrendingUp,
  ArrowRight,
  MapPin,
  Calendar,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardOverview } from "@/features/dashboard/hooks/useDashboard";
import { DashboardOverviewData } from "@/features/dashboard/services/dashboard.service";

const DEMO_OVERVIEW: DashboardOverviewData = {
  metrics: {
    pendingRequests: 4,
    quotesAwaitingPayment: 3,
    upcomingConfirmed: 6,
    totalVerifiedRevenue: "₹72,500",
  },
  recentRequests: [
    {
      id: "req-1",
      reference: "GLAM-9401",
      status: "requested",
      serviceName: "Bridal Signature Artistry",
      eventStart: "2026-12-18T07:00:00Z",
      eventAddress: "The Leela Palace, Chanakyapuri, Suite 305",
      peopleCount: 1,
      currentQuotation: null,
      paymentSummary: null,
    },
    {
      id: "req-2",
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
      id: "req-3",
      reference: "GLAM-7731",
      status: "payment_verification",
      serviceName: "Bridal Signature Artistry",
      eventStart: "2026-12-24T06:30:00Z",
      eventAddress: "ITC Maurya, Diplomatic Enclave, New Delhi",
      peopleCount: 1,
      currentQuotation: {
        id: "q-1",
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
  ],
  upcomingBookings: [
    {
      id: "b-1",
      reference: "GLAM-6192",
      status: "confirmed",
      serviceName: "Bridal Signature Artistry",
      eventStart: "2026-12-05T08:00:00Z",
      eventAddress: "Hyatt Regency, Bhikaji Cama Place",
      peopleCount: 1,
      currentQuotation: {
        id: "q-c",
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
  ],
};

export default function DashboardOverviewPage() {
  const { data: remoteOverview, isLoading } = useDashboardOverview();
  const overview = remoteOverview || DEMO_OVERVIEW;

  if (isLoading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  const { metrics, recentRequests, upcomingBookings } = overview;

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
            Artist Operations
          </span>
          <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
            Workspace Overview
          </h1>
        </div>

        <Link href="/dashboard/requests">
          <Button variant="primary" size="md" className="gap-2 shadow-sm">
            <Inbox className="h-4 w-4" />
            Review Inquiries ({metrics.pendingRequests})
          </Button>
        </Link>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Pending Requests */}
        <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Pending Requests
            </span>
            <div className="rounded-full bg-amber-50 p-2 text-amber-600">
              <Inbox className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-3xl font-bold text-[var(--color-ink)]">
              {metrics.pendingRequests}
            </span>
            <span className="text-xs text-[var(--color-muted)]">Awaiting quote</span>
          </div>
        </div>

        {/* Quotes Awaiting Payment */}
        <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Awaiting Advance
            </span>
            <div className="rounded-full bg-rose-50 p-2 text-[var(--color-rose-deep)]">
              <Clock className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-3xl font-bold text-[var(--color-ink)]">
              {metrics.quotesAwaitingPayment}
            </span>
            <span className="text-xs text-[var(--color-muted)]">Quotes active</span>
          </div>
        </div>

        {/* Upcoming Confirmed */}
        <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Confirmed Dates
            </span>
            <div className="rounded-full bg-emerald-50 p-2 text-emerald-600">
              <CalendarCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-3xl font-bold text-[var(--color-ink)]">
              {metrics.upcomingConfirmed}
            </span>
            <span className="text-xs text-emerald-700">Slots locked</span>
          </div>
        </div>

        {/* Total Verified Revenue */}
        <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              Verified Advances
            </span>
            <div className="rounded-full bg-blue-50 p-2 text-blue-600">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-3xl font-bold text-[var(--color-ink)]">
              {metrics.totalVerifiedRevenue}
            </span>
            <span className="text-xs text-[var(--color-muted)]">Settled</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Incoming Requests & Upcoming Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inquiries Section */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                Incoming Inquiries
              </h2>
              <p className="text-xs text-[var(--color-muted)]">
                Review venue distance and generate custom quotes
              </p>
            </div>
            <Link
              href="/dashboard/requests"
              className="text-xs font-semibold text-[var(--color-rose-deep)] hover:underline flex items-center gap-1"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="space-y-4">
            {recentRequests.map((req) => (
              <div
                key={req.id}
                className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-cream)]/50 p-5 space-y-3 hover:border-[var(--color-rose)]/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--color-ink)]">
                      {req.reference}
                    </span>
                    <StatusBadge status={req.status} />
                  </div>
                  <span className="text-xs font-semibold text-[var(--color-ink)]">
                    {req.serviceName}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-[var(--color-muted)]">
                  <div className="flex items-center gap-1.5 truncate">
                    <Calendar className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                    <span>{new Date(req.eventStart).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}</span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate">
                    <Users className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                    <span>{req.peopleCount} person(s)</span>
                  </div>
                </div>

                <div className="flex items-start gap-1.5 text-xs text-[var(--color-ink)]/80 line-clamp-1 border-t border-[var(--color-line)] pt-2">
                  <MapPin className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0 mt-0.5" />
                  <span className="truncate">{req.eventAddress}</span>
                </div>

                <div className="pt-1 flex justify-end">
                  <Link href={`/dashboard/requests?review=${req.id}`}>
                    <Button size="sm" variant="outline" className="text-xs">
                      {req.status === "payment_verification" ? "Verify Payment" : "Build Quote"}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Confirmed Events */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                Confirmed Calendar Schedule
              </h2>
              <p className="text-xs text-[var(--color-muted)]">
                Upcoming on-location client bookings
              </p>
            </div>
            <Link
              href="/dashboard/bookings"
              className="text-xs font-semibold text-[var(--color-rose-deep)] hover:underline flex items-center gap-1"
            >
              View calendar <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-emerald-200/80 bg-emerald-50/30 p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--color-ink)]">
                      {booking.reference}
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                      Confirmed
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[var(--color-ink)]">
                    {booking.serviceName}
                  </span>
                </div>

                <div className="text-xs text-[var(--color-muted)] space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="font-medium text-[var(--color-ink)]">
                      {new Date(booking.eventStart).toLocaleDateString("en-IN", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}{" "}
                      at {new Date(booking.eventStart).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{booking.eventAddress}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-emerald-200/60 pt-2 text-xs">
                  <span className="text-[var(--color-muted)]">
                    Advance Paid: ₹{booking.paymentSummary?.verifiedAmount || "5,000"}
                  </span>
                  <Link href={`/dashboard/bookings/${booking.id}`}>
                    <Button size="sm" variant="outline" className="text-xs bg-white">
                      View Dossier
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
