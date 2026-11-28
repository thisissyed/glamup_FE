"use client";

import React, { useState } from "react";
import { Clock, Plus, Edit2, Power, Trash2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormLabel } from "@/components/forms/form-field";
import { Dialog } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import {
  useAdminServices,
  useCreateService,
  useUpdateService,
  useDeleteService,
  useToggleServiceActive,
} from "@/features/dashboard/hooks/useDashboard";
import { AdminService } from "@/types/api";

export default function ServicesManagementPage() {
  const { data: services, isLoading, isError, error } = useAdminServices();
  const createMutation = useCreateService();
  const updateMutation = useUpdateService();
  const deleteMutation = useDeleteService();
  const toggleMutation = useToggleServiceActive();

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<AdminService | null>(null);

  // Form states
  const [formName, setFormName] = useState("");
  const [formDuration, setFormDuration] = useState("120");
  const [formPrice, setFormPrice] = useState("10000");
  const [formDesc, setFormDesc] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const openCreateModal = () => {
    setEditingService(null);
    setFormName("");
    setFormDuration("120");
    setFormPrice("10000");
    setFormDesc("");
    setFormError(null);
    setEditModalOpen(true);
  };

  const openEditModal = (svc: AdminService) => {
    setEditingService(svc);
    setFormName(svc.name);
    setFormDuration(String(svc.durationMinutes));
    setFormPrice(String(svc.basePrice));
    setFormDesc(svc.description || "");
    setFormError(null);
    setEditModalOpen(true);
  };

  const handleSave = async () => {
    if (!formName.trim() || formName.trim().length < 2) {
      setFormError("Service name must be at least 2 characters.");
      return;
    }

    const durationNum = parseInt(formDuration, 10);
    if (isNaN(durationNum) || durationNum < 15) {
      setFormError("Duration must be at least 15 minutes.");
      return;
    }

    const priceNum = parseFloat(formPrice);
    if (isNaN(priceNum) || priceNum < 0) {
      setFormError("Base price must be a valid non-negative number.");
      return;
    }

    try {
      if (editingService) {
        await updateMutation.mutateAsync({
          serviceId: editingService.id,
          payload: {
            name: formName.trim(),
            description: formDesc.trim(),
            durationMinutes: durationNum,
            basePrice: priceNum,
          },
        });
      } else {
        await createMutation.mutateAsync({
          name: formName.trim(),
          description: formDesc.trim(),
          durationMinutes: durationNum,
          basePrice: priceNum,
          isActive: true,
        });
      }
      setEditModalOpen(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to save service.";
      setFormError(msg);
    }
  };

  const handleToggle = (svc: AdminService) => {
    toggleMutation.mutate({
      serviceId: svc.id,
      isActive: !svc.isActive,
    });
  };

  const handleDelete = async (svc: AdminService) => {
    if (confirm(`Are you sure you want to delete or deactivate "${svc.name}"?`)) {
      try {
        await deleteMutation.mutateAsync(svc.id);
      } catch (err) {
        alert(err instanceof Error ? err.message : "Failed to delete service.");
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
            Menu & Pricing
          </span>
          <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
            Service Catalog
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
            Manage your service offerings, durations, indicative base prices, and active availability.
          </p>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={openCreateModal}
          className="gap-2 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Add New Service
        </Button>
      </div>

      {/* Loading & Error States */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-48 rounded-3xl w-full" />
          ))}
        </div>
      ) : isError ? (
        <div className="p-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-3">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>Error loading services: {error?.message || "Please try again later."}</span>
        </div>
      ) : !services || services.length === 0 ? (
        <EmptyState
          title="No Services Configured"
          description="Create your first artistry service to make it available for booking and public display."
          actionLabel="Add Service Now"
          onAction={openCreateModal}
        />
      ) : (
        /* Services List */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((svc) => (
            <div
              key={svc.id}
              className={`rounded-3xl border p-6 transition-all flex flex-col justify-between ${
                svc.isActive
                  ? "border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm"
                  : "border-[var(--color-line)]/50 bg-[var(--color-sand)]/15 opacity-70"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                      {svc.name}
                    </h3>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      svc.isActive
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {svc.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <p className="text-xs text-[var(--color-muted)] leading-relaxed min-h-[2.5rem]">
                  {svc.description || "No description provided."}
                </p>

                <div className="flex items-center gap-4 text-xs pt-1">
                  <div className="flex items-center gap-1 text-[var(--color-muted)]">
                    <Clock className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                    <span>{svc.durationMinutes} minutes</span>
                  </div>
                  <div className="flex items-center gap-1 font-bold text-[var(--color-ink)]">
                    <span>Base: ₹{svc.displayPrice || svc.basePrice}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between border-t border-[var(--color-line)] pt-4 mt-6">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    disabled={toggleMutation.isPending}
                    onClick={() => handleToggle(svc)}
                    className={`text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                      svc.isActive
                        ? "text-rose-700 hover:underline"
                        : "text-emerald-700 hover:underline"
                    }`}
                  >
                    <Power className="h-3.5 w-3.5" />
                    <span>{svc.isActive ? "Deactivate" : "Activate"}</span>
                  </button>

                  <button
                    type="button"
                    disabled={deleteMutation.isPending}
                    onClick={() => handleDelete(svc)}
                    className="text-xs text-red-600 hover:underline flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEditModal(svc)}
                  className="gap-1.5 text-xs"
                >
                  <Edit2 className="h-3 w-3" />
                  Edit Service
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit/Create Modal */}
      <Dialog
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        className="max-w-md"
      >
        <div className="space-y-5">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[var(--color-ink)]">
              {editingService ? "Edit Service" : "New Artistry Service"}
            </h3>
            <p className="text-xs text-[var(--color-muted)] mt-1">
              Configure name, description, duration, and starting price.
            </p>
          </div>

          {formError && (
            <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <div className="space-y-4">
            <FormField>
              <FormLabel required>Service Title</FormLabel>
              <Input
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="e.g. Bridal Reception Glam"
              />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField>
                <FormLabel required>Duration (Minutes)</FormLabel>
                <Input
                  type="number"
                  value={formDuration}
                  onChange={(e) => setFormDuration(e.target.value)}
                />
              </FormField>

              <FormField>
                <FormLabel required>Base Price (₹)</FormLabel>
                <Input
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                />
              </FormField>
            </div>

            <FormField>
              <FormLabel>Description & Inclusions</FormLabel>
              <Textarea
                rows={3}
                value={formDesc}
                onChange={(e) => setFormDesc(e.target.value)}
                placeholder="Include details about lashes, skin prep, and touch-up kit..."
              />
            </FormField>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-[var(--color-line)]">
            <Button
              variant="outline"
              onClick={() => setEditModalOpen(false)}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              disabled={isSaving}
              onClick={handleSave}
            >
              {isSaving ? "Saving..." : "Save Service"}
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
