"use client";

import React from "react";
import { Sparkles, Award, ShieldCheck, ArrowUpRight } from "lucide-react";
import { GlowingCTAButton } from "@/components/ui/button";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { EmergingSection } from "@/components/ui/EmergingSection";

export default function AboutPage() {
  const { openDrawer } = useBookingDrawer();

  return (
    <div className="py-16 sm:py-24 bg-[var(--color-alabaster)] text-[var(--color-maroon)] overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-sand)]/60 px-4 py-1.5 text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[var(--color-terracotta)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>The Atelier Story & Vision</span>
          </div>
          <h1 className="font-serif text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[var(--color-maroon)] leading-[1.05]">
            Artistry Crafted for Your Defining Moments
          </h1>
          <p className="font-sans text-sm sm:text-base text-[var(--color-maroon)]/75 max-w-xl mx-auto font-light leading-relaxed">
            Rumsha&apos;s Makeup Artistry Atelier represents the intersection of classical portrait lighting, couture aesthetics, and effortless skin-first luxury.
          </p>
        </div>

        {/* Narrative Split: Portrait & Biography */}
        <EmergingSection className="rounded-[36px] border border-[var(--color-hairline)] bg-white/70 backdrop-blur-md p-8 sm:p-12 md:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual Arch Portrait */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[360px] aspect-[9/13] rounded-[999px_999px_32px_32px] overflow-hidden border-2 border-[var(--color-hairline)] shadow-[0_25px_60px_-15px_rgba(74,14,23,0.15)] bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1080&q=80"
                  alt="Rumsha Rao, Principal Artist"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-maroon)]/80 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 right-6 text-white text-center">
                  <span className="font-serif text-2xl font-normal block">
                    Rumsha Rao
                  </span>
                  <span className="font-sans text-[11px] uppercase tracking-widest text-white/80 font-medium">
                    Principal Makeup Artist & Founder
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial Biography */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              <div className="space-y-3">
                <span className="font-sans text-[11px] uppercase tracking-[0.25em] font-semibold text-[var(--color-terracotta)]">
                  The Founder&apos;s Journey
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[var(--color-maroon)] leading-tight">
                  Over Eight Years of Redefining Bridal Radiance
                </h2>
              </div>

              <div className="space-y-4 font-sans text-xs sm:text-sm text-[var(--color-maroon)]/80 font-light leading-relaxed">
                <p>
                  With more than eight years in luxury bridal couture, fashion week runways, and editorial portraiture, Rumsha Rao established the atelier with a solitary conviction: bridal makeup should never look like an opaque mask, but rather an elevated, luminous revelation of the bride herself.
                </p>
                <p>
                  Trained under internationally renowned master artists in Paris and Mumbai, Rumsha brings meticulous color theory, bone-structure sculpting, and micro-blending techniques to every bride. Her philosophy champions skin-first preparation, breathable HD finishes, and tear-proof, sweat-resistant longevity that effortlessly endures high-definition 4K cinematography and intense flash photography.
                </p>
                <p>
                  From royal heritage palatial celebrations in Udaipur and Jaipur to intimate beachside sunsets in Goa and luxury hotel suites in Mumbai and Dubai, Rumsha personally directs each appointment with calm, focused poise.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-6 border-t border-[var(--color-hairline)]">
                <div>
                  <span className="font-serif text-3xl font-normal text-[var(--color-maroon)]">500+</span>
                  <span className="block font-sans text-[10px] uppercase tracking-wider text-[var(--color-maroon)]/60">Brides Adorned</span>
                </div>
                <div className="h-8 w-[1px] bg-[var(--color-hairline)]" />
                <div>
                  <span className="font-serif text-3xl font-normal text-[var(--color-maroon)]">8+</span>
                  <span className="block font-sans text-[10px] uppercase tracking-wider text-[var(--color-maroon)]/60">Years Artistry</span>
                </div>
                <div className="h-8 w-[1px] bg-[var(--color-hairline)]" />
                <div>
                  <span className="font-serif text-3xl font-normal text-[var(--color-maroon)]">100%</span>
                  <span className="block font-sans text-[10px] uppercase tracking-wider text-[var(--color-maroon)]/60">On-Location Focus</span>
                </div>
              </div>
            </div>

          </div>
        </EmergingSection>

        {/* Pillars of Artistry Grid */}
        <EmergingSection className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-sans text-[11px] uppercase tracking-[0.25em] font-semibold text-[var(--color-terracotta)]">
              Core Principles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[var(--color-maroon)]">
              The Atelier Standards of Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[28px] border border-[var(--color-hairline)] bg-white/70 p-8 space-y-4 shadow-sm">
              <div className="h-12 w-12 rounded-full bg-[var(--color-sand)] flex items-center justify-center text-[var(--color-maroon)]">
                <Sparkles className="h-6 w-6 text-[var(--color-terracotta)]" />
              </div>
              <h3 className="font-serif text-xl font-normal text-[var(--color-maroon)]">
                Skin-First Alchemy
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/70 font-light leading-relaxed">
                Prior to applying color, we indulge in specialized lymphatic drainage, targeted skin hydration, and custom moisture priming so your skin breathes naturally all day.
              </p>
            </div>

            <div className="rounded-[28px] border border-[var(--color-hairline)] bg-white/70 p-8 space-y-4 shadow-sm">
              <div className="h-12 w-12 rounded-full bg-[var(--color-sand)] flex items-center justify-center text-[var(--color-maroon)]">
                <ShieldCheck className="h-6 w-6 text-[var(--color-terracotta)]" />
              </div>
              <h3 className="font-serif text-xl font-normal text-[var(--color-maroon)]">
                Clinical Hygiene Protocol
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/70 font-light leading-relaxed">
                Hospital-grade 70% isopropyl brush sterilization, stainless steel mixing palettes, and strictly single-use disposables for mascara and lip wand application.
              </p>
            </div>

            <div className="rounded-[28px] border border-[var(--color-hairline)] bg-white/70 p-8 space-y-4 shadow-sm">
              <div className="h-12 w-12 rounded-full bg-[var(--color-sand)] flex items-center justify-center text-[var(--color-maroon)]">
                <Award className="h-6 w-6 text-[var(--color-terracotta)]" />
              </div>
              <h3 className="font-serif text-xl font-normal text-[var(--color-maroon)]">
                Haute Couture Kit Curation
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/70 font-light leading-relaxed">
                We exclusively stock authentic, climate-resistant formulas from Charlotte Tilbury, Dior Backstage, Tom Ford, NARS, Pat McGrath Labs, and Laura Mercier.
              </p>
            </div>
          </div>
        </EmergingSection>

        {/* Business Overview & Registration Box for Compliance */}
        <EmergingSection className="rounded-[32px] border border-[var(--color-hairline)] bg-[var(--color-sand)]/30 p-8 sm:p-12 space-y-6">
          <div className="space-y-2">
            <span className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-terracotta)] font-bold">
              Business Entity Overview
            </span>
            <h3 className="font-serif text-2xl font-normal text-[var(--color-maroon)]">
              Operational Transparency & Compliance
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-sans text-[var(--color-maroon)]/80 leading-relaxed">
            <div className="space-y-2">
              <p><strong>Brand & Trading Name:</strong> Rumsha Rao Atelier (Rumsha&apos;s Makeup Artistry)</p>
              <p><strong>Business Activity:</strong> Professional Beauty, Bridal Makeup Artistry, Haute Couture Styling, and On-Location Grooming Services.</p>
              <p><strong>Operational Base:</strong> 14 Waterfield Road, Bandra West, Mumbai 400050, Maharashtra, India.</p>
            </div>
            <div className="space-y-2">
              <p><strong>Contact Desk:</strong> concierge@rumsharaoatelier.com | +91 (0) 98200 12345</p>
              <p><strong>Service Delivery Mode:</strong> 100% on-location travel directly to client venues, residential suites, and destination banquet properties.</p>
              <p><strong>Payment Integrity:</strong> Secure digital payments facilitated via certified PCI-DSS compliant payment gateways.</p>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--color-hairline)] flex flex-wrap items-center justify-between gap-4">
            <p className="font-serif text-sm italic text-[var(--color-maroon)]">
              &ldquo;Beauty is an intimate memory you carry for a lifetime.&rdquo;
            </p>
            <GlowingCTAButton onClick={() => openDrawer()} size="sm">
              <span>Check Wedding Availability</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </GlowingCTAButton>
          </div>
        </EmergingSection>

      </div>
    </div>
  );
}
