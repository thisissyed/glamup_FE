import Link from "next/link";
import { Sparkles, ArrowRight, MapPin, Calendar, CheckCircle2, Star, ShieldCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[var(--color-cream)] via-[var(--color-sand)]/30 to-[var(--color-cream)] py-20 sm:py-28 lg:py-36 border-b border-[var(--color-line)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-sand)] bg-[var(--color-surface)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-rose-deep)] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-rose)]" />
              <span>Bespoke On-Location Artistry</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--color-ink)] leading-[1.15]">
              Timeless, radiant glam brought directly to your venue.
            </h1>

            <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed max-w-2xl">
              Glamup with Rumsha delivers luxury bridal, engagement, and editorial makeup artistry—customized to your natural beauty and delivered seamlessly in the comfort of your home or bridal suite.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto">
              <Link href="/book" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto gap-2 shadow-md hover:shadow-lg transition-all">
                  Book an Appointment
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Explore Services & Pricing
                </Button>
              </Link>
            </div>

            {/* Micro Trust Badges */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--color-muted)]">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[var(--color-rose)]" />
                <span>Travels to Your Venue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[var(--color-rose)]" />
                <span>No Account Required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-[var(--color-rose)] fill-[var(--color-rose)]" />
                <span>Premium Long-Wear Products</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Traveling Artist Value Proposition */}
      <section className="py-16 sm:py-24 bg-[var(--color-surface)] border-b border-[var(--color-line)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose)]">
                The Experience
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ink)] leading-snug">
                Zero studio stress. <br className="hidden sm:inline" />
                Your sanctuary is our salon.
              </h2>
              <p className="text-[var(--color-muted)] leading-relaxed">
                On your wedding morning or celebratory event, the last thing you need is navigating traffic or rushing between salons. As an independent traveling artist, Rumsha brings professional lighting, hygienic sanitation, and luxury kit directly to your hotel suite, venue, or residence.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[var(--color-rose)] shrink-0 mt-0.5" />
                  <p className="text-sm text-[var(--color-ink)]">
                    <strong>Punctual On-Site Arrival:</strong> Tailored schedule coordinated around your photographer and bridal party timings.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[var(--color-rose)] shrink-0 mt-0.5" />
                  <p className="text-sm text-[var(--color-ink)]">
                    <strong>Tailored Skin Prep:</strong> Customized skincare priming for high-definition photography and 16+ hour tear-proof durability.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[var(--color-rose)] shrink-0 mt-0.5" />
                  <p className="text-sm text-[var(--color-ink)]">
                    <strong>Complimentary Touch-Up Kit:</strong> Included with bridal packages to keep your lips and glow flawless all night.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl border border-[var(--color-line)] bg-gradient-to-tr from-[var(--color-sand)]/50 via-[var(--color-cream)] to-[var(--color-surface)] p-8 sm:p-10 shadow-sm flex flex-col justify-between min-h-[360px]">
              <div className="space-y-4">
                <div className="inline-block rounded-full bg-[var(--color-rose)]/10 px-3 py-1 text-xs font-medium text-[var(--color-rose-deep)]">
                  Transparent Guest Booking
                </div>
                <h3 className="font-serif text-2xl font-bold text-[var(--color-ink)]">
                  How our booking process works
                </h3>
                <ol className="space-y-4 pt-2 text-sm text-[var(--color-muted)]">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-rose-deep)] text-xs font-semibold text-white">
                      1
                    </span>
                    <span>
                      <strong className="text-[var(--color-ink)]">Submit Request:</strong> Select your service, event date, venue address, and party count.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-rose-deep)] text-xs font-semibold text-white">
                      2
                    </span>
                    <span>
                      <strong className="text-[var(--color-ink)]">Receive Custom Quote:</strong> Rumsha reviews your venue distance and date, calculating the exact travel fee and advance requirement.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-rose-deep)] text-xs font-semibold text-white">
                      3
                    </span>
                    <span>
                      <strong className="text-[var(--color-ink)]">Lock in Your Slot:</strong> Confirm your booking by submitting your advance payment via UPI QR before the deadline expires.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="pt-6 border-t border-[var(--color-line)]">
                <Link href="/book" className="text-sm font-semibold text-[var(--color-rose-deep)] hover:underline flex items-center gap-1.5">
                  Begin your booking inquiry <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="py-16 sm:py-24 bg-[var(--color-cream)] border-b border-[var(--color-line)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose)]">
              Signature Offerings
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ink)] mt-2">
              Curated for your most cherished moments
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-muted)]">
              Indicative base pricing shown. Final quotation includes personalized travel fee based on venue location.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Bridal Glam */}
            <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="rounded-full bg-[var(--color-sand)] px-3 py-1 text-xs font-medium text-[var(--color-rose-deep)]">
                    Bridal
                  </span>
                  <div className="flex items-center gap-1 text-xs text-[var(--color-muted)]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>180 mins</span>
                  </div>
                </div>
                <h3 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                  Bridal Signature Artistry
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  Complete bridal transformation including skin prepping, premium airbrush or HD foundation, detailed eye makeup, draping assistance, and emergency touch-up kit.
                </p>
                <div className="pt-2">
                  <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider">Starting from</span>
                  <p className="text-2xl font-bold text-[var(--color-ink)]">₹15,000</p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--color-line)]">
                <Link href="/book" className="w-full block">
                  <Button variant="primary" className="w-full">
                    Book Bridal Glam
                  </Button>
                </Link>
              </div>
            </div>

            {/* Engagement & Reception */}
            <div className="rounded-2xl border border-[var(--color-rose)]/40 bg-[var(--color-surface)] p-8 shadow-sm flex flex-col justify-between relative hover:shadow-md transition-shadow">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--color-rose-deep)] px-3 py-0.5 text-xs font-semibold text-white uppercase tracking-wider shadow-sm">
                Most Requested
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="rounded-full bg-[var(--color-sand)] px-3 py-1 text-xs font-medium text-[var(--color-rose-deep)]">
                    Milestone
                  </span>
                  <div className="flex items-center gap-1 text-xs text-[var(--color-muted)]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>120 mins</span>
                  </div>
                </div>
                <h3 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                  Engagement & Reception
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  Soft, luminous, camera-ready glam crafted for evening lighting and vibrant celebrations. Includes lashes and hair setting assistance.
                </p>
                <div className="pt-2">
                  <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider">Starting from</span>
                  <p className="text-2xl font-bold text-[var(--color-ink)]">₹10,000</p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--color-line)]">
                <Link href="/book" className="w-full block">
                  <Button variant="primary" className="w-full">
                    Book Engagement Look
                  </Button>
                </Link>
              </div>
            </div>

            {/* Party & Occasion */}
            <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="rounded-full bg-[var(--color-sand)] px-3 py-1 text-xs font-medium text-[var(--color-rose-deep)]">
                    Party / Guest
                  </span>
                  <div className="flex items-center gap-1 text-xs text-[var(--color-muted)]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>75 mins</span>
                  </div>
                </div>
                <h3 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                  Party & Editorial Glam
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  Polished, contemporary beauty for cocktail parties, bridesmaids, milestone birthdays, and editorial creative shoots.
                </p>
                <div className="pt-2">
                  <span className="text-xs text-[var(--color-muted)] uppercase tracking-wider">Starting from</span>
                  <p className="text-2xl font-bold text-[var(--color-ink)]">₹5,500</p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--color-line)]">
                <Link href="/book" className="w-full block">
                  <Button variant="primary" className="w-full">
                    Book Party Glam
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline" size="md">
                View All Services & Travel Policy
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Gallery Teaser */}
      <section className="py-16 sm:py-24 bg-[var(--color-surface)] border-b border-[var(--color-line)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose)]">
                Real Brides & Editorial
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ink)] mt-2">
                Recent Transformations
              </h2>
            </div>
            <Link href="/portfolio">
              <Button variant="outline" className="gap-2">
                View Full Portfolio <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-sand)]/40">
              <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-[var(--color-ink)]/80 via-transparent to-transparent text-white opacity-90 transition-opacity">
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-sand)]">Bridal Glow</span>
                <p className="font-serif text-base font-semibold">Regal Royal Red</p>
              </div>
            </div>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-sand)]/60">
              <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-[var(--color-ink)]/80 via-transparent to-transparent text-white opacity-90 transition-opacity">
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-sand)]">Reception</span>
                <p className="font-serif text-base font-semibold">Dewy Evening Bronze</p>
              </div>
            </div>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-sand)]/40">
              <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-[var(--color-ink)]/80 via-transparent to-transparent text-white opacity-90 transition-opacity">
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-sand)]">Engagement</span>
                <p className="font-serif text-base font-semibold">Luminous Rose Gold</p>
              </div>
            </div>
            <div className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-sand)]/60">
              <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-[var(--color-ink)]/80 via-transparent to-transparent text-white opacity-90 transition-opacity">
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-sand)]">Editorial</span>
                <p className="font-serif text-base font-semibold">Glass Skin Artistry</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 bg-gradient-to-r from-[var(--color-cream)] via-[var(--color-sand)]/50 to-[var(--color-cream)]">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-ink)]">
            Ready to secure your date?
          </h2>
          <p className="text-base text-[var(--color-muted)] max-w-xl mx-auto">
            Popular wedding and festive dates book several months in advance. Submit your guest booking inquiry today to reserve Rumsha for your celebration.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link href="/book">
              <Button size="lg" className="gap-2">
                <Calendar className="h-4 w-4" />
                Reserve Your Date
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Inquire via WhatsApp
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
