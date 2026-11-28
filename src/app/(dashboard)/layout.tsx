"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  CalendarCheck,
  Sparkles,
  Clock,
  Image as ImageIcon,
  Video,
  Settings,
  LogOut,
  Menu,
  X,
  MapPin,
} from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";

const DASHBOARD_NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/requests", label: "Requests Queue", icon: Inbox },
  { href: "/dashboard/bookings", label: "Bookings", icon: CalendarCheck },
  { href: "/dashboard/services", label: "Services", icon: Sparkles },
  { href: "/dashboard/availability", label: "Availability", icon: Clock },
  { href: "/dashboard/portfolio", label: "Portfolio", icon: ImageIcon },
  { href: "/dashboard/reels", label: "Viral Reels", icon: Video },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

function DashboardNavLinks({ onLinkClick }: { onLinkClick?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1">
      {DASHBOARD_NAV.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === "/dashboard"
            ? pathname === "/dashboard"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onLinkClick}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[var(--radius-control)] text-xs font-semibold transition-all ${
              isActive
                ? "bg-[var(--color-sand)] text-[var(--color-rose-deep)] shadow-sm"
                : "text-[var(--color-ink)]/80 hover:bg-[var(--color-cream)] hover:text-[var(--color-ink)]"
            }`}
          >
            <Icon className={`h-4 w-4 ${isActive ? "text-[var(--color-rose-deep)]" : "text-[var(--color-muted)]"}`} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { logout, isLoggingOut } = useAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-cream)] flex text-[var(--color-ink)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col justify-between border-r border-[var(--color-line)] bg-[var(--color-surface)] p-6 shrink-0">
        <div className="space-y-8">
          {/* Brand */}
          <Link href="/dashboard" className="block">
            <span className="font-serif text-xl font-bold tracking-tight text-[var(--color-ink)]">
              Glamup
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-widest text-[var(--color-muted)]">
              Artist Workspace
            </span>
          </Link>

          {/* Navigation Links inside Suspense */}
          <Suspense fallback={<div className="h-48 w-full animate-pulse bg-[var(--color-sand)]/20 rounded-xl" />}>
            <DashboardNavLinks />
          </Suspense>
        </div>

        {/* Artist Profile & Sign Out */}
        <div className="pt-6 border-t border-[var(--color-line)] space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="h-9 w-9 rounded-full bg-[var(--color-rose-deep)] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
              R
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-[var(--color-ink)] truncate">
                Rumsha
              </p>
              <p className="text-[10px] text-[var(--color-muted)] truncate flex items-center gap-1">
                <MapPin className="h-2.5 w-2.5 text-[var(--color-rose)]" />
                Traveling Artist
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => logout()}
            disabled={isLoggingOut}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-[var(--color-muted)] hover:text-rose-700 hover:bg-rose-50 rounded-[var(--radius-control)] transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header & Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Topbar */}
        <header className="lg:hidden flex items-center justify-between border-b border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-3">
          <Link href="/dashboard">
            <span className="font-serif text-lg font-bold text-[var(--color-ink)]">
              Glamup <span className="text-[10px] font-sans uppercase tracking-widest text-[var(--color-muted)]">Workspace</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 rounded-lg text-[var(--color-ink)] hover:bg-[var(--color-sand)]"
            aria-label="Toggle menu"
          >
            {mobileSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </header>

        {/* Mobile Drawer */}
        {mobileSidebarOpen && (
          <div className="lg:hidden border-b border-[var(--color-line)] bg-[var(--color-surface)] p-4 shadow-md space-y-4">
            <Suspense fallback={<div className="h-32" />}>
              <DashboardNavLinks onLinkClick={() => setMobileSidebarOpen(false)} />
            </Suspense>
            <div className="pt-2 border-t border-[var(--color-line)]">
              <button
                type="button"
                onClick={() => {
                  setMobileSidebarOpen(false);
                  logout();
                }}
                className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-700"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        )}

        {/* Dashboard Main View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
