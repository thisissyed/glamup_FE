"use client";

import React from "react";
import Link from "next/link";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "lucide-react";

export function EditorialFooter() {
  const { openDrawer } = useBookingDrawer();

  return (
    <footer className="border-t border-[var(--color-hairline)] pt-24 pb-16 bg-[var(--color-alabaster)]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Giant Closing Call to Action */}
        <Reveal className="text-center max-w-3xl mx-auto space-y-8 pb-24 border-b border-[var(--color-hairline)]">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
            Reserve Your Date
          </span>

          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-normal text-[var(--color-maroon)] leading-[0.98] tracking-tight">
            Your most <br />
            <span className="italic font-normal text-[var(--color-terracotta)]">
              luminous
            </span>{" "}
            self awaits.
          </h2>

          <p className="font-sans text-base text-[var(--color-maroon)]/75 max-w-lg mx-auto font-light leading-relaxed">
            Due to our commitment to uncompromised artistry, Aanya Rao accepts a
            strictly limited number of couture commissions and bridal dates each
            season.
          </p>

          <div className="pt-2">
            <button
              onClick={() => openDrawer()}
              className="inline-flex items-center gap-3 rounded-full bg-[var(--color-maroon)] px-10 py-4 font-sans text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-alabaster)] shadow-md hover:bg-[var(--color-terracotta)] transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>

        {/* Hairline Editorial Footer Columns */}
        <div className="pt-16 grid grid-cols-1 md:grid-cols-4 gap-12 text-[var(--color-maroon)] text-xs font-sans">
          {/* Col 1: Identity */}
          <div className="space-y-4">
            <p className="font-serif text-2xl font-semibold tracking-wider">
              AANYA RAO
            </p>
            <p className="text-[var(--color-maroon)]/70 font-light leading-relaxed">
              Haute couture beauty atelier crafting bespoke bridal heirlooms and
              editorial runway moments worldwide.
            </p>
          </div>

          {/* Col 2: Studio Coordinates */}
          <div className="space-y-3">
            <p className="uppercase tracking-[0.2em] font-medium text-[var(--color-terracotta)]">
              Atelier Coordinates
            </p>
            <p className="text-[var(--color-maroon)]/70 font-light leading-relaxed">
              14 Waterfield Road, Bandra West <br />
              Mumbai 400050, India <br />
              Worldwide On-Location Travel
            </p>
          </div>

          {/* Col 3: Direct Inquiries */}
          <div className="space-y-3">
            <p className="uppercase tracking-[0.2em] font-medium text-[var(--color-terracotta)]">
              Concierge & Press
            </p>
            <p className="text-[var(--color-maroon)]/70 font-light leading-relaxed">
              concierge@aanyaraoatelier.com <br />
              press@aanyaraoatelier.com <br />
              +91 (0) 98200 12345
            </p>
          </div>

          {/* Col 4: Archive & Socials */}
          <div className="space-y-3">
            <p className="uppercase tracking-[0.2em] font-medium text-[var(--color-terracotta)]">
              Digital Archive
            </p>
            <div className="flex flex-col space-y-2 text-[var(--color-maroon)]/80">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--color-terracotta)] transition-colors"
              >
                Instagram (@aanyaraoatelier) ↗
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--color-terracotta)] transition-colors"
              >
                Editorial Moodboards (Pinterest) ↗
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

        {/* Bottom Colophon */}
        <div className="mt-16 pt-8 border-t border-[var(--color-hairline)] flex flex-col sm:flex-row items-center justify-between text-[11px] text-[var(--color-maroon)]/50 font-sans gap-4">
          <p>© 2026 lampup wit Rumsha. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Terms of Artistry</span>
            <span>Privacy Policy</span>
            <span>Sanitation Protocols</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
