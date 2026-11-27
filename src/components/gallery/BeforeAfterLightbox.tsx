"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { EditorialWork } from "@/lib/works";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { X, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BeforeAfterLightboxProps {
  work: EditorialWork | null;
  onClose: () => void;
}

export function BeforeAfterLightbox({
  work,
  onClose,
}: BeforeAfterLightboxProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { openDrawer } = useBookingDrawer();

  // Handle keyboard events (Escape to close, Left/Right for slider)
  useEffect(() => {
    if (!work) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        setSliderPosition((prev) => Math.max(0, prev - 5));
      } else if (e.key === "ArrowRight") {
        setSliderPosition((prev) => Math.min(100, prev + 5));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [work, onClose]);

  // Pointer drag logic
  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const clientX = e.clientX;
      const relativeX = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (relativeX / rect.width) * 100));
      setSliderPosition(percentage);
    },
    [isDragging]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
    }
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging, handlePointerMove, handlePointerUp]);

  if (!work) return null;

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-maroon)]/95 backdrop-blur-xl p-4 sm:p-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={`${work.title} Before & After Lightbox`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-30 p-2.5 rounded-full bg-[var(--color-alabaster)]/10 text-[var(--color-alabaster)] hover:bg-[var(--color-alabaster)]/20 transition-all cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-5xl bg-[var(--color-alabaster)] rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-hairline)] grid grid-cols-1 lg:grid-cols-12 my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Left: Interactive Before/After Comparison Slider */}
          <div className="lg:col-span-7 bg-[var(--color-sand)] relative select-none flex items-center justify-center p-4 sm:p-6">
            <div
              ref={containerRef}
              className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-inner cursor-ew-resize touch-none"
              onPointerDown={() => setIsDragging(true)}
            >
              {/* After Image (Full Background) */}
              <Image
                src={work.image}
                alt={`${work.title} - After Look`}
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover pointer-events-none select-none"
                priority
              />

              {/* Before Image (Revealed via Clip-Path) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none select-none"
                style={{
                  clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                }}
              >
                <Image
                  src={work.beforeImage}
                  alt={`${work.title} - Before Look`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover pointer-events-none select-none"
                  priority
                />
              </div>

              {/* Slider Divider Bar & Handle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-[var(--color-alabaster)] shadow-md pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div
                  role="slider"
                  aria-label="Before and after comparison slider"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(sliderPosition)}
                  tabIndex={0}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-[var(--color-alabaster)] text-[var(--color-maroon)] shadow-lg flex items-center justify-center border border-[var(--color-hairline)] pointer-events-auto cursor-grab active:cursor-grabbing focus:ring-2 focus:ring-[var(--color-maroon)]"
                >
                  <div className="flex items-center gap-0.5 text-[10px]">
                    <ArrowLeft className="h-3 w-3 text-[var(--color-maroon)]" />
                    <ArrowRight className="h-3 w-3 text-[var(--color-maroon)]" />
                  </div>
                </div>
              </div>

              {/* Badges: Before / After Indicators */}
              <div className="absolute bottom-4 left-4 bg-[var(--color-maroon)]/80 text-[var(--color-alabaster)] px-3 py-1 rounded-full text-[10px] font-sans uppercase tracking-widest backdrop-blur-sm pointer-events-none">
                Bare Skin
              </div>
              <div className="absolute bottom-4 right-4 bg-[var(--color-maroon)]/80 text-[var(--color-alabaster)] px-3 py-1 rounded-full text-[10px] font-sans uppercase tracking-widest backdrop-blur-sm pointer-events-none">
                Atelier Finish
              </div>
            </div>
          </div>

          {/* Right: Look Breakdown & Action */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between text-[var(--color-maroon)]">
            <div>
              <div className="inline-flex items-center gap-2 text-[var(--color-terracotta)] text-xs font-sans uppercase tracking-[0.2em] mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{work.category.toUpperCase()} ARTISTRY</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-normal leading-tight mb-4">
                {work.title}
              </h3>

              <p className="font-sans text-sm text-[var(--color-maroon)]/75 leading-relaxed mb-6 font-light">
                {work.description}
              </p>

              {/* Spec Details Grid */}
              <div className="space-y-3.5 pt-4 border-t border-[var(--color-hairline)] text-xs font-sans">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--color-maroon)]/60 uppercase tracking-wider">
                    Client / Muse
                  </span>
                  <span className="font-medium">{work.client}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--color-maroon)]/60 uppercase tracking-wider">
                    Occasion / Campaign
                  </span>
                  <span className="font-medium">{work.campaign}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--color-maroon)]/60 uppercase tracking-wider">
                    Complexion Finish
                  </span>
                  <span className="font-medium text-[var(--color-terracotta)]">
                    {work.finish}
                  </span>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-8 border-t border-[var(--color-hairline)] mt-8 space-y-3">
              <button
                onClick={() => {
                  onClose();
                  openDrawer(
                    work.category === "bridal" ? "bridal-couture" : "engagement-glam"
                  );
                }}
                className="w-full rounded-full bg-[var(--color-maroon)] py-3.5 text-center font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-alabaster)] hover:bg-[var(--color-terracotta)] transition-all shadow-sm cursor-pointer active:scale-95"
              >
                Book a Look Like This
              </button>
              <p className="text-center text-[10px] uppercase tracking-wider text-[var(--color-maroon)]/50">
                Customized to your facial undertones & lighting
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
