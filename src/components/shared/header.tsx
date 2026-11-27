"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/booking-access", label: "Track Booking" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-line)] bg-[var(--color-cream)]/90 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-serif text-2xl font-semibold tracking-tight text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-rose-deep)]">
            Glamup
          </span>
          <span className="text-xs font-medium uppercase tracking-widest text-[var(--color-muted)]">
            with Rumsha
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors hover:text-[var(--color-rose-deep)]",
                  isActive
                    ? "text-[var(--color-rose-deep)] font-semibold"
                    : "text-[var(--color-ink)]/80"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link href="/book" className="hidden sm:inline-flex">
            <Button size="md" variant="primary" className="gap-2 shadow-sm">
              <Sparkles className="h-4 w-4" />
              Book Appointment
            </Button>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-[var(--radius-control)] p-2 text-[var(--color-ink)] hover:bg-[var(--color-sand)] transition-colors focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-6 shadow-[var(--shadow-card)] animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-3 py-2 text-base font-medium rounded-[var(--radius-control)] transition-colors",
                  pathname === link.href
                    ? "bg-[var(--color-sand)] text-[var(--color-rose-deep)] font-semibold"
                    : "text-[var(--color-ink)] hover:bg-[var(--color-cream)]"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link href="/book" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full justify-center">
                  Book Appointment
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
