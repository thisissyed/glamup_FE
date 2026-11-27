import Link from "next/link";
import { Sparkles, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-cream)] p-4 sm:p-6 text-[var(--color-ink)]">
      <div className="max-w-md w-full rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 sm:p-10 shadow-[var(--shadow-card)] text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-rose-deep)]">
          <Sparkles className="h-8 w-8 text-[var(--color-rose)]" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
            404 — Page Not Found
          </span>
          <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
            A Moment of Radiance
          </h1>
          <p className="text-xs text-[var(--color-muted)] leading-relaxed">
            The page you are looking for may have moved or is unavailable. Explore our on-location services or look up your booking.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <Link href="/">
            <Button variant="primary" className="w-full gap-2">
              <Home className="h-4 w-4" />
              Explore Home
            </Button>
          </Link>
          <Link href="/services">
            <Button variant="outline" className="w-full">
              View Services & Pricing
            </Button>
          </Link>
          <Link href="/booking-access">
            <Button variant="ghost" size="sm" className="w-full text-xs text-[var(--color-muted)]">
              Track Existing Booking Reference
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
