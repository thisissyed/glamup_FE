"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

const MARQUEE_ITEMS = [
  "Vogue India",
  "Harper's Bazaar",
  "Elle Magazine",
  "Lakmé Fashion Week",
  "12 Years of Craft",
  "400+ Bridal Heirlooms",
  "Architectural Digest Weddings",
  "Grazia Beauty Honors",
];

export function CredibilityMarquee() {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <section className="bg-[var(--color-sand)] text-[var(--color-maroon)] py-6 border-b border-[var(--color-hairline)] overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 flex flex-wrap justify-center items-center gap-8 text-xs uppercase tracking-[0.22em] font-sans font-medium">
          {MARQUEE_ITEMS.map((item, idx) => (
            <span key={idx} className="flex items-center gap-4">
              <span>{item}</span>
              {idx < MARQUEE_ITEMS.length - 1 && (
                <span className="text-[var(--color-terracotta)] text-sm">✦</span>
              )}
            </span>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[var(--color-sand)] text-[var(--color-maroon)] py-5 border-b border-[var(--color-hairline)] overflow-hidden relative">
      <div className="flex select-none whitespace-nowrap overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 28,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex items-center gap-10 text-xs sm:text-sm uppercase tracking-[0.24em] font-sans font-medium flex-nowrap shrink-0 pr-10"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[var(--color-terracotta)] text-xs">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
