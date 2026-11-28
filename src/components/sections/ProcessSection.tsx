"use client";

import React, { useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

const STEPS = [
  {
    num: "01",
    title: "The Diagnostic Consultation",
    tagline: "Unveiling facial geometry, lighting dynamics, and couture fabric hues.",
    description:
      "We begin with a deep exploration of your event's architectural environment—whether candlelit palace courtyards, bright sun-drenched gardens, or flash-lit runways. We analyze your skin barrier, hydration levels, and undertones to curate a hyper-tailored product formula.",
  },
  {
    num: "02",
    title: "Couture Skin Preparation",
    tagline: "Lymphatic sculpting, botanical hydration, and cellular priming.",
    description:
      "Flawless makeup is an extension of immaculate skin. We perform gentle micro-massages to depuff and stimulate lymphatic drainage, followed by custom hyaluronic essences and barrier-locking creams that ensure pigments melt seamlessly into your complexion.",
  },
  {
    num: "03",
    title: "Precision Architectural Artistry",
    tagline: "Featherweight micro-concealing and bone dimension sculpt.",
    description:
      "Rather than applying heavy masks, we use pinpoint micro-concealing only where required. Cheekbones and jawlines are illuminated through natural light bounce, while eyes and lips are dressed in harmonious pigments that enhance—never conceal—your unique essence.",
  },
  {
    num: "04",
    title: "All-Day Longevity & Setting",
    tagline: "Endurance through tears, dancing, and 16 hours of celebration.",
    description:
      "We lock the look with multi-phase setting mists that fuse powder and cream layers at a molecular level. Your look remains fresh, radiant, and flashback-free through weather shifts, photography lighting, and emotional vows.",
  },
];

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="process"
      ref={containerRef}
      className="py-20 sm:py-24 md:py-36 border-b border-[var(--color-hairline)] relative"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Sticky Editorial Heading & Progress Indicator */}
          <div className="lg:col-span-5 lg:sticky lg:top-36 space-y-4 sm:space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="h-[1px] w-6 bg-[var(--color-terracotta)]" />
                <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
                  Methodology & Craft
                </span>
              </div>
              <h2 className="font-serif text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-normal text-[var(--color-maroon)] leading-[1.05]">
                The Discipline of <br />
                <span className="italic font-normal text-[var(--color-terracotta)]">
                  Radiance
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="font-sans text-sm sm:text-base text-[var(--color-maroon)]/75 leading-relaxed font-light max-w-md">
                Every face is an architectural canvas. Our four-phase methodology honors natural skin health, lasting comfort, and high-definition elegance.
              </p>
            </Reveal>

            {/* Scroll-Linked Progress Line (Desktop) */}
            <div className="hidden lg:flex items-center gap-4 pt-8">
              <div className="h-44 w-[2px] bg-[var(--color-hairline)] relative overflow-hidden rounded-full">
                <motion.div
                  style={{ height: shouldReduceMotion ? "100%" : lineHeight }}
                  className="w-full bg-[var(--color-maroon)]"
                />
              </div>
              <span className="font-sans text-xs uppercase tracking-widest text-[var(--color-maroon)]/60">
                Four Pillars of Execution
              </span>
            </div>
          </div>

          {/* Right Column: 4 Sequential Steps */}
          <div className="lg:col-span-7 space-y-12 sm:space-y-20">
            {STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.1} className="relative group">
                {/* Giant Faint Number Background */}
                <div
                  aria-hidden="true"
                  className="absolute -top-8 sm:-top-12 -left-2 sm:-left-6 font-serif text-6xl sm:text-8xl text-[var(--color-maroon)]/[0.07] font-light pointer-events-none select-none group-hover:text-[var(--color-terracotta)]/[0.12] transition-colors"
                >
                  {step.num}
                </div>

                <div className="relative z-10 pt-4 border-t border-[var(--color-hairline)]">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-sans text-[11px] sm:text-xs uppercase tracking-widest text-[var(--color-terracotta)] font-semibold">
                      Phase {step.num}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-3xl text-[var(--color-maroon)] font-normal mb-1.5 sm:mb-2">
                    {step.title}
                  </h3>

                  <p className="font-serif italic text-sm sm:text-lg text-[var(--color-terracotta)] mb-3 sm:mb-4">
                    {step.tagline}
                  </p>

                  <p className="font-sans text-xs sm:text-base text-[var(--color-maroon)]/75 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
