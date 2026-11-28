"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ZoomIn, Calendar, ArrowRight, Play } from "lucide-react";
import { usePublicPortfolio } from "@/features/portfolio/hooks/usePublicPortfolio";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { Dialog } from "@/components/ui/dialog";
import { PortfolioItem } from "@/types/api";

const CATEGORIES = [
  { id: "all", label: "All Looks" },
  { id: "bridal", label: "Bridal" },
  { id: "reception", label: "Reception" },
  { id: "engagement", label: "Engagement" },
  { id: "editorial", label: "Editorial" },
];

const FALLBACK_PORTFOLIO: PortfolioItem[] = [
  {
    id: "p-1",
    title: "Regal Royal Red Bride",
    category: "bridal",
    mediaType: "image",
    publicUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
    description: "Classic crimson bridal look with royal gold cut crease, flawless HD skin, and defined traditional elegance.",
    width: 1200,
    height: 1600,
    durationSeconds: null,
    altText: "Traditional Indian bride with red lehenga and jewelry",
  },
  {
    id: "p-2",
    title: "Luminous Rose Gold Reception",
    category: "reception",
    mediaType: "image",
    publicUrl: "https://images.unsplash.com/photo-1595955793665-c7263b616428?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1595955793665-c7263b616428?auto=format&fit=crop&w=600&q=80",
    description: "Soft glass skin finish with romantic rose-gold shimmer eyes and a velvet nude lip.",
    width: 1200,
    height: 1600,
    durationSeconds: null,
    altText: "Luminous evening reception makeup with softly curled hair",
  },
  {
    id: "p-3",
    title: "Dewy Pastel Engagement",
    category: "engagement",
    mediaType: "image",
    publicUrl: "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?auto=format&fit=crop&w=600&q=80",
    description: "Effortless daytime glow tailored for pastel ensembles, featuring fluttery lashes and sun-kissed blush.",
    width: 1200,
    height: 1600,
    durationSeconds: null,
    altText: "Pastel engagement ceremony bridal glam",
  },
  {
    id: "p-4",
    title: "High Fashion Editorial Glow",
    category: "editorial",
    mediaType: "image",
    publicUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=600&q=80",
    description: "Sleek editorial artistry focusing on graphic eye accents and ultra-hydrated dewy skin.",
    width: 1200,
    height: 1600,
    durationSeconds: null,
    altText: "High fashion editorial magazine makeup shoot",
  },
  {
    id: "p-5",
    title: "Sunset Bronze Cocktail Glam",
    category: "reception",
    mediaType: "image",
    publicUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    description: "Smoky warm bronzed gaze paired with sculpted cheeks and a glossy neutral pout.",
    width: 1200,
    height: 1600,
    durationSeconds: null,
    altText: "Bronzed evening glam for wedding guests",
  },
  {
    id: "p-6",
    title: "Minimalist Modern Bride",
    category: "bridal",
    mediaType: "image",
    publicUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80",
    description: "Understated elegance designed to accentuate the bride's natural bone structure with radiant glow.",
    width: 1200,
    height: 1600,
    durationSeconds: null,
    altText: "Modern minimalist bride with soft makeup",
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const { data: remoteItems, isLoading } = usePublicPortfolio(activeCategory);

  const items = (remoteItems && remoteItems.length > 0)
    ? remoteItems
    : FALLBACK_PORTFOLIO.filter(
        (item) => activeCategory === "all" || item.category === activeCategory
      );

  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-sand)] bg-[var(--color-surface)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-rose-deep)] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[var(--color-rose)]" />
            <span>Curated Showcase</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)]">
            Portfolio Gallery
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed">
            Explore authentic transformations captured in natural and event lighting. Every photograph represents consented work created on-location with real brides and clients.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-[var(--color-rose-deep)] text-white shadow-sm"
                    : "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-line)] hover:bg-[var(--color-sand)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="aspect-[3/4] rounded-2xl w-full" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            title="No Items in this Category"
            description="We haven't uploaded looks for this category yet. Select another filter or view all looks."
            actionLabel="View All Looks"
            onAction={() => setActiveCategory("all")}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-sand)]/40 shadow-sm transition-all hover:shadow-lg"
              >
                {/* Media (Image or Video) */}
                {item.mediaType === "video" || item.mimeType?.startsWith("video/") ? (
                  <div className="relative h-full w-full bg-black/40">
                    <img
                      src={item.thumbnailUrl || item.publicUrl}
                      alt={item.altText || item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                      <div className="rounded-full bg-white/90 p-3 text-[var(--color-maroon)] shadow-lg transition-transform group-hover:scale-110">
                        <Play className="h-5 w-5 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <img
                    src={item.thumbnailUrl || item.publicUrl}
                    alt={item.altText || item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                {/* Overlay Badge & Caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="rounded-full bg-white/20 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {item.category}
                    </span>
                    <span className="rounded-full bg-white/20 p-1.5 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-bold leading-tight">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-xs text-white/80 line-clamp-2 mt-1">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox Dialog */}
        <Dialog
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          className="max-w-3xl overflow-hidden p-0"
        >
          {selectedItem && (
            <div className="flex flex-col md:flex-row">
              <div className="relative md:w-3/5 bg-black flex items-center justify-center max-h-[70vh]">
                {selectedItem.mediaType === "video" || selectedItem.mimeType?.startsWith("video/") ? (
                  <video
                    src={selectedItem.publicUrl}
                    poster={selectedItem.thumbnailUrl || undefined}
                    controls
                    autoPlay
                    className="max-h-[70vh] w-auto object-contain"
                  />
                ) : (
                  <img
                    src={selectedItem.publicUrl}
                    alt={selectedItem.altText || selectedItem.title}
                    className="max-h-[70vh] w-auto object-contain"
                  />
                )}
              </div>
              <div className="p-6 md:w-2/5 flex flex-col justify-between bg-[var(--color-surface)] text-[var(--color-ink)]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[var(--color-sand)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
                      {selectedItem.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold">
                    {selectedItem.title}
                  </h3>

                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                    {selectedItem.description || "Bespoke on-location artistry created with luxury cosmetics and personalized color palette."}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[var(--color-line)] space-y-3">
                  <Link href="/book" onClick={() => setSelectedItem(null)} className="block">
                    <Button variant="primary" className="w-full gap-2">
                      <Calendar className="h-4 w-4" />
                      Book Similar Look
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </Dialog>

        {/* Booking CTA */}
        <div className="rounded-2xl border border-[var(--color-line)] bg-gradient-to-r from-[var(--color-cream)] via-[var(--color-sand)]/50 to-[var(--color-cream)] p-8 sm:p-12 text-center space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
            Love what you see?
          </h2>
          <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-xl mx-auto">
            Each look is collaboratively tailored to enhance your individual facial architecture and wardrobe color palette.
          </p>
          <div className="pt-2">
            <Link href="/book">
              <Button size="lg" className="gap-2">
                Inquire For Your Event <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
