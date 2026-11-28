"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Clock, Sparkles, MapPin, CheckCircle, ArrowRight, Info } from "lucide-react";
import { usePublicServices } from "@/features/services/hooks/usePublicServices";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { PublicService } from "@/types/api";

const FALLBACK_SERVICES: PublicService[] = [
  {
    id: "bridal-signature",
    name: "Bridal Signature Artistry",
    description:
      "Exclusive full-service bridal glam tailored for high-definition photography, stage lighting, and long-lasting perfection. Includes thorough skin prep, luxury false lashes, eye sculpting, dupatta/veil setting, and a personalized touch-up essentials kit.",
    durationMinutes: 180,
    displayPrice: "15,000",
    currency: "INR",
  },
  {
    id: "engagement-reception",
    name: "Engagement & Reception Glam",
    description:
      "Luminous, radiant beauty designed for your pre-wedding milestone or evening reception. Customized to flatter your ensemble with luminous skin finish, contouring, and durable wear.",
    durationMinutes: 120,
    displayPrice: "10,000",
    currency: "INR",
  },
  {
    id: "party-editorial",
    name: "Party & Occasion Makeup",
    description:
      "Sophisticated glam tailored for bridesmaids, family members, milestone birthdays, or special event attendance. Clean complexion, defined eyes, and tailored lips.",
    durationMinutes: 75,
    displayPrice: "5,500",
    currency: "INR",
  },
  {
    id: "pre-wedding-shoot",
    name: "Pre-Wedding Shoot Artistry",
    description:
      "Camera-ready natural or statement glam designed specifically for natural daylight and outdoor pre-wedding photography shoots.",
    durationMinutes: 90,
    displayPrice: "8,000",
    currency: "INR",
  },
];

export default function ServicesPage() {
  const router = useRouter();
  const { data: remoteServices, isLoading } = usePublicServices();

  const services = remoteServices
    ? remoteServices.filter((s) => s.isActive !== false)
    : FALLBACK_SERVICES;

  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-sand)] bg-[var(--color-surface)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-rose-deep)] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[var(--color-rose)]" />
            <span>Artistry Menu</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)]">
            Services & Pricing
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed">
            Every service is an on-location luxury experience. Rumsha travels directly to your home, bridal suite, or venue equipped with professional lighting and sanitized premium cosmetics.
          </p>
        </div>

        {/* Travel Policy Disclosure Banner */}
        <div className="rounded-2xl border border-[var(--color-sand)] bg-[var(--color-surface)] p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="rounded-full bg-[var(--color-sand)]/60 p-3 text-[var(--color-rose-deep)] shrink-0">
            <MapPin className="h-6 w-6" />
          </div>
          <div className="space-y-1 flex-1">
            <h4 className="text-sm font-semibold text-[var(--color-ink)] flex items-center gap-2">
              Traveling Makeup Artist Notice
              <span className="rounded-full bg-[var(--color-rose)]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-rose-deep)]">
                On-Location Only
              </span>
            </h4>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] leading-relaxed">
              Base prices listed below are indicative service estimates. Final quotations include a bespoke travel and logistics fee calculated according to your specific venue address upon request review.
            </p>
          </div>
          <Link href="/book" className="shrink-0">
            <Button size="sm" variant="outline">
              Check Availability
            </Button>
          </Link>
        </div>

        {/* Services Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 space-y-4">
                <Skeleton className="h-6 w-1/3" />
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-20 w-full" />
                <div className="pt-4 border-t border-[var(--color-line)] flex justify-between">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-10 w-32" />
                </div>
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <EmptyState
            title="No Services Available Currently"
            description="Our service catalogue is being updated. Please check back shortly or reach out to us directly."
            actionLabel="Inquire Directly"
            onAction={() => { router.push("/contact"); }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => {
              const formattedPrice = service.displayPrice
                ? `₹${Number(service.displayPrice.replace(/[^0-9.]/g, "")).toLocaleString("en-IN")}`
                : "Custom Quote";

              return (
                <div
                  key={service.id}
                  className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-serif text-2xl font-bold text-[var(--color-ink)]">
                        {service.name}
                      </h3>
                      <div className="flex items-center gap-1.5 rounded-full bg-[var(--color-sand)]/60 px-3 py-1 text-xs font-medium text-[var(--color-muted)] shrink-0">
                        <Clock className="h-3.5 w-3.5 text-[var(--color-rose)]" />
                        <span>{service.durationMinutes} mins</span>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                      {service.description || "Tailored luxury makeup artistry customized to your unique features."}
                    </p>

                    <div className="pt-2 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[var(--color-ink)]/80">
                        <CheckCircle className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                        <span>Professional skin prep & luxury primer</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[var(--color-ink)]/80">
                        <CheckCircle className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                        <span>Sanitized kit & single-use disposable applicators</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[var(--color-ink)]/80">
                        <CheckCircle className="h-3.5 w-3.5 text-[var(--color-rose)] shrink-0" />
                        <span>False lashes & eye detailing included</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[var(--color-line)] flex items-center justify-between">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-[var(--color-muted)]">
                        Base Price
                      </span>
                      <p className="font-serif text-2xl font-bold text-[var(--color-ink)]">
                        {formattedPrice}
                      </p>
                    </div>

                    <Link href={`/book?serviceId=${encodeURIComponent(service.id)}`}>
                      <Button variant="primary" size="md" className="gap-2">
                        Book This Look
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Consultation Callout */}
        <div className="rounded-2xl border border-[var(--color-line)] bg-gradient-to-r from-[var(--color-cream)] via-[var(--color-sand)]/40 to-[var(--color-cream)] p-8 text-center space-y-4 max-w-3xl mx-auto">
          <Info className="h-6 w-6 text-[var(--color-rose-deep)] mx-auto" />
          <h3 className="font-serif text-xl font-bold text-[var(--color-ink)]">
            Looking for group or bridal party bookings?
          </h3>
          <p className="text-sm text-[var(--color-muted)] max-w-xl mx-auto">
            Rumsha accommodates bridal parties, mothers of the bride, and bridesmaids with coordinated schedules. Specify your total headcount when submitting your booking request.
          </p>
          <div className="pt-2">
            <Link href="/book">
              <Button size="md">
                Submit Group Booking Request
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
