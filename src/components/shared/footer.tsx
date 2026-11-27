"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
                Glamup <span className="text-sm font-sans uppercase tracking-widest text-[var(--color-muted)]">with Rumsha</span>
              </span>
            </Link>
            <p className="text-sm text-[var(--color-muted)] max-w-sm leading-relaxed">
              Modern luxury bridal and editorial makeup artistry. Bringing bespoke, high-touch beauty experiences directly to your venue and location.
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-muted)] pt-2">
              <MapPin className="h-4 w-4 text-[var(--color-rose)] shrink-0" />
              <span>Independent Artist — Traveling to Client Locations</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink)] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-muted)]">
              <li>
                <Link href="/services" className="hover:text-[var(--color-rose-deep)] transition-colors">
                  Services & Pricing
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-[var(--color-rose-deep)] transition-colors">
                  Portfolio Gallery
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-[var(--color-rose-deep)] transition-colors">
                  Book an Appointment
                </Link>
              </li>
              <li>
                <Link href="/booking-access" className="hover:text-[var(--color-rose-deep)] transition-colors">
                  Check Booking Status
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Inquiries */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-ink)] mb-4">
              Inquiries
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-muted)]">
              <li>
                <Link href="/contact" className="hover:text-[var(--color-rose-deep)] transition-colors">
                  General Contact
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[var(--color-rose-deep)] transition-colors">
                  Artist Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[var(--color-line)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-muted)]">
          <p>© 2026 Glamup With Rumsha. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Sparkles className="h-3 w-3 text-[var(--color-rose)] inline" />
            <span>for timeless beauty</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
