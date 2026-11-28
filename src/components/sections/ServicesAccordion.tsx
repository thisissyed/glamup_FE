"use client";

import React, { useState } from "react";
import { ATELIER_SERVICES, AtelierService } from "@/lib/services";
import { usePublicServices } from "@/features/services/hooks/usePublicServices";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { Reveal } from "@/components/ui/Reveal";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Plus, Minus, Check, Clock } from "lucide-react";

export function ServicesAccordion() {
  const { data: remoteServices } = usePublicServices();
  const { openDrawer } = useBookingDrawer();

  // Harmonize remote services with atelier presentation (only active services)
  const displayServices: AtelierService[] =
    remoteServices && remoteServices.length > 0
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
      : ATELIER_SERVICES;

  const [expandedId, setExpandedId] = useState<string | null>(
    displayServices[0]?.id || null
  );

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="py-24 md:py-36 border-b border-[var(--color-hairline)]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <Reveal className="mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-[1px] w-6 bg-[var(--color-terracotta)]" />
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
              Curated Offerings
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[var(--color-maroon)] leading-[1.05]">
            Artistry Menu & <br />
            <span className="italic font-normal text-[var(--color-terracotta)]">
              Investment
            </span>
          </h2>
        </Reveal>

        {/* Full-width Horizontal Editorial Accordion Rows */}
        <div className="divide-y divide-[var(--color-hairline)] border-t border-b border-[var(--color-hairline)]">
          {displayServices.map((service) => {
            const isExpanded = expandedId === service.id;

            return (
              <div key={service.id} className="py-2 transition-colors">
                {/* Header Row */}
                <button
                  onClick={() => toggleAccordion(service.id)}
                  className="w-full py-8 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-baseline gap-6 sm:gap-12">
                    <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
                      {service.index}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[var(--color-maroon)] group-hover:text-[var(--color-terracotta)] transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-8">
                    <span className="hidden sm:inline font-sans text-sm font-light text-[var(--color-maroon)]/70">
                      {service.priceFormatted}
                    </span>
                    <div className="h-9 w-9 rounded-full border border-[var(--color-hairline)] flex items-center justify-center text-[var(--color-maroon)] group-hover:border-[var(--color-maroon)] transition-all">
                      {isExpanded ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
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
                      <div className="pb-10 pl-12 sm:pl-20 pr-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Summary & Inclusions */}
                        <div className="lg:col-span-8 space-y-6">
                          <p className="font-serif text-xl sm:text-2xl text-[var(--color-maroon)]/90 font-light leading-relaxed">
                            {service.tagline}
                          </p>

                          <div className="space-y-3 pt-2">
                            <p className="font-sans text-xs uppercase tracking-wider text-[var(--color-terracotta)] font-semibold">
                              What Every Session Includes:
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-[var(--color-maroon)]/80">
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
                        <div className="lg:col-span-4 bg-[var(--color-sand)]/60 rounded-2xl p-6 border border-[var(--color-hairline)] space-y-4">
                          <div className="flex items-center justify-between pb-4 border-b border-[var(--color-hairline)]">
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
                            <span className="font-serif text-2xl text-[var(--color-maroon)] font-medium">
                              {service.priceFormatted}
                            </span>
                          </div>

                          <button
                            onClick={() => openDrawer(service.id)}
                            className="w-full mt-4 rounded-full bg-[var(--color-maroon)] py-3 text-center font-sans text-xs uppercase tracking-[0.18em] text-[var(--color-alabaster)] hover:bg-[var(--color-terracotta)] transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer active:scale-95"
                          >
                            <span>Reserve This Service</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
