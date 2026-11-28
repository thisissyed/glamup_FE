"use client";

import React from "react";
import Link from "next/link";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "lucide-react";
import { GlowingCTAButton } from "@/components/ui/button";

export function EditorialFooter() {
  const { openDrawer } = useBookingDrawer();

  return (
    <footer className="border-t border-[var(--color-hairline)] pt-16 sm:pt-24 pb-12 sm:pb-16 bg-[var(--color-alabaster)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        {/* Giant Closing Call to Action */}
        <Reveal className="text-center max-w-3xl mx-auto space-y-6 sm:space-y-8 pb-16 sm:pb-24 border-b border-[var(--color-hairline)]">
          <div className="inline-flex items-center gap-2">
            <span className="h-[1px] w-6 bg-[var(--color-terracotta)]" />
            <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
              Reserve Your Date
            </span>
          </div>

          <h2 className="font-serif text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-normal text-[var(--color-maroon)] leading-[1.05] sm:leading-[0.98] tracking-tight">
            Your most <br />
            <span className="italic font-normal text-[var(--color-terracotta)]">
              luminous
            </span>{" "}
            self awaits.
          </h2>

          <p className="font-sans text-sm sm:text-base text-[var(--color-maroon)]/75 max-w-lg mx-auto font-light leading-relaxed">
            Due to our commitment to uncompromised artistry, Rumsha Rao accepts
            a strictly limited number of couture commissions and bridal dates
            each season.
          </p>

          <div className="pt-2">
            <GlowingCTAButton
              onClick={() => openDrawer()}
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </GlowingCTAButton>
          </div>
        </Reveal>

        {/* Hairline Editorial Footer Columns */}
        <div className="pt-12 sm:pt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 text-[var(--color-maroon)] text-xs font-sans">
          {/* Col 1: Identity */}
          <div className="space-y-3 sm:space-y-4">
            <p className="font-serif text-xl sm:text-2xl font-semibold tracking-wider">
              Rumsha RAO
            </p>
            <p className="text-[var(--color-maroon)]/70 font-light leading-relaxed">
              Haute couture beauty atelier crafting bespoke bridal heirlooms and
              editorial runway moments worldwide.
            </p>
            <div className="pt-1">
              <Link
                href="/about"
                className="text-[var(--color-terracotta)] hover:underline inline-flex items-center gap-1 font-medium"
              >
                <span>Discover Rumsha&apos;s Story</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Col 2: Studio Coordinates */}
          <div className="space-y-2 sm:space-y-3">
            <p className="uppercase tracking-[0.2em] font-medium text-[var(--color-terracotta)]">
              Atelier Coordinates
            </p>
            <p className="text-[var(--color-maroon)]/70 font-light leading-relaxed">
              14 Waterfield Road, Bandra West <br />
              Mumbai 400050, Maharashtra, India <br />
              Worldwide On-Location Travel
            </p>
            <div className="pt-1">
              <Link
                href="/contact"
                className="text-[var(--color-terracotta)] hover:underline inline-flex items-center gap-1 font-medium"
              >
                <span>Studio Directions & Map</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Col 3: Direct Inquiries */}
          <div className="space-y-2 sm:space-y-3">
            <p className="uppercase tracking-[0.2em] font-medium text-[var(--color-terracotta)]">
              Concierge & Press
            </p>
            <p className="text-[var(--color-maroon)]/70 font-light leading-relaxed">
              concierge@rumsharaoatelier.com <br />
              press@rumsharaoatelier.com <br />
              +91 (0) 98200 12345
            </p>
            <div className="pt-1">
              <Link
                href="/contact"
                className="text-[var(--color-terracotta)] hover:underline inline-flex items-center gap-1 font-medium"
              >
                <span>Send Booking Inquiry</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Col 4: Archive & Navigation */}
          <div className="space-y-2 sm:space-y-3">
            <p className="uppercase tracking-[0.2em] font-medium text-[var(--color-terracotta)]">
              Digital Archive
            </p>
            <div className="flex flex-col space-y-2 text-[var(--color-maroon)]/80">
              <Link
                href="/portfolio"
                className="hover:text-[var(--color-terracotta)] transition-colors"
              >
                High-Definition Portfolio Archive ↗
              </Link>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--color-terracotta)] transition-colors"
              >
                Instagram (@Rumsharaoatelier) ↗
              </a>
              <Link
                href="/login"
                className="hover:text-[var(--color-terracotta)] transition-colors text-[var(--color-maroon)]/50 pt-2"
              >
                Artist Portal Login →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright line with legal policy links */}
        <div className="mt-12 pt-6 border-t border-[var(--color-hairline)] flex flex-col md:flex-row items-center justify-between text-[11px] font-sans text-[var(--color-maroon)]/60 gap-4">
          <p>© 2026 Rumsha Rao Atelier. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              href="/about"
              className="hover:text-[var(--color-terracotta)] transition-colors"
            >
              About Atelier
            </Link>
            <Link
              href="/contact"
              className="hover:text-[var(--color-terracotta)] transition-colors"
            >
              Contact Us
            </Link>
            <Link
              href="/terms"
              className="hover:text-[var(--color-terracotta)] transition-colors"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/privacy"
              className="hover:text-[var(--color-terracotta)] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cancellation-refund"
              className="hover:text-[var(--color-terracotta)] transition-colors font-medium text-[var(--color-terracotta)]"
            >
              Cancellation & Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
