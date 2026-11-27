"use client";

import React, { useState, useEffect, useRef } from "react";
import { TESTIMONIALS, STUDIO_METRICS } from "@/lib/testimonials";
import { Reveal } from "@/components/ui/Reveal";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Quote } from "lucide-react";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, shouldReduceMotion]);

  const activeTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section id="accolades" className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <Reveal>
          {/* Monolithic Deep Maroon Canvas with Large Organic Corners */}
          <div
            className="bg-[var(--color-maroon)] text-[var(--color-alabaster)] rounded-[2.5rem] sm:rounded-[3.5rem] p-8 sm:p-14 lg:p-20 relative overflow-hidden shadow-xl"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            {/* Ambient Background Graphic */}
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 text-[var(--color-alabaster)]/[0.04] pointer-events-none select-none"
            >
              <Quote className="h-80 w-80" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-sand)] font-medium">
                  Client Reflections & Press
                </span>
              </div>

              {/* Quotes Cross-Fade Rotator */}
              <div
                className="min-h-[220px] sm:min-h-[180px] flex items-center justify-center mb-10 w-full"
                aria-live="polite"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-6"
                  >
                    <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal leading-snug tracking-tight text-[var(--color-alabaster)]">
                      &ldquo;{activeTestimonial.quote}&rdquo;
                    </blockquote>

                    <div className="pt-2">
                      <p className="font-serif text-lg font-medium text-[var(--color-sand)]">
                        {activeTestimonial.author}
                      </p>
                      <p className="font-sans text-xs uppercase tracking-widest text-[var(--color-alabaster)]/60">
                        {activeTestimonial.role} · {activeTestimonial.location}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Rotator Dot Indicators */}
              <div className="flex items-center gap-3 mb-16">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === idx
                        ? "w-8 bg-[var(--color-sand)]"
                        : "w-2 bg-[var(--color-alabaster)]/20 hover:bg-[var(--color-alabaster)]/40"
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Studio Metrics Grid */}
              <div className="w-full pt-12 border-t border-[var(--color-alabaster)]/15 grid grid-cols-2 md:grid-cols-4 gap-8">
                {STUDIO_METRICS.map((metric, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[var(--color-sand)]">
                      {metric.value}
                    </p>
                    <p className="font-sans text-[11px] uppercase tracking-wider text-[var(--color-alabaster)]/70">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
