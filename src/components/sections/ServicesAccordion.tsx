"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ATELIER_SERVICES, AtelierService } from "@/lib/services";
import { usePublicServices } from "@/features/services/hooks/usePublicServices";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { Reveal } from "@/components/ui/Reveal";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Plus, Minus, Check, Clock, Sparkles } from "lucide-react";
import { GlowingCTAButton } from "@/components/ui/button";

export function ServicesAccordion() {
  const { data: remoteServices, isLoading } = usePublicServices();
  const { openDrawer } = useBookingDrawer();
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Harmonize remote services with atelier presentation (only active services, never show mock fallback)
  const displayServices: AtelierService[] =
    isMounted && remoteServices
      ? remoteServices
          .filter((s) => s.isActive !== false)
          .map((svc, idx) => {
            const matchedAtelier = ATELIER_SERVICES.find(
              (a) =>
                a.backendId === svc.id ||
                a.id === svc.id ||
                a.title.toLowerCase().includes(svc.name.toLowerCase())
            );

            return {
              id: svc.id,
              backendId: svc.id,
              index: String(idx + 1).padStart(2, "0"),
              title: svc.name,
              tagline:
                svc.description ||
                matchedAtelier?.tagline ||
                "Bespoke on-location couture artistry tailored to your occasion.",
              durationMinutes: svc.durationMinutes || 120,
              priceFormatted: `₹${svc.displayPrice || svc.basePrice || "10,000"}`,
              basePrice: Number(svc.basePrice || 10000),
              inclusions: matchedAtelier?.inclusions || [
                "Comprehensive pre-event skin diagnostic & cellular hydration",
                "Bespoke long-wear luminous base sculpting",
                "Precision eye & contour balance tailored to your attire",
                "Signature touch-up essentials kit included",
              ],
              description: svc.description || matchedAtelier?.description || "",
            };
          })
      : [];

  const [expandedId, setExpandedId] = useState<string | null | undefined>(undefined);
  const activeExpandedId =
    expandedId === undefined ? displayServices[0]?.id || null : expandedId;

  const toggleAccordion = (id: string) => {
    setExpandedId(activeExpandedId === id ? null : id);
  };

  return (
    <section id="services" className="py-20 sm:py-24 md:py-36 border-b border-[var(--color-hairline)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        {/* Section Header */}
        <Reveal className="mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-6 bg-[var(--color-terracotta)]" />
            <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
              Curated Offerings
            </span>
          </div>
          <h2 className="font-serif text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-normal text-[var(--color-maroon)] leading-[1.05]">
            Artistry Menu & <br />
            <span className="italic font-normal text-[var(--color-terracotta)]">
              Investment
            </span>
          </h2>
        </Reveal>

        {/* Full-width Horizontal Editorial Accordion Rows */}
        {!isMounted || isLoading ? (
          <div className="divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)]">
            {[1, 2, 3].map((row) => (
              <div key={row} className="py-7 sm:py-9 flex items-center justify-between animate-pulse">
                <div className="flex items-center gap-6 sm:gap-12">
                  <div className="h-3 w-6 rounded bg-[var(--color-sand)]" />
                  <div className="h-7 w-56 sm:w-80 rounded bg-[var(--color-sand)]" />
                </div>
                <div className="h-8 w-8 rounded-full bg-[var(--color-sand)]" />
              </div>
            ))}
          </div>
        ) : displayServices.length === 0 ? (
          <div className="border-t border-b border-[var(--color-hairline)] py-14 sm:py-20 text-center space-y-4">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-sand)]/70 text-[var(--color-terracotta)] mx-auto">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[var(--color-maroon)]">
              No services available
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/65 max-w-md mx-auto leading-relaxed">
              Our curated artistry menu is currently being updated. Please check back shortly or connect with us directly for bespoke inquiries.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-maroon)] px-6 py-2.5 font-sans text-xs uppercase tracking-[0.18em] text-[var(--color-maroon)] hover:bg-[var(--color-maroon)] hover:text-[var(--color-alabaster)] transition-all"
              >
                <span>Inquire Directly</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ) : (
        <div className="divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)]">
          {displayServices.map((service) => {
            const isExpanded = activeExpandedId === service.id;

            return (
              <div key={service.id} className="py-1 sm:py-2 transition-colors">
                {/* Header Row */}
                <button
                  onClick={() => toggleAccordion(service.id)}
                  className="w-full py-6 sm:py-8 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-baseline gap-4 sm:gap-12">
                    <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium shrink-0">
                      {service.index}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl xs:text-2xl sm:text-3xl md:text-4xl text-[var(--color-maroon)] group-hover:text-[var(--color-terracotta)] transition-colors">
                        {service.title}
                      </h3>
                      {/* Mobile Visible Price */}
                      <span className="sm:hidden block font-sans text-xs text-[var(--color-terracotta)] font-medium mt-1">
                        {service.priceFormatted} · {service.durationMinutes} min
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 sm:gap-8 shrink-0">
                    <span className="hidden sm:inline font-sans text-sm font-light text-[var(--color-maroon)]/70">
                      {service.priceFormatted}
                    </span>
                    <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-full border border-[var(--color-hairline)] flex items-center justify-center text-[var(--color-maroon)] group-hover:border-[var(--color-maroon)] group-hover:scale-105 transition-all">
                      {isExpanded ? (
                        <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                      )}
                    </div>
                  </div>
                </button>

                {/* Expanded Height Animation */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 sm:pb-10 pl-4 sm:pl-16 pr-2 sm:pr-4 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                        {/* Summary & Inclusions */}
                        <div className="lg:col-span-8 space-y-4 sm:space-y-6">
                          <p className="font-serif text-lg sm:text-2xl text-[var(--color-maroon)]/90 font-light leading-relaxed">
                            {service.tagline}
                          </p>

                          <div className="space-y-3 pt-2">
                            <p className="font-sans text-[11px] sm:text-xs uppercase tracking-wider text-[var(--color-terracotta)] font-semibold">
                              What Every Session Includes:
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs font-sans text-[var(--color-maroon)]/80">
                              {service.inclusions.map((inc, idx) => (
                                <div key={idx} className="flex items-start gap-2.5">
                                  <Check className="h-4 w-4 text-[var(--color-terracotta)] shrink-0 mt-0.5" />
                                  <span>{inc}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Booking & Pricing Sidebar */}
                        <div className="lg:col-span-4 bg-[var(--color-sand)]/60 rounded-2xl p-5 sm:p-6 border border-[var(--color-hairline)] space-y-4">
                          <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-[var(--color-hairline)]">
                            <div className="flex items-center gap-2 text-xs font-sans text-[var(--color-maroon)]/70">
                              <Clock className="h-3.5 w-3.5" />
                              <span>Session Duration</span>
                            </div>
                            <span className="font-medium text-xs font-sans text-[var(--color-maroon)]">
                              {service.durationMinutes} minutes
                            </span>
                          </div>

                          <div className="flex items-baseline justify-between">
                            <span className="text-xs uppercase tracking-wider text-[var(--color-maroon)]/60 font-sans">
                              Honored Rate
                            </span>
                            <span className="font-serif text-xl sm:text-2xl text-[var(--color-maroon)] font-medium">
                              {service.priceFormatted}
                            </span>
                          </div>

                          <GlowingCTAButton
                            onClick={() => openDrawer(service.id)}
                            size="md"
                            className="w-full text-center"
                          >
                            <span>Reserve This Service</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </GlowingCTAButton>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        )}
      </div>
    </section>
  );
}
