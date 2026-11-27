"use client";

import React, { useState } from "react";
import Image from "next/image";
import { EDITORIAL_WORKS, EditorialWork } from "@/lib/works";
import { BeforeAfterLightbox } from "./BeforeAfterLightbox";
import { Reveal } from "@/components/ui/Reveal";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

type CategoryFilter = "all" | "bridal" | "editorial" | "skin";

export function WorksGallery() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [selectedWork, setSelectedWork] = useState<EditorialWork | null>(null);

  const filteredWorks =
    activeCategory === "all"
      ? EDITORIAL_WORKS
      : EDITORIAL_WORKS.filter((w) => w.category === activeCategory);

  const categoryCounts = {
    all: EDITORIAL_WORKS.length,
    bridal: EDITORIAL_WORKS.filter((w) => w.category === "bridal").length,
    editorial: EDITORIAL_WORKS.filter((w) => w.category === "editorial").length,
    skin: EDITORIAL_WORKS.filter((w) => w.category === "skin").length,
  };

  return (
    <section id="works" className="py-24 md:py-36 border-b border-[var(--color-hairline)]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <Reveal>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-[1px] w-6 bg-[var(--color-terracotta)]" />
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
                Portfolio of Craft
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-[var(--color-maroon)] leading-[1.05]">
              Selected Works & <br />
              <span className="italic font-normal text-[var(--color-terracotta)]">
                Transformations
              </span>
            </h2>
          </Reveal>

          {/* Filter Pills with Counts */}
          <div className="flex flex-wrap gap-2.5">
            {(
              [
                { id: "all", label: "All Looks" },
                { id: "bridal", label: "Bridal Couture" },
                { id: "editorial", label: "Editorial & Runway" },
                { id: "skin", label: "Skin & Focus" },
              ] as const
            ).map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveCategory(filter.id)}
                className={`rounded-full px-5 py-2 font-sans text-xs uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer ${
                  activeCategory === filter.id
                    ? "bg-[var(--color-maroon)] text-[var(--color-alabaster)] shadow-sm"
                    : "bg-[var(--color-sand)]/60 text-[var(--color-maroon)]/80 hover:bg-[var(--color-sand)]"
                }`}
              >
                <span>{filter.label}</span>
                <span className="ml-2 text-[10px] opacity-70">
                  ({categoryCounts[filter.id]})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Free-Flow Asymmetric Masonry */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 items-start"
        >
          <AnimatePresence>
            {filteredWorks.map((work) => {
              // Frame geometry styling
              const frameClass =
                work.frameStyle === "arch"
                  ? "rounded-t-[8rem] sm:rounded-t-[10rem]"
                  : work.frameStyle === "organic-diagonal"
                  ? "rounded-tr-[4rem] rounded-bl-[4rem]"
                  : "rounded-2xl";

              return (
                <motion.div
                  key={work.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative cursor-pointer"
                  onClick={() => setSelectedWork(work)}
                  data-cursor="pointer"
                >
                  {/* Image Frame */}
                  <div
                    className={`relative w-full aspect-[4/5] overflow-hidden bg-[var(--color-sand)] border border-[var(--color-hairline)] shadow-sm ${frameClass}`}
                  >
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      placeholder="blur"
                      blurDataURL={work.blurDataURL}
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-maroon)]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Desktop Hover Floating Glass Pill */}
                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 hidden md:block">
                      <div className="bg-[var(--color-alabaster)]/90 backdrop-blur-md rounded-2xl p-4 border border-[var(--color-hairline)] text-[var(--color-maroon)] shadow-lg">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-serif text-base font-medium">
                            {work.title}
                          </p>
                          <span className="text-[10px] uppercase tracking-wider text-[var(--color-terracotta)] font-medium">
                            Compare Before & After ✦
                          </span>
                        </div>
                        <p className="font-sans text-xs text-[var(--color-maroon)]/70 font-light truncate">
                          {work.client} · {work.finish}
                        </p>
                      </div>
                    </div>

                    {/* Corner Tap Hint for Mobile */}
                    <div className="absolute top-4 right-4 md:hidden bg-[var(--color-alabaster)]/80 backdrop-blur-sm p-1.5 rounded-full text-[var(--color-maroon)]">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  {/* Mobile Caption beneath card */}
                  <div className="mt-4 md:hidden px-1">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-serif text-lg text-[var(--color-maroon)] font-medium">
                        {work.title}
                      </h3>
                      <span className="text-[10px] uppercase tracking-wider text-[var(--color-terracotta)]">
                        Tap to compare
                      </span>
                    </div>
                    <p className="font-sans text-xs text-[var(--color-maroon)]/70 font-light">
                      {work.client} · {work.finish}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Before / After Lightbox Modal */}
      <BeforeAfterLightbox
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
      />
    </section>
  );
}
