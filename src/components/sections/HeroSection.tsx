"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, Sparkles, MapPin, Award } from "lucide-react";
import { GlowingCTAButton } from "@/components/ui/button";

export function HeroSection() {
  const { openDrawer } = useBookingDrawer();
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Slow vertical parallax on portrait
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[95vh] lg:min-h-screen pt-28 pb-16 xs:pt-32 xs:pb-20 md:pt-40 md:pb-28 overflow-hidden flex items-center border-b border-[var(--color-hairline)]"
    >
      {/* Decorative Editorial Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-5%] top-[12%] sm:top-[15%] font-serif text-[22vw] sm:text-[18vw] leading-none text-[var(--color-maroon)]/[0.04] select-none font-light"
      >
        {"Rumsha \u00A0 \u00A0 \u00A0 Syed"}
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Asymmetrical Typography Spread */}
          <div className="lg:col-span-7 z-10 flex flex-col justify-center">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 mb-4 sm:mb-6"
            >
              <span className="h-[1px] w-6 sm:w-8 bg-[var(--color-terracotta)]" />
              <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
                Atelier & High Artistry · Mumbai / Global
              </span>
            </motion.div>

            {/* Oversized Headline with Stagger & Italic Contrast */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-serif text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-[var(--color-maroon)] leading-[1.0] sm:leading-[0.96] tracking-tight mb-6 sm:mb-8"
            >
              The art of <br />
              <span className="italic font-normal pl-2 sm:pl-4 md:pl-10 text-[var(--color-terracotta)]">
                quiet
              </span>{" "}
              radiance.
            </motion.h1>

            {/* Editorial Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-sans text-sm xs:text-base md:text-lg text-[var(--color-maroon)]/80 leading-relaxed font-light max-w-xl mb-8 sm:mb-10"
            >
              Haute couture bridal artistry, high-fashion editorials, and
              intimate masterclasses. Celebrating organic facial architecture
              through featherlight skin preparation and bespoke light
              reflection.
            </motion.p>

            {/* Action Group with Glowing Premium Gradient CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
            >
              <GlowingCTAButton
                onClick={() => openDrawer()}
                size="lg"
                className="w-full sm:w-auto text-center"
              >
                <span>Reserve Consultation</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </GlowingCTAButton>

              <a
                href="#works"
                className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)]/80 hover:text-[var(--color-maroon)] transition-colors py-3 text-center sm:text-left border-b border-[var(--color-maroon)]/30 hover:border-[var(--color-maroon)] flex items-center justify-center sm:justify-start gap-2"
              >
                <span>Explore Selected Works</span>
                <span className="text-[10px] text-[var(--color-terracotta)]">
                  ✦
                </span>
              </a>
            </motion.div>

            {/* Mobile-Friendly Feature Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 pt-6 border-t border-[var(--color-hairline)] flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-sans text-[var(--color-maroon)]/70 uppercase tracking-wider"
            >
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--color-terracotta)]" />
                Bandra Atelier & DestinationsRumsha
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-[var(--color-terracotta)]" />
                Editorial Certified Master
              </span>
            </motion.div>
          </div>

          {/* Right Column: Tall Arch-Framed Portrait with Parallax */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-4 sm:mt-0">
            <motion.div
              style={{ y: shouldReduceMotion ? 0 : yParallax }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1.2,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="relative w-full max-w-[280px] xs:max-w-[320px] sm:max-w-[400px] lg:max-w-[420px] aspect-[4/5.2] sm:aspect-[4/5.5] rounded-t-[10rem] xs:rounded-t-[12rem] sm:rounded-t-[18rem] overflow-hidden border border-[var(--color-hairline)] bg-[var(--color-sand)] shadow-lg"
            >
              <Image
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85"
                alt="Haute couture bridal makeup portrait by Rumsha"
                fill
                priority={true}
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 420px"
                className="object-cover object-top transition-transform duration-700 hover:scale-105"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP89+1bPQAIjANiYIbycAAAAABJRU5ErkJggg=="
              />

              {/* Inset Vignette Shade */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-maroon)]/40 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Floating Luxury Accolade Badge - Centered on Mobile to prevent overflow */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute -bottom-5 sm:-bottom-6 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-[-1.5rem] bg-[var(--color-alabaster)]/95 backdrop-blur-md border border-[var(--color-hairline)] px-4 sm:px-5 py-3 sm:py-3.5 rounded-2xl shadow-lg flex items-center gap-3 z-20 whitespace-nowrap"
            >
              <div className="h-8 w-8 rounded-full bg-[var(--color-maroon)]/10 flex items-center justify-center text-[var(--color-terracotta)] shrink-0">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-xs sm:text-sm font-medium text-[var(--color-maroon)] leading-tight">
                  Vogue India Beauty Honors
                </p>
                <p className="font-sans text-[9px] sm:text-[10px] uppercase tracking-wider text-[var(--color-maroon)]/60">
                  Haute Artistry 2024
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
