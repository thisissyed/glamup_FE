"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";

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
      className="relative min-h-[95vh] lg:min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden flex items-center border-b border-[var(--color-hairline)]"
    >
      {/* Decorative Editorial Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-5%] top-[15%] font-serif text-[18vw] leading-none text-[var(--color-maroon)]/[0.03] select-none font-light"
      >
        AANYA
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Asymmetrical Typography Spread */}
          <div className="lg:col-span-7 z-10 flex flex-col justify-center">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="h-[1px] w-8 bg-[var(--color-terracotta)]" />
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
                Atelier & High Artistry · Mumbai / Global
              </span>
            </motion.div>

            {/* Oversized Headline with Stagger & Italic Contrast */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-[var(--color-maroon)] leading-[0.96] tracking-tight mb-8"
            >
              The art of <br />
              <span className="italic font-normal pl-4 md:pl-10 text-[var(--color-terracotta)]">
                quiet
              </span>{" "}
              radiance.
            </motion.h1>

            {/* Editorial Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-base md:text-lg text-[var(--color-maroon)]/80 leading-relaxed font-light max-w-xl mb-10"
            >
              Haute couture bridal artistry, high-fashion editorials, and intimate masterclasses. 
              Celebrating organic facial architecture through featherlight skin preparation and bespoke light reflection.
            </motion.p>

            {/* Action Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
              <button
                onClick={() => openDrawer()}
                className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-maroon)] px-8 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-alabaster)] shadow-sm hover:bg-[var(--color-terracotta)] transition-all duration-300 cursor-pointer active:scale-95"
              >
                <span>Reserve Consultation</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#works"
                className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)]/80 hover:text-[var(--color-maroon)] transition-colors py-3 border-b border-[var(--color-maroon)]/30 hover:border-[var(--color-maroon)]"
              >
                Explore Selected Works
              </a>
            </motion.div>
          </div>

          {/* Right Column: Tall Arch-Framed Portrait with Parallax */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <motion.div
              style={{ y: shouldReduceMotion ? 0 : yParallax }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[360px] sm:max-w-[420px] aspect-[4/5.5] rounded-t-[14rem] sm:rounded-t-[18rem] overflow-hidden border border-[var(--color-hairline)] bg-[var(--color-sand)] shadow-lg"
            >
              <Image
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85"
                alt="Haute couture bridal makeup portrait by Aanya Rao"
                fill
                preload={true}
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 420px"
                className="object-cover object-top transition-transform duration-700 hover:scale-105"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP89+1bPQAIjANiYIbycAAAAABJRU5ErkJggg=="
              />

              {/* Inset Vignette Shade */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-maroon)]/40 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Floating Luxury Accolade Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-6 left-4 sm:left-[-1.5rem] bg-[var(--color-alabaster)]/95 backdrop-blur-md border border-[var(--color-hairline)] px-5 py-3.5 rounded-2xl shadow-md flex items-center gap-3 z-20"
            >
              <div className="h-8 w-8 rounded-full bg-[var(--color-maroon)]/10 flex items-center justify-center text-[var(--color-terracotta)]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-sm font-medium text-[var(--color-maroon)] leading-tight">
                  Vogue India Beauty Honors
                </p>
                <p className="font-sans text-[10px] uppercase tracking-wider text-[var(--color-maroon)]/60">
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
