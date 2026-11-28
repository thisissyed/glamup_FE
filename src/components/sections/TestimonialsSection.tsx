"use client";

import React, { useState, useEffect, useRef } from "react";
import { TESTIMONIALS, STUDIO_METRICS } from "@/lib/testimonials";
import { Reveal } from "@/components/ui/Reveal";
import { motion, AnimatePresence, useReducedMotion, PanInfo } from "motion/react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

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

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 50 || info.velocity.x > 300) {
      handlePrev();
    } else if (info.offset.x < -50 || info.velocity.x < -300) {
      handleNext();
    }
  };

  return (
    <section id="accolades" className="py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        <Reveal>
          {/* Monolithic Deep Maroon Canvas with Large Organic Corners */}
          <div
            className="bg-[var(--color-maroon)] text-[var(--color-alabaster)] rounded-[2rem] sm:rounded-[3.5rem] p-6 sm:p-14 lg:p-20 relative overflow-hidden shadow-2xl"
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
              <Quote className="h-64 w-64 sm:h-80 sm:w-80" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-6 sm:mb-8">
                <span className="font-sans text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[var(--color-sand)] font-medium">
                  Client Reflections & Press
                </span>
              </div>

              {/* Quotes Cross-Fade Rotator with Touch Swipe Support */}
              <div
                className="min-h-[240px] xs:min-h-[210px] sm:min-h-[180px] flex items-center justify-center mb-8 sm:mb-10 w-full touch-pan-y"
                aria-live="polite"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    drag={shouldReduceMotion ? false : "x"}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={handleDragEnd}
                    className="space-y-4 sm:space-y-6 w-full cursor-grab active:cursor-grabbing select-none"
                  >
                    <blockquote className="font-serif text-xl xs:text-2xl sm:text-3xl lg:text-4xl font-normal leading-snug tracking-tight text-[var(--color-alabaster)] px-2 sm:px-6">
                      &ldquo;{activeTestimonial.quote}&rdquo;
                    </blockquote>

                    <div className="pt-2">
                      <p className="font-serif text-base sm:text-lg font-medium text-[var(--color-sand)]">
                        {activeTestimonial.author}
                      </p>
                      <p className="font-sans text-[10px] sm:text-xs uppercase tracking-widest text-[var(--color-alabaster)]/60">
                        {activeTestimonial.role} · {activeTestimonial.location}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Swipe / Navigation Controls */}
              <div className="flex items-center justify-center gap-4 sm:gap-6 mb-12 sm:mb-16">
                <button
                  onClick={handlePrev}
                  className="p-2 rounded-full bg-[var(--color-alabaster)]/10 text-[var(--color-alabaster)] hover:bg-[var(--color-alabaster)]/20 transition-all cursor-pointer active:scale-95"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Dot Indicators */}
                <div className="flex items-center gap-2 sm:gap-3">
                  {TESTIMONIALS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        currentIndex === idx
                          ? "w-7 sm:w-8 bg-[var(--color-sand)]"
                          : "w-2 bg-[var(--color-alabaster)]/20 hover:bg-[var(--color-alabaster)]/40"
                      }`}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="p-2 rounded-full bg-[var(--color-alabaster)]/10 text-[var(--color-alabaster)] hover:bg-[var(--color-alabaster)]/20 transition-all cursor-pointer active:scale-95"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Mobile swipe hint */}
              <p className="sm:hidden text-[10px] uppercase tracking-widest text-[var(--color-alabaster)]/40 mb-8 -mt-6">
                Swipe left / right for more reflections
              </p>

              {/* Studio Metrics Grid */}
              <div className="w-full pt-8 sm:pt-12 border-t border-[var(--color-alabaster)]/15 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                {STUDIO_METRICS.map((metric, idx) => (
                  <div key={idx} className="space-y-1 p-2">
                    <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[var(--color-sand)]">
                      {metric.value}
                    </p>
                    <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--color-alabaster)]/70">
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
