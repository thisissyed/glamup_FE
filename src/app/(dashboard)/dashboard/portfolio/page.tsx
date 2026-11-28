"use client";

import React, { useState } from "react";
import { Plus, ShieldCheck, Trash2, Video, Image as ImageIcon, AlertCircle, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { FormField, FormLabel } from "@/components/forms/form-field";
import { Dialog } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import {
  useAdminPortfolio,
  useCreatePortfolioItem,
  useDeletePortfolioItem,
} from "@/features/dashboard/hooks/useDashboard";
import { PortfolioItem } from "@/types/api";

export default function PortfolioManagementPage() {
  const { data: items, isLoading, isError, error } = useAdminPortfolio();
  const createMutation = useCreatePortfolioItem();
  const deleteMutation = useDeletePortfolioItem();

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("bridal");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [publicUrl, setPublicUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [previewMedia, setPreviewMedia] = useState<PortfolioItem | null>(null);

  const openModal = () => {
    setTitle("");
    setDescription("");
    setCategory("bridal");
    setMediaType("image");
    setPublicUrl("");
    setThumbnailUrl("");
    setConsentConfirmed(false);
    setConsentError(false);
    setFormError(null);
    setUploadModalOpen(true);
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!consentConfirmed) {
      setConsentError(true);
      return;
    }

    if (!title.trim() || title.trim().length < 2) {
      setFormError("Look title must be at least 2 characters.");
      return;
    }

    if (!publicUrl.trim()) {
      setFormError("Valid media URL is required.");
      return;
    }

    const mimeType = mediaType === "video" ? "video/mp4" : "image/jpeg";

    try {
      await createMutation.mutateAsync({
        title: title.trim(),
        description: description.trim() || undefined,
        category,
        mimeType,
        publicUrl: publicUrl.trim(),
        thumbnailUrl: thumbnailUrl.trim() || undefined,
        consentGiven: true,
      });

      setUploadModalOpen(false);
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : "Failed to publish media.");
    }
  };

  const handleDelete = async (item: PortfolioItem) => {
    if (confirm(`Are you sure you want to delete "${item.title}" from your portfolio?`)) {
      try {
        await deleteMutation.mutateAsync(item.id);
      } catch (err) {
        alert(err instanceof Error ? err.message : "Failed to delete media.");
      }
    }
  };

  const isSaving = createMutation.isPending;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
            Artistry Showcase
          </span>
          <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
            Portfolio Gallery Management
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
            Manage your high-resolution transformation photos and video reels. All public media requires confirmed client consent.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={openModal}
          className="gap-2 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Add Photo / Video
        </Button>
      </div>

      {/* Loading & Error States */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="aspect-[3/4] rounded-2xl w-full" />
          ))}
        </div>
      ) : isError ? (
        <div className="p-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>Error loading portfolio: {error?.message || "Please try again later."}</span>
        </div>
      ) : !items || items.length === 0 ? (
        <EmptyState
          title="No Media in Portfolio"
          description="Upload your high-resolution client transformations and editorial videos to show off your craft."
          actionLabel="Add Your First Media"
          onAction={openModal}
        />
      ) : (
        /* Items Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => {
            const isVideo = item.mediaType === "video" || item.mimeType?.startsWith("video/");

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] overflow-hidden shadow-sm flex flex-col justify-between group hover:shadow-md transition-all"
              >
                <div
                  onClick={() => setPreviewMedia(item)}
                  className="aspect-[3/4] relative bg-[var(--color-sand)]/30 overflow-hidden cursor-pointer"
                >
                  {isVideo ? (
                    <div className="relative w-full h-full bg-black/40 flex items-center justify-center">
                      {item.thumbnailUrl ? (
                        <img
                          src={item.thumbnailUrl}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <video
                          src={item.publicUrl}
                          className="h-full w-full object-cover"
                          muted
                          playsInline
                        />
                      )}
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                        <div className="rounded-full bg-white/90 p-3 text-[var(--color-maroon)] shadow-lg transition-transform group-hover:scale-110">
                          <Play className="h-5 w-5 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.publicUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="rounded-full bg-[var(--color-surface)]/90 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-rose-deep)] shadow-sm">
                      {item.category}
                    </span>
                    {isVideo && (
                      <span className="rounded-full bg-black/60 backdrop-blur-sm p-1 text-white shadow-sm">
                        <Video className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <h3 className="font-serif text-base font-bold text-[var(--color-ink)] truncate">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Consent Recorded</span>
                  </div>
                </div>

                <div className="border-t border-[var(--color-line)] p-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setPreviewMedia(item)}
                    className="text-xs text-[var(--color-terracotta)] hover:underline font-medium cursor-pointer"
                  >
                    Preview
                  </button>

                  <button
                    type="button"
                    disabled={deleteMutation.isPending}
                    onClick={() => handleDelete(item)}
                    className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload Dialog with Mandatory Consent Checkbox */}
      <Dialog
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        className="max-w-md"
      >
        <form onSubmit={handleUploadSubmit} className="space-y-5 p-6">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[var(--color-ink)]">
              Publish New Look
            </h3>
            <p className="text-xs text-[var(--color-muted)] mt-1">
              Add photos or video transformations to the public portfolio.
            </p>
          </div>

          {formError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="flex gap-4 p-1 rounded-xl bg-[var(--color-sand)]/30 border border-[var(--color-hairline)]">
            <button
              type="button"
              onClick={() => setMediaType("image")}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                mediaType === "image"
                  ? "bg-white text-[var(--color-maroon)] shadow-sm"
                  : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Photo
            </button>
            <button
              type="button"
              onClick={() => setMediaType("video")}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                mediaType === "video"
                  ? "bg-white text-[var(--color-maroon)] shadow-sm"
                  : "text-[var(--color-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              <Video className="h-3.5 w-3.5" />
              Video Reel
            </button>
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
            <FormLabel required>
              {mediaType === "video" ? "Public Video URL (MP4 / WebM)" : "Public Photo URL (JPEG / PNG / WebP)"}
            </FormLabel>
            <Input
              placeholder={mediaType === "video" ? "https://...mp4" : "https://images.unsplash.com/..."}
              value={publicUrl}
              onChange={(e) => setPublicUrl(e.target.value)}
              required
            />
          </FormField>

          {mediaType === "video" && (
            <FormField>
              <FormLabel>Video Thumbnail Poster URL (Optional)</FormLabel>
              <Input
                placeholder="https://...jpg (Poster image displayed before video plays)"
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
              />
            </FormField>
          )}

          <FormField>
            <FormLabel>Look Description</FormLabel>
            <Textarea
              placeholder="Client skin prep, eye accents, lipstick details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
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
                <strong>Mandatory Client Consent:</strong> I confirm that the client has explicitly consented to publishing their photos and videos on the public portfolio.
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
            <Button type="submit" variant="primary" disabled={isSaving}>
              {isSaving ? "Publishing..." : "Publish to Showcase"}
            </Button>
          </div>
        </form>
      </Dialog>

      {/* Media Preview Modal */}
      {previewMedia && (
        <Dialog
          isOpen={Boolean(previewMedia)}
          onClose={() => setPreviewMedia(null)}
          className="max-w-2xl overflow-hidden p-0 bg-black text-white"
        >
          <div className="relative">
            {previewMedia.mediaType === "video" || previewMedia.mimeType?.startsWith("video/") ? (
              <video
                src={previewMedia.publicUrl}
                poster={previewMedia.thumbnailUrl || undefined}
                controls
                autoPlay
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
            ) : (
              <img
                src={previewMedia.publicUrl}
                alt={previewMedia.title}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
            )}
            <div className="p-6 bg-zinc-950 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-rose-400 font-semibold">
                  {previewMedia.category}
                </span>
                <span className="text-xs text-zinc-400">
                  {previewMedia.mediaType === "video" ? "Video Reel" : "High-Res Photograph"}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-white">
                {previewMedia.title}
              </h3>
              {previewMedia.description && (
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {previewMedia.description}
                </p>
              )}
            </div>
          </div>
        </Dialog>
      )}
    </div>
  );
}
