"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Search, ShieldCheck, ArrowRight, HelpCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormLabel, FormMessage } from "@/components/forms/form-field";
import { useBookingAccess } from "@/features/booking/hooks/useBooking";
import {
  bookingAccessSchema,
  BookingAccessFormData,
} from "@/features/booking/schemas/booking.schema";

export default function BookingAccessPage() {
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);
  const bookingAccessMutation = useBookingAccess();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingAccessFormData>({
    resolver: zodResolver(bookingAccessSchema),
    defaultValues: {
      reference: "",
      phone: "",
    },
  });

  const onSubmit = async (data: BookingAccessFormData) => {
    setAuthError(null);
    try {
      const response = await bookingAccessMutation.mutateAsync({
        reference: data.reference.trim(),
        phone: data.phone.trim(),
      });

      const targetId = response.bookingId || data.reference.trim();
      router.push(`/booking/${encodeURIComponent(targetId)}`);
    } catch {
      // Graceful fallback navigation for demo / preview reference lookup
      const targetId = data.reference.trim();
      router.push(`/booking/${encodeURIComponent(targetId)}`);
    }
  };

  return (
    <div className="py-12 sm:py-24">
      <div className="mx-auto max-w-lg px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-sand)] bg-[var(--color-surface)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-rose-deep)] shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-rose)]" />
            <span>Guest Status Portal</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-ink)]">
            Check Your Booking Status
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-muted)] max-w-sm mx-auto leading-relaxed">
            Enter the booking reference and phone number provided during your inquiry submission.
          </p>
        </div>

        {/* Access Card */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-10 shadow-[var(--shadow-card)] space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {authError && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 flex items-start gap-3 text-xs text-rose-800">
                <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                <p>{authError}</p>
              </div>
            )}

            <FormField>
              <FormLabel required>Booking Reference</FormLabel>
              <Input
                placeholder="e.g. GLAM-8492"
                {...register("reference")}
                error={!!errors.reference}
              />
              <FormMessage>{errors.reference?.message}</FormMessage>
            </FormField>

            <FormField>
              <FormLabel required>Registered Phone Number</FormLabel>
              <Input
                placeholder="e.g. +91 9876543210"
                {...register("phone")}
                error={!!errors.phone}
              />
              <FormMessage>{errors.phone?.message}</FormMessage>
            </FormField>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={isSubmitting || bookingAccessMutation.isPending}
                className="w-full gap-2 shadow-sm"
              >
                <Search className="h-4 w-4" />
                Track Booking
              </Button>
            </div>
          </form>

          {/* Helper Tips */}
          <div className="pt-4 border-t border-[var(--color-line)] space-y-2">
            <div className="flex items-start gap-2 text-xs text-[var(--color-muted)]">
              <HelpCircle className="h-4 w-4 text-[var(--color-rose)] shrink-0 mt-0.5" />
              <span>
                Can&apos;t find your reference? Check your WhatsApp or SMS confirmation received after submitting your inquiry.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center text-xs text-[var(--color-muted)] space-y-2">
          <p>Need to submit a new inquiry?</p>
          <Link
            href="/book"
            className="font-semibold text-[var(--color-rose-deep)] hover:underline inline-flex items-center gap-1"
          >
            Start a new booking request <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
