"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Instagram, Sparkles, X, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { usePublicReels } from "@/features/reels/hooks/usePublicReels";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { FeaturedReel } from "@/types/api";

const FALLBACK_REEL: FeaturedReel = {
  id: "fallback-reel",
  title: "The Royal Crimson Glass Skin Reveal",
  lookCategory: "Bridal Artistry",
  instagramUrl: "https://www.instagram.com/reel/C7x9zQ4Sxyz/",
  thumbnailUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1080&q=80",
  videoPreviewUrl: "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-in-a-traditional-indian-dress-41551-large.mp4",
  viewCountRaw: 2400000,
  viewCountDisplay: "2.4M",
  audioTitle: "Backstage Acoustic · Trending Audio",
  captionSnippet: "Bespoke on-location crimson bridal transformation in soft sunset twilight. Enhanced with lightweight veil draping and diamond finish skin.",
  displayOrder: 1,
  isFeatured: true,
  isActive: true,
};

export function ReelSpotlightCard() {
  const { data: remoteReels } = usePublicReels();
  const { openDrawer } = useBookingDrawer();

  const [activeModalReel, setActiveModalReel] = useState<FeaturedReel | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Pick first active featured reel
  const featuredReel = (remoteReels && remoteReels.length > 0)
    ? remoteReels.find((r) => r.isActive !== false) || remoteReels[0]
    : FALLBACK_REEL;

  if (!featuredReel) return null;

  return (
    <>
      {/* ------------------------------------------------------------- */}
      {/* EDITORIAL IN-MOTION SPOTLIGHT SECTION                         */}
      {/* ------------------------------------------------------------- */}
      <section className="relative py-20 sm:py-28 px-5 sm:px-6 md:px-12 bg-gradient-to-b from-transparent via-[var(--color-sand)]/30 to-transparent">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--color-hairline)]">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-terracotta)]" />
                <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
                  Artistry In Motion · The Viral Archive
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-maroon)] tracking-tight leading-tight">
                Live Transformations & Backstage Moments
              </h2>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/70 max-w-md font-light leading-relaxed">
              Unfiltered, authentic bridal radiance captured under real venue lighting and 4K camera lenses.
            </p>
          </div>

          {/* Luxury Editorial Presentation Split Card */}
          <div className="rounded-[36px] border border-[var(--color-hairline)] bg-[var(--color-alabaster)] p-6 sm:p-10 md:p-12 shadow-[0_25px_60px_-15px_rgba(74,14,23,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              
              {/* Left Column: Editorial Details & Viral Metric */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-8 order-2 lg:order-1">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[var(--color-sand)] px-3.5 py-1 text-[11px] font-sans font-bold uppercase tracking-[0.2em] text-[var(--color-terracotta)]">
                    {featuredReel.lookCategory}
                  </span>
                  
                  {/* Soundwave Bars Indicator */}
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-sand)]/70 text-[var(--color-maroon)]">
                    <div className="flex items-end gap-0.5 h-3">
                      <motion.span
                        animate={{ height: ["40%", "100%", "40%"] }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                        className="w-[2px] bg-[var(--color-maroon)] rounded-full"
                      />
                      <motion.span
                        animate={{ height: ["80%", "30%", "80%"] }}
                        transition={{ repeat: Infinity, duration: 0.9, ease: "easeInOut" }}
                        className="w-[2px] bg-[var(--color-terracotta)] rounded-full"
                      />
                      <motion.span
                        animate={{ height: ["50%", "100%", "50%"] }}
                        transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }}
                        className="w-[2px] bg-[var(--color-maroon)] rounded-full"
                      />
                    </div>
                    <span className="font-sans text-[10px] tracking-wider uppercase text-[var(--color-maroon)]/80">
                      {featuredReel.audioTitle || "Backstage Audio"}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[var(--color-maroon)] leading-snug">
                    {featuredReel.title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-[var(--color-maroon)]/75 font-light leading-relaxed">
                    {featuredReel.captionSnippet ||
                      "Bespoke on-location bridal transformation in soft sunset twilight. Enhanced with lightweight veil draping and signature dewy finish."}
                  </p>
                </div>

                {/* Big Metric Box */}
                <div className="inline-flex flex-col sm:flex-row items-start sm:items-baseline gap-2 sm:gap-4 p-5 rounded-2xl bg-[var(--color-sand)]/40 border border-[var(--color-hairline)]">
                  <span className="font-serif text-5xl sm:text-6xl font-normal text-[var(--color-maroon)] tracking-tight">
                    {featuredReel.viewCountDisplay}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-sans text-xs uppercase tracking-[0.2em] font-semibold text-[var(--color-terracotta)]">
                      Instagram Reel Views
                    </span>
                    <span className="font-sans text-xs text-[var(--color-maroon)]/60 font-light">
                      Organic audience engagement across high-fashion bridal reels
                    </span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveModalReel(featuredReel)}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[var(--color-maroon)] px-6 py-3.5 text-xs font-sans font-semibold uppercase tracking-wider text-white shadow-md hover:bg-[var(--color-maroon)]/90 transition-all cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Watch Full Reel Preview</span>
                  </button>

                  <a
                    href={featuredReel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--color-hairline)] bg-white px-5 py-3.5 text-xs font-sans font-medium text-[var(--color-maroon)] hover:bg-[var(--color-sand)]/30 transition-colors"
                  >
                    <Instagram className="h-4 w-4 text-[var(--color-terracotta)]" />
                    <span>View on Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => openDrawer()}
                    className="text-xs font-sans font-semibold text-[var(--color-terracotta)] hover:underline ml-2 cursor-pointer"
                  >
                    Inquire This Look →
                  </button>
                </div>
              </div>

              {/* Right Column: Arch Video Thumbnail */}
              <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
                <div
                  onClick={() => setActiveModalReel(featuredReel)}
                  className="relative w-full max-w-[340px] aspect-[9/14] rounded-[999px_999px_32px_32px] overflow-hidden cursor-pointer group bg-black/10 border-2 border-[var(--color-hairline)] shadow-[0_20px_50px_-15px_rgba(74,14,23,0.18)]"
                >
                  <img
                    src={featuredReel.thumbnailUrl}
                    alt={featuredReel.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Editorial Warm Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-maroon)]/90 via-black/20 to-transparent opacity-85 group-hover:opacity-75 transition-opacity" />

                  {/* Center Magnetic Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="rounded-full bg-white/95 backdrop-blur-md px-5 py-3 text-[var(--color-maroon)] shadow-2xl flex items-center gap-2.5 transform transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                      <span className="font-sans text-xs font-semibold tracking-wider uppercase">
                        Play Reel
                      </span>
                    </div>
                  </div>

                  {/* Top Category Badge */}
                  <div className="absolute top-5 left-5">
                    <span className="rounded-full bg-black/50 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {featuredReel.lookCategory}
                    </span>
                  </div>

                  {/* Bottom Counter Overlay */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-4xl sm:text-5xl font-normal drop-shadow-md">
                        {featuredReel.viewCountDisplay}
                      </span>
                      <span className="font-sans text-[11px] uppercase tracking-widest text-white/80 font-medium">
                        Reel Views
                      </span>
                    </div>
                    <p className="font-serif text-sm italic text-white/90 mt-1 line-clamp-1">
                      &ldquo;{featuredReel.title}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* CINEMATIC VIDEO PREVIEW LIGHTBOX MODAL                        */}
      {/* ------------------------------------------------------------- */}
      <AnimatePresence>
        {activeModalReel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalReel(null)}
              className="absolute inset-0 bg-[var(--color-maroon)]/90 backdrop-blur-xl"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-4xl rounded-[32px] overflow-hidden bg-black text-white shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveModalReel(null)}
                className="absolute top-4 right-4 z-20 rounded-full bg-black/60 backdrop-blur-md p-2 text-white/80 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Video Player Column */}
              <div className="relative md:w-1/2 aspect-[9/16] md:aspect-auto bg-black flex items-center justify-center">
                {activeModalReel.videoPreviewUrl ? (
                  <video
                    src={activeModalReel.videoPreviewUrl}
                    poster={activeModalReel.thumbnailUrl}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover max-h-[75vh]"
                  />
                ) : (
                  <img
                    src={activeModalReel.thumbnailUrl}
                    alt={activeModalReel.title}
                    className="w-full h-full object-cover max-h-[75vh]"
                  />
                )}

                {/* Sound Mute Toggle */}
                {activeModalReel.videoPreviewUrl && (
                  <button
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    className="absolute bottom-4 left-4 rounded-full bg-black/60 backdrop-blur-md p-2 text-white/90 hover:text-white"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                )}
              </div>

              {/* Editorial Details Column */}
              <div className="md:w-1/2 p-8 flex flex-col justify-between bg-zinc-950 space-y-6 overflow-y-auto">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[var(--color-terracotta)]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[var(--color-terracotta)]">
                      {activeModalReel.lookCategory}
                    </span>
                    {activeModalReel.audioTitle && (
                      <span className="text-[11px] text-zinc-400 truncate">
                        ♫ {activeModalReel.audioTitle}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-3xl font-normal text-white leading-tight">
                    {activeModalReel.title}
                  </h3>

                  {/* Big Metric Display */}
                  <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">
                      Verified Virality
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-4xl font-bold text-amber-200">
                        {activeModalReel.viewCountDisplay}
                      </span>
                      <span className="text-xs uppercase tracking-wider text-zinc-400">
                        Instagram Views
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed font-light">
                    {activeModalReel.captionSnippet ||
                      "Every wedding transformation is uniquely customized to enhance natural bone structure, attire hue, and lighting conditions."}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-zinc-800">
                  <a
                    href={activeModalReel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-amber-600 text-white font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:opacity-95 transition-opacity"
                  >
                    <Instagram className="h-4 w-4" />
                    Open Original Reel on Instagram
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveModalReel(null);
                      openDrawer();
                    }}
                    className="w-full py-3.5 rounded-full border border-zinc-700 bg-transparent text-white font-sans text-xs font-bold uppercase tracking-wider hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    Inquire About This Look
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
