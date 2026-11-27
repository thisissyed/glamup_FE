import React from "react";
import Link from "next/link";
import { Sparkles, MapPin, MessageCircle, Instagram, Mail, HelpCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const FAQS = [
  {
    q: "Do you have a physical makeup studio or salon?",
    a: "No. Glamup with Rumsha operates exclusively as an on-location luxury service. Rumsha travels directly to your venue, hotel suite, or home with full lighting and kit, eliminating morning travel stress for you.",
  },
  {
    q: "How is travel pricing determined?",
    a: "Base service pricing covers the artistry and kit. When you submit your venue address in your booking request, Rumsha calculates the precise travel and logistics fee. This is clearly stated in your custom quotation before you pay any advance.",
  },
  {
    q: "How does the guest booking and payment flow work?",
    a: "You submit an inquiry without needing to create an account. Rumsha reviews the date and venue, generating a personalized quotation with a payment deadline. To confirm your slot, you submit your advance payment via UPI QR code. Once verified, your appointment is locked.",
  },
  {
    q: "Do you provide bridal trials?",
    a: "Yes, bridal trial sessions can be scheduled upon request depending on calendar availability. Trials can be conducted at your residence or pre-arranged venue.",
  },
  {
    q: "What products are in your kit?",
    a: "Rumsha uses only professional, high-definition, long-wear cosmetics including Charlotte Tilbury, MAC, NARS, Dior, Huda Beauty, and Laura Mercier, completely sanitized between clients.",
  },
];

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-sand)] bg-[var(--color-surface)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-rose-deep)] shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[var(--color-rose)]" />
            <span>Get In Touch</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)]">
            Contact & Travel Inquiries
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed">
            Have questions about date availability, destination weddings, or group bookings? Reach out directly or start your inquiry online.
          </p>
        </div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* WhatsApp / Phone */}
          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm space-y-4 text-center flex flex-col justify-between">
            <div className="space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-rose-deep)]">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[var(--color-ink)]">
                WhatsApp & Direct Chat
              </h3>
              <p className="text-xs text-[var(--color-muted)]">
                Fastest response for urgent availability queries and date checks.
              </p>
              <p className="font-semibold text-sm text-[var(--color-ink)] pt-1">
                +91 98765 43210
              </p>
            </div>
            <div className="pt-4">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block"
              >
                <Button variant="outline" size="sm" className="w-full">
                  Chat on WhatsApp
                </Button>
              </a>
            </div>
          </div>

          {/* Instagram */}
          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm space-y-4 text-center flex flex-col justify-between">
            <div className="space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-rose-deep)]">
                <Instagram className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[var(--color-ink)]">
                Instagram
              </h3>
              <p className="text-xs text-[var(--color-muted)]">
                Explore real-time behind-the-scenes stories, reels, and brides.
              </p>
              <p className="font-semibold text-sm text-[var(--color-ink)] pt-1">
                @glamupwithrumsha
              </p>
            </div>
            <div className="pt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full block"
              >
                <Button variant="outline" size="sm" className="w-full">
                  Follow on Instagram
                </Button>
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 shadow-sm space-y-4 text-center flex flex-col justify-between">
            <div className="space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-rose-deep)]">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[var(--color-ink)]">
                Email Inquiries
              </h3>
              <p className="text-xs text-[var(--color-muted)]">
                For commercial shoots, fashion campaigns, and detailed event briefs.
              </p>
              <p className="font-semibold text-sm text-[var(--color-ink)] pt-1">
                rumsha@glamup.com
              </p>
            </div>
            <div className="pt-4">
              <a href="mailto:rumsha@glamup.com" className="w-full block">
                <Button variant="outline" size="sm" className="w-full">
                  Send Email
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Traveling Artist Details */}
        <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-rose)]">
                <MapPin className="h-4 w-4" />
                <span>Service Radius & Travel Model</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-ink)]">
                Where does Rumsha travel?
              </h2>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                Based in the metropolitan region, Rumsha travels to hotels, banquet halls, private residences, and destination wedding venues. Outstation and destination wedding bookings are welcomed with accommodation and travel arrangements factored into the quotation.
              </p>

              <div className="space-y-2 pt-2 text-xs sm:text-sm text-[var(--color-ink)]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-rose)] shrink-0" />
                  <span>Local venue travel across all metropolitan zones</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-rose)] shrink-0" />
                  <span>Outstation and destination weddings across India</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-rose)] shrink-0" />
                  <span>Early morning starts for sunrise muhurthams & ceremonies</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--color-sand)] bg-[var(--color-sand)]/20 p-6 sm:p-8 space-y-4 text-center md:text-left">
              <h3 className="font-serif text-xl font-bold text-[var(--color-ink)]">
                Have a specific wedding date in mind?
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-muted)] leading-relaxed">
                Submitting a booking request takes under 2 minutes. We will review your date and venue and send you a custom quote directly.
              </p>
              <div className="pt-2">
                <Link href="/book">
                  <Button size="md" className="w-full sm:w-auto">
                    Start Booking Request
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-8 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-ink)] flex items-center justify-center gap-2">
              <HelpCircle className="h-6 w-6 text-[var(--color-rose)]" />
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              Everything you need to know about our traveling service model and guest booking flow.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 shadow-sm space-y-2"
              >
                <h3 className="text-base font-semibold text-[var(--color-ink)]">
                  {faq.q}
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
