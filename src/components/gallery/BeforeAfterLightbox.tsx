"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { EditorialWork } from "@/lib/works";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { X, ArrowLeft, ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GlowingCTAButton } from "@/components/ui/button";

interface BeforeAfterLightboxProps {
  work: EditorialWork | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function BeforeAfterLightbox({
  work,
  onClose,
  onPrev,
  onNext,
}: BeforeAfterLightboxProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const [prevWorkId, setPrevWorkId] = useState(work?.id);
  const containerRef = useRef<HTMLDivElement>(null);
  const { openDrawer } = useBookingDrawer();

  // Reset slider position when work changes
  if (work?.id !== prevWorkId) {
    setPrevWorkId(work?.id);
    setSliderPosition(50);
  }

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
  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (relativeX / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handlePointerMove = useCallback(
    (e: PointerEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    },
    [isDragging, updatePosition]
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

  // Tap directly on image to move slider
  const handleContainerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  if (!work) return null;

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-maroon)]/95 backdrop-blur-xl p-3 sm:p-6 md:p-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={`${work.title} Before & After Lightbox`}
      >
        {/* Navigation Carousel Buttons for quick swipe/switching */}
        {onPrev && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="fixed left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-[var(--color-alabaster)]/15 text-[var(--color-alabaster)] hover:bg-[var(--color-alabaster)]/25 backdrop-blur-md transition-all cursor-pointer shadow-lg active:scale-95"
            aria-label="Previous transformation"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        )}

        {onNext && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="fixed right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full bg-[var(--color-alabaster)]/15 text-[var(--color-alabaster)] hover:bg-[var(--color-alabaster)]/25 backdrop-blur-md transition-all cursor-pointer shadow-lg active:scale-95"
            aria-label="Next transformation"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        )}

        {/* Close Button */}
        <button
          onClick={onClose}
          className="fixed top-4 right-4 sm:top-6 sm:right-6 z-30 p-2.5 rounded-full bg-[var(--color-alabaster)]/15 text-[var(--color-alabaster)] hover:bg-[var(--color-alabaster)]/25 backdrop-blur-md transition-all cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="h-5 w-5 sm:h-6 sm:w-6" />
        </button>

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl lg:max-w-5xl bg-[var(--color-alabaster)] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-hairline)] grid grid-cols-1 lg:grid-cols-12 my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Left: Interactive Before/After Comparison Slider */}
          <div className="lg:col-span-7 bg-[var(--color-sand)] relative select-none flex items-center justify-center p-3 sm:p-6">
            <div
              ref={containerRef}
              className="relative w-full aspect-[4/5] max-h-[60vh] lg:max-h-none rounded-xl sm:rounded-2xl overflow-hidden shadow-inner cursor-ew-resize touch-none"
              onPointerDown={handleContainerPointerDown}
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

              {/* Slider Divider Bar & Handle with Ambient Pulse */}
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
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-9 w-9 sm:h-11 sm:w-11 rounded-full bg-[var(--color-alabaster)] text-[var(--color-maroon)] shadow-[var(--shadow-glow-md)] flex items-center justify-center border-2 border-[var(--color-terracotta)]/40 pointer-events-auto cursor-grab active:cursor-grabbing focus:ring-2 focus:ring-[var(--color-maroon)] animate-pulse"
                >
                  <div className="flex items-center gap-0.5 text-[9px] sm:text-[10px]">
                    <ArrowLeft className="h-3 w-3 text-[var(--color-maroon)]" />
                    <ArrowRight className="h-3 w-3 text-[var(--color-maroon)]" />
                  </div>
                </div>
              </div>

              {/* Badges: Before / After Indicators */}
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-[var(--color-maroon)]/85 text-[var(--color-alabaster)] px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-sans uppercase tracking-widest backdrop-blur-sm pointer-events-none border border-white/10">
                Bare Skin
              </div>
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-[var(--color-maroon)]/85 text-[var(--color-alabaster)] px-2.5 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-sans uppercase tracking-widest backdrop-blur-sm pointer-events-none border border-white/10">
                Atelier Finish
              </div>

              {/* Drag instruction overlay for mobile */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-[var(--color-alabaster)]/90 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-sans uppercase tracking-wider text-[var(--color-maroon)] font-medium shadow-sm pointer-events-none sm:hidden">
                Drag or tap to slide
              </div>
            </div>
          </div>

          {/* Right: Look Breakdown & Action */}
          <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 flex flex-col justify-between text-[var(--color-maroon)]">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[var(--color-terracotta)] text-[10px] sm:text-xs font-sans uppercase tracking-[0.2em] mb-2 sm:mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{work.category.toUpperCase()} ARTISTRY</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal leading-tight mb-2 sm:mb-4">
                {work.title}
              </h3>

              <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/75 leading-relaxed mb-4 sm:mb-6 font-light">
                {work.description}
              </p>

              {/* Spec Details Grid */}
              <div className="space-y-2.5 sm:space-y-3.5 pt-3 sm:pt-4 border-t border-[var(--color-hairline)] text-xs font-sans">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--color-maroon)]/60 uppercase tracking-wider text-[11px]">
                    Client / Muse
                  </span>
                  <span className="font-medium">{work.client}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--color-maroon)]/60 uppercase tracking-wider text-[11px]">
                    Occasion / Campaign
                  </span>
                  <span className="font-medium">{work.campaign}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--color-maroon)]/60 uppercase tracking-wider text-[11px]">
                    Complexion Finish
                  </span>
                  <span className="font-medium text-[var(--color-terracotta)]">
                    {work.finish}
                  </span>
                </div>
              </div>
            </div>

            {/* Action CTA with Glowing Premium Gradient */}
            <div className="pt-6 border-t border-[var(--color-hairline)] mt-6 space-y-2.5">
              <GlowingCTAButton
                onClick={() => {
                  onClose();
                  openDrawer(
                    work.category === "bridal" ? "bridal-couture" : "engagement-glam"
                  );
                }}
                size="md"
                className="w-full text-center"
              >
                <span>Book a Look Like This</span>
                <Sparkles className="h-3.5 w-3.5" />
              </GlowingCTAButton>
              <p className="text-center text-[9px] sm:text-[10px] uppercase tracking-wider text-[var(--color-maroon)]/50">
                Customized to your facial undertones & event lighting
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
