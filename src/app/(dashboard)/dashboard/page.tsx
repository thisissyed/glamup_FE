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
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useDashboardOverview } from "@/features/dashboard/hooks/useDashboard";
import { DashboardOverviewData } from "@/features/dashboard/services/dashboard.service";

const EMPTY_OVERVIEW: DashboardOverviewData = {
  metrics: {
    pendingRequests: 0,
    quotesAwaitingPayment: 0,
    upcomingConfirmed: 0,
    totalVerifiedRevenue: "₹0",
  },
  recentRequests: [],
  upcomingBookings: [],
};

export default function DashboardOverviewPage() {
  const { data: remoteOverview, isLoading, isError, error } = useDashboardOverview();
  const overview = remoteOverview || EMPTY_OVERVIEW;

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

      {isError && (
        <div className="p-5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-3">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>Error loading overview metrics: {error?.message || "Please check your authentication session."}</span>
        </div>
      )}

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
              Verified Revenue
            </span>
            <div className="rounded-full bg-sand-100 p-2 text-[var(--color-rose-deep)]">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-3xl font-bold text-[var(--color-ink)]">
              {metrics.totalVerifiedRevenue}
            </span>
            <span className="text-xs text-[var(--color-muted)]">Bank verified</span>
          </div>
        </div>
      </div>

      {/* Two Column Grid: Recent Inquiries & Confirmed Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inquiries List */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
            <div>
              <h2 className="font-serif text-lg font-bold text-[var(--color-ink)]">
                Recent Inquiries
              </h2>
              <p className="text-xs text-[var(--color-muted)]">
                Awaiting custom quotation and travel review
              </p>
            </div>
            <Link
              href="/dashboard/requests"
              className="text-xs font-semibold text-[var(--color-rose-deep)] hover:underline inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {recentRequests.length === 0 ? (
            <div className="p-8 text-center text-xs text-[var(--color-muted)]">
              No pending inquiries in queue.
            </div>
          ) : (
            <div className="space-y-4">
              {recentRequests.slice(0, 4).map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-2xl bg-[var(--color-sand)]/20 hover:bg-[var(--color-sand)]/40 transition-colors flex items-center justify-between gap-4"
                >
                  <div className="space-y-1 overflow-hidden">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--color-ink)]">
                        {req.reference}
                      </span>
                      <StatusBadge status={req.status} />
                    </div>
                    <p className="text-xs font-semibold text-[var(--color-ink)] truncate">
                      {req.serviceName}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-[var(--color-muted)]">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[var(--color-rose)]" />
                        {new Date(req.eventStart).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}
                      </span>
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="h-3 w-3 text-[var(--color-rose)] shrink-0" />
                        <span className="truncate">{req.eventAddress}</span>
                      </span>
                    </div>
                  </div>

                  <Link href="/dashboard/requests">
                    <Button variant="outline" size="sm" className="shrink-0 text-xs py-1 px-3">
                      Quote
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Confirmed Dates */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
            <div>
              <h2 className="font-serif text-lg font-bold text-[var(--color-ink)]">
                Upcoming Confirmed Dates
              </h2>
              <p className="text-xs text-[var(--color-muted)]">
                Advance verified, on-location appointments
              </p>
            </div>
            <Link
              href="/dashboard/bookings"
              className="text-xs font-semibold text-[var(--color-rose-deep)] hover:underline inline-flex items-center gap-1"
            >
              <span>View Schedule</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {upcomingBookings.length === 0 ? (
            <div className="p-8 text-center text-xs text-[var(--color-muted)]">
              No upcoming confirmed appointments found.
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingBookings.slice(0, 4).map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1 overflow-hidden">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--color-ink)]">
                        {b.reference}
                      </span>
                      <StatusBadge status={b.status} />
                    </div>
                    <p className="text-xs font-semibold text-[var(--color-ink)] truncate">
                      {b.serviceName}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-[var(--color-muted)]">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-emerald-600" />
                        {new Date(b.eventStart).toLocaleDateString("en-IN", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1 truncate">
                        <MapPin className="h-3 w-3 text-emerald-600 shrink-0" />
                        <span className="truncate">{b.eventAddress}</span>
                      </span>
                    </div>
                  </div>

                  <Link href={`/dashboard/bookings/${b.id}`}>
                    <Button variant="outline" size="sm" className="shrink-0 text-xs py-1 px-3">
                      Dossier
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
