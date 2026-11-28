"use client";

import React, { useState } from "react";
import { Plus, Video, ExternalLink, Power, Trash2, Edit2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormLabel } from "@/components/forms/form-field";
import { Dialog } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import {
  useAdminReels,
  useCreateReel,
  useUpdateReel,
  useToggleReelActive,
  useDeleteReel,
} from "@/features/dashboard/hooks/useDashboard";
import { FeaturedReel } from "@/types/api";

export default function ReelsManagementPage() {
  const { data: reels, isLoading, isError, error } = useAdminReels();
  const createMutation = useCreateReel();
  const updateMutation = useUpdateReel();
  const toggleMutation = useToggleReelActive();
  const deleteMutation = useDeleteReel();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingReel, setEditingReel] = useState<FeaturedReel | null>(null);

  // Form inputs
  const [title, setTitle] = useState("");
  const [lookCategory, setLookCategory] = useState("Bridal Artistry");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [videoPreviewUrl, setVideoPreviewUrl] = useState("");
  const [viewCountDisplay, setViewCountDisplay] = useState("2.4M");
  const [audioTitle, setAudioTitle] = useState("Backstage Acoustic · Trending Audio");
  const [captionSnippet, setCaptionSnippet] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const openCreateModal = () => {
    setEditingReel(null);
    setTitle("");
    setLookCategory("Bridal Artistry");
    setInstagramUrl("");
    setThumbnailUrl("");
    setVideoPreviewUrl("");
    setViewCountDisplay("2.4M");
    setAudioTitle("Backstage Acoustic · Trending Audio");
    setCaptionSnippet("");
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (reel: FeaturedReel) => {
    setEditingReel(reel);
    setTitle(reel.title);
    setLookCategory(reel.lookCategory);
    setInstagramUrl(reel.instagramUrl);
    setThumbnailUrl(reel.thumbnailUrl);
    setVideoPreviewUrl(reel.videoPreviewUrl || "");
    setViewCountDisplay(reel.viewCountDisplay);
    setAudioTitle(reel.audioTitle || "");
    setCaptionSnippet(reel.captionSnippet || "");
    setFormError(null);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || title.trim().length < 2) {
      setFormError("Reel title must be at least 2 characters.");
      return;
    }
    if (!instagramUrl.trim()) {
      setFormError("Valid Instagram URL is required.");
      return;
    }
    if (!thumbnailUrl.trim()) {
      setFormError("Cover thumbnail image URL is required.");
      return;
    }
    if (!viewCountDisplay.trim()) {
      setFormError("View count display (e.g. 2.4M) is required.");
      return;
    }

    try {
      if (editingReel) {
        await updateMutation.mutateAsync({
          reelId: editingReel.id,
          payload: {
            title: title.trim(),
            lookCategory: lookCategory.trim(),
            instagramUrl: instagramUrl.trim(),
            thumbnailUrl: thumbnailUrl.trim(),
            videoPreviewUrl: videoPreviewUrl.trim() || undefined,
            viewCountDisplay: viewCountDisplay.trim(),
            audioTitle: audioTitle.trim() || undefined,
            captionSnippet: captionSnippet.trim() || undefined,
          },
        });
      } else {
        await createMutation.mutateAsync({
          title: title.trim(),
          lookCategory: lookCategory.trim(),
          instagramUrl: instagramUrl.trim(),
          thumbnailUrl: thumbnailUrl.trim(),
          videoPreviewUrl: videoPreviewUrl.trim() || undefined,
          viewCountDisplay: viewCountDisplay.trim(),
          audioTitle: audioTitle.trim() || undefined,
          captionSnippet: captionSnippet.trim() || undefined,
          isFeatured: true,
          isActive: true,
        });
      }
      setModalOpen(false);
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : "Failed to save reel.");
    }
  };

  const handleToggle = (reel: FeaturedReel) => {
    toggleMutation.mutate({
      reelId: reel.id,
      isActive: !reel.isActive,
    });
  };

  const handleDelete = async (reel: FeaturedReel) => {
    if (confirm(`Are you sure you want to delete featured reel "${reel.title}"?`)) {
      try {
        await deleteMutation.mutateAsync(reel.id);
      } catch (err) {
        alert(err instanceof Error ? err.message : "Failed to delete reel.");
      }
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
            Social Proof & Virality
          </span>
          <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
            Instagram Reels Spotlight
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
            Pin and showcase your viral makeup reels with actual view counts, video previews, and direct Instagram links.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={openCreateModal}
          className="gap-2 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Add Viral Reel
        </Button>
      </div>

      {/* Loading & Error States */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="aspect-[9/14] rounded-3xl w-full" />
          ))}
        </div>
      ) : isError ? (
        <div className="p-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>Error loading reels: {error?.message || "Please try again later."}</span>
        </div>
      ) : !reels || reels.length === 0 ? (
        <EmptyState
          title="No Viral Reels Added"
          description="Highlight your top performing reels to showcase authentic transformation milestones on your public portfolio."
          actionLabel="Add Your First Reel"
          onAction={openCreateModal}
        />
      ) : (
        /* Reels Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reels.map((reel) => (
            <div
              key={reel.id}
              className={`rounded-3xl border overflow-hidden flex flex-col justify-between transition-all shadow-sm ${
                reel.isActive
                  ? "border-[var(--color-line)] bg-[var(--color-surface)]"
                  : "border-[var(--color-line)]/50 bg-[var(--color-sand)]/20 opacity-60"
              }`}
            >
              {/* Media Preview Arch Header */}
              <div className="relative aspect-[9/12] w-full bg-black/10 overflow-hidden group">
                <img
                  src={reel.thumbnailUrl}
                  alt={reel.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                {/* Status Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      reel.isActive
                        ? "bg-emerald-500 text-white"
                        : "bg-gray-700 text-gray-200"
                    }`}
                  >
                    {reel.isActive ? "Live on Home" : "Inactive"}
                  </span>
                  <span className="rounded-full bg-black/60 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-semibold text-white/90">
                    {reel.lookCategory}
                  </span>
                </div>

                {/* Big View Count Overlay */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-serif text-3xl font-bold tracking-tight text-white drop-shadow-md">
                      {reel.viewCountDisplay}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-white/80 font-medium">
                      Views
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-white/95 truncate">
                    {reel.title}
                  </h3>
                  {reel.audioTitle && (
                    <p className="text-[11px] text-white/70 truncate flex items-center gap-1 mt-0.5">
                      <span>♫</span>
                      <span>{reel.audioTitle}</span>
                    </p>
                  )}
                </div>

                {/* Video Indicator */}
                {reel.videoPreviewUrl && (
                  <div className="absolute top-4 right-4 rounded-full bg-black/60 p-2 text-white/90 backdrop-blur-md">
                    <Video className="h-4 w-4" />
                  </div>
                )}
              </div>

              {/* Bottom Actions */}
              <div className="p-5 flex items-center justify-between border-t border-[var(--color-line)] bg-[var(--color-surface)]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={toggleMutation.isPending}
                    onClick={() => handleToggle(reel)}
                    className={`text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                      reel.isActive
                        ? "text-rose-700 hover:underline"
                        : "text-emerald-700 hover:underline"
                    }`}
                  >
                    <Power className="h-3.5 w-3.5" />
                    <span>{reel.isActive ? "Hide" : "Show"}</span>
                  </button>

                  <button
                    type="button"
                    disabled={deleteMutation.isPending}
                    onClick={() => handleDelete(reel)}
                    className="text-xs text-red-600 hover:underline flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={reel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-full hover:bg-[var(--color-sand)] text-[var(--color-muted)] transition-colors"
                    title="View on Instagram"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEditModal(reel)}
                    className="gap-1 text-xs"
                  >
                    <Edit2 className="h-3 w-3" />
                    Edit
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Create Modal */}
      <Dialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        className="max-w-lg"
      >
        <div className="p-6 space-y-6">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[var(--color-ink)]">
              {editingReel ? "Edit Featured Reel" : "Add Viral Instagram Reel"}
            </h3>
            <p className="text-xs text-[var(--color-muted)] mt-1">
              Showcase this reel on the home page with high-fashion typography and live view metrics.
            </p>
          </div>

          {formError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <FormField>
              <FormLabel>Look Title / Headline</FormLabel>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Royal Crimson Glass Skin Reveal"
                required
              />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField>
                <FormLabel>Category</FormLabel>
                <Input
                  value={lookCategory}
                  onChange={(e) => setLookCategory(e.target.value)}
                  placeholder="e.g. Bridal Glam, Reception"
                  required
                />
              </FormField>

              <FormField>
                <FormLabel>View Count Display (Big Serif)</FormLabel>
                <Input
                  value={viewCountDisplay}
                  onChange={(e) => setViewCountDisplay(e.target.value)}
                  placeholder="e.g. 2.4M, 850K"
                  required
                />
              </FormField>
            </div>

            <FormField>
              <FormLabel>Instagram Reel Link</FormLabel>
              <Input
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                placeholder="https://www.instagram.com/reel/C..."
                required
              />
            </FormField>

            <FormField>
              <FormLabel>Cover Poster / Thumbnail Image URL</FormLabel>
              <Input
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="https://images.unsplash.com/... or media URL"
                required
              />
            </FormField>

            <FormField>
              <FormLabel>Video Preview URL (Optional MP4 link)</FormLabel>
              <Input
                value={videoPreviewUrl}
                onChange={(e) => setVideoPreviewUrl(e.target.value)}
                placeholder="https://...mp4 (for instant smooth hover/modal preview)"
              />
            </FormField>

            <FormField>
              <FormLabel>Trending Audio Title (Optional)</FormLabel>
              <Input
                value={audioTitle}
                onChange={(e) => setAudioTitle(e.target.value)}
                placeholder="e.g. Backstage Acoustic · Trending Audio"
              />
            </FormField>

            <FormField>
              <FormLabel>Editorial Caption / Story Snippet</FormLabel>
              <Textarea
                value={captionSnippet}
                onChange={(e) => setCaptionSnippet(e.target.value)}
                placeholder="Brief artistic description of the transformation..."
                rows={2}
              />
            </FormField>

            <div className="flex justify-end gap-3 pt-4 border-t border-[var(--color-line)]">
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={isSaving}
              >
                {isSaving ? "Saving..." : editingReel ? "Update Reel" : "Publish Reel"}
              </Button>
            </div>
          </form>
        </div>
      </Dialog>
    </div>
  );
}
