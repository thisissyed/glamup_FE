"use client";

import React, { useState } from "react";
import { Clock, Plus, Edit2, Power } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormLabel } from "@/components/forms/form-field";
import { Dialog } from "@/components/ui/dialog";
import { usePublicServices } from "@/features/services/hooks/usePublicServices";
import { useToggleServiceActive } from "@/features/dashboard/hooks/useDashboard";
import { PublicService } from "@/types/api";

const DEMO_SERVICES: PublicService[] = [
  {
    id: "bridal-signature",
    name: "Bridal Signature Artistry",
    description: "Full bridal transformation, skin prep, luxury lashes, dupatta draping, and touch-up kit.",
    durationMinutes: 180,
    displayPrice: "15,000",
    currency: "INR",
  },
  {
    id: "engagement-reception",
    name: "Engagement & Reception Glam",
    description: "Luminous, radiant beauty designed for evening lighting and celebration wear.",
    durationMinutes: 120,
    displayPrice: "10,000",
    currency: "INR",
  },
  {
    id: "party-editorial",
    name: "Party & Occasion Makeup",
    description: "Tailored glam for bridesmaids, family members, or milestone celebrations.",
    durationMinutes: 75,
    displayPrice: "5,500",
    currency: "INR",
  },
];

export default function ServicesManagementPage() {
  const { data: remoteServices } = usePublicServices();
  const toggleMutation = useToggleServiceActive();

  const [services] = useState<PublicService[]>(
    remoteServices && remoteServices.length > 0 ? remoteServices : DEMO_SERVICES
  );
  const [activeStatusMap, setActiveStatusMap] = useState<Record<string, boolean>>({
    "bridal-signature": true,
    "engagement-reception": true,
    "party-editorial": true,
  });

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<PublicService | null>(null);

  const handleToggleActive = (id: string) => {
    const current = activeStatusMap[id] ?? true;
    setActiveStatusMap((prev) => ({ ...prev, [id]: !current }));
    toggleMutation.mutate({ serviceId: id, isActive: !current });
  };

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
          onClick={() => {
            setEditingService(null);
            setEditModalOpen(true);
          }}
          className="gap-2 shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Add New Service
        </Button>
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((svc) => {
          const isActive = activeStatusMap[svc.id] ?? true;

          return (
            <div
              key={svc.id}
              className={`rounded-3xl border p-6 transition-all flex flex-col justify-between ${
                isActive
                  ? "border-[var(--color-line)] bg-[var(--color-surface)] shadow-sm"
                  : "border-[var(--color-line)]/50 bg-[var(--color-sand)]/10 opacity-70"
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
                      isActive
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                  {svc.description}
                </p>

                <div className="flex items-center gap-4 text-xs pt-1">
                  <div className="flex items-center gap-1 text-[var(--color-muted)]">
                    <Clock className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                    <span>{svc.durationMinutes} minutes</span>
                  </div>
                  <div className="flex items-center gap-1 font-bold text-[var(--color-ink)]">
                    <span>Base: ₹{svc.displayPrice}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between border-t border-[var(--color-line)] pt-4 mt-6">
                <button
                  type="button"
                  onClick={() => handleToggleActive(svc.id)}
                  className={`text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    isActive ? "text-rose-700 hover:underline" : "text-emerald-700 hover:underline"
                  }`}
                >
                  <Power className="h-3.5 w-3.5" />
                  <span>{isActive ? "Deactivate" : "Activate"}</span>
                </button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEditingService(svc);
                    setEditModalOpen(true);
                  }}
                  className="gap-1.5 text-xs"
                >
                  <Edit2 className="h-3 w-3" />
                  Edit Service
                </Button>
              </div>
            </div>
          );
        })}
      </div>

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

          <div className="space-y-4">
            <FormField>
              <FormLabel required>Service Title</FormLabel>
              <Input defaultValue={editingService?.name || ""} placeholder="e.g. Bridal Reception Glam" />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField>
                <FormLabel required>Duration (Minutes)</FormLabel>
                <Input type="number" defaultValue={editingService?.durationMinutes || 120} />
              </FormField>

              <FormField>
                <FormLabel required>Base Price (₹)</FormLabel>
                <Input defaultValue={editingService?.displayPrice || "10000"} />
              </FormField>
            </div>

            <FormField>
              <FormLabel>Description & Inclusions</FormLabel>
              <Textarea
                rows={3}
                defaultValue={editingService?.description || ""}
                placeholder="Include details about lashes, skin prep, and touch-up kit..."
              />
            </FormField>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-[var(--color-line)]">
            <Button variant="outline" onClick={() => setEditModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setEditModalOpen(false);
              }}
            >
              Save Service
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
