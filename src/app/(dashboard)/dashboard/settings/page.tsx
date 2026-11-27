"use client";

import React, { useState } from "react";
import { MapPin, CreditCard, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormLabel } from "@/components/forms/form-field";

export default function SettingsManagementPage() {
  const [upiId, setUpiId] = useState("rumsha.glamup@okhdfcbank");
  const [baseTravelRadius, setBaseTravelRadius] = useState(25);
  const [travelPerKm, setTravelPerKm] = useState(50);
  const [cancellationPolicy, setCancellationPolicy] = useState(
    "Advance is 100% refundable if cancelled at least 14 days prior to the event date. Cancellations within 14 days forfeit the advance to cover reserved calendar exclusivity."
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
          Business Configurations
        </span>
        <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
          Operations & Payment Settings
        </h1>
        <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
          Configure UPI payment targets, travel calculation baseline, and quotation terms.
        </p>
      </div>

      {savedSuccess && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex items-center gap-2 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Business settings saved successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* UPI Payments Card */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--color-line)] pb-3">
            <CreditCard className="h-5 w-5 text-[var(--color-rose)]" />
            <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
              UPI Advance Collection Target
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField>
              <FormLabel required>Artist UPI ID</FormLabel>
              <Input
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                required
              />
            </FormField>

            <FormField>
              <FormLabel>Banking Merchant Name</FormLabel>
              <Input defaultValue="Glamup with Rumsha" />
            </FormField>
          </div>
        </div>

        {/* Travel Model Policy */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--color-line)] pb-3">
            <MapPin className="h-5 w-5 text-[var(--color-rose)]" />
            <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
              Travel Radius & Pricing Baseline
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField>
              <FormLabel>Base Metropolitan Zone Radius (km)</FormLabel>
              <Input
                type="number"
                value={baseTravelRadius}
                onChange={(e) => setBaseTravelRadius(Number(e.target.value))}
              />
            </FormField>

            <FormField>
              <FormLabel>Travel Surcharge Rate (₹ / km beyond base)</FormLabel>
              <Input
                type="number"
                value={travelPerKm}
                onChange={(e) => setTravelPerKm(Number(e.target.value))}
              />
            </FormField>
          </div>
        </div>

        {/* Cancellation Policy Template */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-[var(--color-line)] pb-3">
            <FileText className="h-5 w-5 text-[var(--color-rose)]" />
            <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
              Default Cancellation Policy Template
            </h2>
          </div>

          <FormField>
            <FormLabel>Policy Disclosure Text</FormLabel>
            <Textarea
              rows={4}
              value={cancellationPolicy}
              onChange={(e) => setCancellationPolicy(e.target.value)}
            />
          </FormField>
        </div>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="lg" className="shadow-md">
            Save All Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
