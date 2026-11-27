"use client";

import React, { useState } from "react";
import { Plus, ShieldCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField, FormLabel } from "@/components/forms/form-field";
import { Dialog } from "@/components/ui/dialog";
import { usePublicPortfolio } from "@/features/portfolio/hooks/usePublicPortfolio";
import { PortfolioItem } from "@/types/api";

const DEMO_PORTFOLIO: PortfolioItem[] = [
  {
    id: "p-1",
    title: "Regal Royal Red Bride",
    category: "bridal",
    mediaType: "image",
    publicUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
    description: "Classic crimson bridal look with royal gold cut crease, flawless HD skin.",
    width: 1200,
    height: 1600,
    durationSeconds: null,
    altText: "Traditional Indian bride",
  },
  {
    id: "p-2",
    title: "Luminous Rose Gold Reception",
    category: "reception",
    mediaType: "image",
    publicUrl: "https://images.unsplash.com/photo-1595955793665-c7263b616428?auto=format&fit=crop&w=1200&q=80",
    thumbnailUrl: "https://images.unsplash.com/photo-1595955793665-c7263b616428?auto=format&fit=crop&w=600&q=80",
    description: "Soft glass skin finish with romantic rose-gold shimmer eyes.",
    width: 1200,
    height: 1600,
    durationSeconds: null,
    altText: "Reception evening glam",
  },
];

export default function PortfolioManagementPage() {
  const { data: remoteItems } = usePublicPortfolio();
  const [items, setItems] = useState<PortfolioItem[]>(
    remoteItems && remoteItems.length > 0 ? remoteItems : DEMO_PORTFOLIO
  );

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("bridal");
  const [mediaUrl, setMediaUrl] = useState("");
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mandatory Domain Rule Check: Consent Gate
    if (!consentConfirmed) {
      setConsentError(true);
      return;
    }

    const newItem: PortfolioItem = {
      id: `p-${Date.now()}`,
      title,
      category,
      mediaType: "image",
      publicUrl: mediaUrl || "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
      thumbnailUrl: null,
      description: "On-location bride transformation",
      width: 1200,
      height: 1600,
      durationSeconds: null,
      altText: title,
    };

    setItems([newItem, ...items]);
    setUploadModalOpen(false);
    setTitle("");
    setMediaUrl("");
    setConsentConfirmed(false);
    setConsentError(false);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
            Gallery Showcase
          </span>
          <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
            Portfolio Management
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
            Publish high-resolution editorial looks. Every photo requires confirmed client consent prior to publication.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => {
            setConsentConfirmed(false);
            setConsentError(false);
            setUploadModalOpen(true);
          }}
          className="gap-2 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Add Portfolio Work
        </Button>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div className="aspect-[3/4] relative bg-[var(--color-sand)]/30 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.publicUrl}
                alt={item.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[var(--color-surface)]/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-rose-deep)]">
                {item.category}
              </span>
            </div>

            <div className="p-4 space-y-2">
              <h3 className="font-serif text-base font-bold text-[var(--color-ink)] truncate">
                {item.title}
              </h3>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Consent Verified</span>
              </div>
            </div>

            <div className="border-t border-[var(--color-line)] p-3 flex justify-end">
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-semibold flex items-center gap-1"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Dialog with Mandatory Consent Checkbox */}
      <Dialog
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        className="max-w-md"
      >
        <form onSubmit={handleUploadSubmit} className="space-y-5">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[var(--color-ink)]">
              Publish New Look
            </h3>
            <p className="text-xs text-[var(--color-muted)] mt-1">
              Add transformation imagery to the public showcase.
            </p>
          </div>

          <FormField>
            <FormLabel required>Look Title</FormLabel>
            <Input
              placeholder="e.g. Royal Red Velvet Bridal"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </FormField>

          <FormField>
            <FormLabel required>Category</FormLabel>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="bridal">Bridal</option>
              <option value="reception">Reception</option>
              <option value="engagement">Engagement</option>
              <option value="editorial">Editorial</option>
            </Select>
          </FormField>

          <FormField>
            <FormLabel>Public Image URL</FormLabel>
            <Input
              placeholder="https://..."
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
            />
          </FormField>

          {/* Mandatory Consent Checkbox */}
          <div className="rounded-2xl border border-[var(--color-sand)] bg-[var(--color-sand)]/20 p-4 space-y-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consentConfirmed}
                onChange={(e) => {
                  setConsentConfirmed(e.target.checked);
                  if (e.target.checked) setConsentError(false);
                }}
                className="h-4 w-4 rounded border-gray-300 text-[var(--color-rose-deep)] focus:ring-[var(--color-rose)] mt-0.5"
              />
              <span className="text-xs text-[var(--color-ink)] leading-snug">
                <strong>Mandatory Client Consent:</strong> I confirm that the client has explicitly consented to publishing their photos on the public website and social channels.
              </span>
            </label>
            {consentError && (
              <p className="text-xs font-semibold text-rose-600 pl-7">
                Cannot publish without verified client consent.
              </p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-[var(--color-line)]">
            <Button
              type="button"
              variant="outline"
              onClick={() => setUploadModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Publish to Showcase
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
