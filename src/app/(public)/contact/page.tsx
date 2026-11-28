"use client";

import React, { useState } from "react";
import {
  Sparkles,
  MapPin,
  MessageCircle,
  Mail,
  Clock,
  CheckCircle2,
  HelpCircle,
  ArrowUpRight,
  Send,
} from "lucide-react";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { EmergingSection } from "@/components/ui/EmergingSection";

const FAQS = [
  {
    q: "Do you have a physical makeup studio or salon?",
    a: "Rumsha Rao Atelier operates exclusively as a bespoke, on-location luxury service. Rumsha travels directly to your bridal suite, private residence, hotel, or destination wedding venue with complete cinema lighting and sanitized kit, eliminating morning travel stress.",
  },
  {
    q: "Where is your registered operational address?",
    a: "Our administrative and dispatch atelier is located at 14 Waterfield Road, Bandra West, Mumbai 400050, Maharashtra, India. Consultations and kit viewings are conducted on an exclusive appointment-only basis.",
  },
  {
    q: "How is travel pricing determined for destination weddings?",
    a: "Base service pricing covers the artistry, trial guidance, and premium kit. When you submit your venue location in your inquiry, we calculate the precise logistics and travel fee upfront. This is clearly itemized in your bespoke quotation prior to any advance payment.",
  },
  {
    q: "Do you provide bridal trials?",
    a: "Yes. Bridal consultation and trial sessions can be scheduled upon request depending on calendar availability. Trials can be conducted at your residence or pre-arranged venue in Mumbai.",
  },
  {
    q: "What products are in Rumsha's professional kit?",
    a: "Rumsha uses only professional, high-definition, long-wear luxury cosmetics including Charlotte Tilbury, Dior Backstage, NARS, Tom Ford, MAC Pro, Huda Beauty, and Laura Mercier. All brushes and palettes are hospital-grade sanitized between clients.",
  },
];

export default function ContactPage() {
  const { openDrawer } = useBookingDrawer();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    serviceType: "bridal",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="py-16 sm:py-24 bg-[var(--color-alabaster)] text-[var(--color-maroon)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
        
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-sand)]/60 px-4 py-1.5 text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[var(--color-terracotta)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Concierge & Inquiries</span>
          </div>
          <h1 className="font-serif text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[var(--color-maroon)] leading-[1.05]">
            Connect with the Atelier
          </h1>
          <p className="font-sans text-sm sm:text-base text-[var(--color-maroon)]/75 max-w-xl mx-auto font-light leading-relaxed">
            Whether inquiring about a bridal date, editorial runway commission, or destination wedding abroad, our concierge is at your service.
          </p>
        </div>

        {/* Contact Coordinates Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* WhatsApp / Phone */}
          <div className="rounded-[28px] border border-[var(--color-hairline)] bg-white/70 backdrop-blur-md p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-maroon)]">
                <MessageCircle className="h-6 w-6 text-[var(--color-terracotta)]" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-normal text-[var(--color-maroon)]">
                  Direct WhatsApp Desk
                </h3>
                <p className="font-sans text-xs text-[var(--color-maroon)]/65 font-light mt-1">
                  Immediate assistance for calendar availability checks and urgent bridal queries.
                </p>
              </div>
              <div className="pt-2">
                <p className="font-sans text-sm font-semibold text-[var(--color-maroon)]">
                  +91 (0) 98200 12345
                </p>
                <p className="font-sans text-xs text-[var(--color-maroon)]/60 font-light">
                  Direct Line: +91 98765 43210
                </p>
              </div>
            </div>
            <div>
              <a
                href="https://wa.me/919820012345"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-sand)]/40 hover:bg-[var(--color-sand)] py-3 px-4 text-xs font-sans font-semibold uppercase tracking-wider text-[var(--color-maroon)] transition-colors"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-terracotta)]" />
              </a>
            </div>
          </div>

          {/* Concierge Email */}
          <div className="rounded-[28px] border border-[var(--color-hairline)] bg-white/70 backdrop-blur-md p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-maroon)]">
                <Mail className="h-6 w-6 text-[var(--color-terracotta)]" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-normal text-[var(--color-maroon)]">
                  Concierge & Press
                </h3>
                <p className="font-sans text-xs text-[var(--color-maroon)]/65 font-light mt-1">
                  For couture briefs, destination weddings, fashion campaigns, and editorial features.
                </p>
              </div>
              <div className="pt-2">
                <p className="font-sans text-sm font-semibold text-[var(--color-maroon)]">
                  concierge@rumsharaoatelier.com
                </p>
                <p className="font-sans text-xs text-[var(--color-maroon)]/60 font-light">
                  press@rumsharaoatelier.com
                </p>
              </div>
            </div>
            <div>
              <a
                href="mailto:concierge@rumsharaoatelier.com"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-sand)]/40 hover:bg-[var(--color-sand)] py-3 px-4 text-xs font-sans font-semibold uppercase tracking-wider text-[var(--color-maroon)] transition-colors"
              >
                <span>Send Formal Email</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-terracotta)]" />
              </a>
            </div>
          </div>

          {/* Operational Atelier Address */}
          <div className="rounded-[28px] border border-[var(--color-hairline)] bg-white/70 backdrop-blur-md p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-sand)] text-[var(--color-maroon)]">
                <MapPin className="h-6 w-6 text-[var(--color-terracotta)]" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-normal text-[var(--color-maroon)]">
                  Operational Atelier
                </h3>
                <p className="font-sans text-xs text-[var(--color-maroon)]/65 font-light mt-1">
                  Administrative headquarters & dispatch atelier (Consultations by prior appointment only).
                </p>
              </div>
              <div className="pt-2 text-xs font-sans text-[var(--color-maroon)]/80 leading-relaxed">
                <p className="font-semibold text-sm text-[var(--color-maroon)]">
                  14 Waterfield Road, Bandra West
                </p>
                <p>Mumbai 400050, Maharashtra, India</p>
                <p className="text-[11px] text-[var(--color-terracotta)] pt-1 flex items-center gap-1">
                  <Clock className="h-3 w-3 inline" /> Mon – Sun: 08:00 AM – 08:00 PM IST
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => openDrawer()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-maroon)] hover:bg-[var(--color-maroon)]/90 py-3 px-4 text-xs font-sans font-semibold uppercase tracking-wider text-white transition-colors cursor-pointer"
              >
                <span>Request Appointment</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Consultation Inquiry Form + Service Radius */}
        <EmergingSection className="rounded-[36px] border border-[var(--color-hairline)] bg-[var(--color-sand)]/20 p-8 sm:p-12 md:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Context & Guidelines */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-wider text-[var(--color-terracotta)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>The Booking Protocol</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[var(--color-maroon)] leading-tight">
                White-Glove Bridal Booking Experience
              </h2>
              <p className="font-sans text-sm text-[var(--color-maroon)]/75 font-light leading-relaxed">
                To guarantee exclusivity, Rumsha accepts only one bridal client per calendar slot. Submit your event parameters, and our concierge will generate your bespoke quotation within 24 hours.
              </p>

              <div className="space-y-3 pt-2 text-xs font-sans text-[var(--color-maroon)]/85">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-terracotta)] shrink-0 mt-0.5" />
                  <span>On-location service across Mumbai, Alibaug, Goa, Udaipur, Jaipur & Dubai</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-terracotta)] shrink-0 mt-0.5" />
                  <span>Zero account registration required — seamless direct guest inquiries</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-terracotta)] shrink-0 mt-0.5" />
                  <span>Secure digital advance deposits via RBI-regulated gateways</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/80 border border-[var(--color-hairline)] space-y-2">
                <span className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-terracotta)] font-bold">
                  Quick Access
                </span>
                <p className="font-serif text-base text-[var(--color-maroon)]">
                  Prefer direct calendar booking?
                </p>
                <button
                  type="button"
                  onClick={() => openDrawer()}
                  className="text-xs font-sans font-semibold text-[var(--color-terracotta)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  Open Booking Drawer Now →
                </button>
              </div>
            </div>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-[32px] p-6 sm:p-10 border border-[var(--color-hairline)] shadow-sm">
              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="h-14 w-14 rounded-full bg-[var(--color-sand)] text-[var(--color-maroon)] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-8 w-8 text-[var(--color-terracotta)]" />
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-[var(--color-maroon)]">
                    Inquiry Received
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/70 max-w-md mx-auto font-light leading-relaxed">
                    Thank you, {formData.name || "Client"}. Our bridal concierge has received your request and will contact you via WhatsApp and email within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="text-xs font-sans font-semibold text-[var(--color-terracotta)] hover:underline pt-2 cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[var(--color-maroon)]">
                      Submit Event Details
                    </h3>
                    <p className="font-sans text-xs text-[var(--color-maroon)]/65 font-light mt-0.5">
                      Receive an itemized bespoke quotation and date confirmation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] uppercase tracking-wider font-semibold text-[var(--color-maroon)]/80">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-alabaster)]/60 text-xs font-sans text-[var(--color-maroon)] focus:outline-none focus:border-[var(--color-maroon)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] uppercase tracking-wider font-semibold text-[var(--color-maroon)]/80">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-alabaster)]/60 text-xs font-sans text-[var(--color-maroon)] focus:outline-none focus:border-[var(--color-maroon)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] uppercase tracking-wider font-semibold text-[var(--color-maroon)]/80">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ananya@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-alabaster)]/60 text-xs font-sans text-[var(--color-maroon)] focus:outline-none focus:border-[var(--color-maroon)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-sans text-[11px] uppercase tracking-wider font-semibold text-[var(--color-maroon)]/80">
                        Event Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.eventDate}
                        onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-alabaster)]/60 text-xs font-sans text-[var(--color-maroon)] focus:outline-none focus:border-[var(--color-maroon)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-sans text-[11px] uppercase tracking-wider font-semibold text-[var(--color-maroon)]/80">
                      Service Category
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-alabaster)]/60 text-xs font-sans text-[var(--color-maroon)] focus:outline-none focus:border-[var(--color-maroon)]"
                    >
                      <option value="bridal">Haute Couture Bridal Package</option>
                      <option value="engagement">Cocktail & Sangeet Glam</option>
                      <option value="reception">Royal Reception Masterpiece</option>
                      <option value="editorial">Editorial / Commercial Campaign</option>
                      <option value="destination">Multi-Day Destination Wedding</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-sans text-[11px] uppercase tracking-wider font-semibold text-[var(--color-maroon)]/80">
                      Venue & Special Requests
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Mention venue hotel/city, required readiness time, guest count, or outfit palette..."
                      className="w-full px-4 py-3 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-alabaster)]/60 text-xs font-sans text-[var(--color-maroon)] focus:outline-none focus:border-[var(--color-maroon)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-[var(--color-maroon)] hover:bg-[var(--color-maroon)]/90 text-white font-sans text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send Inquiry to Atelier</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </EmergingSection>

        {/* FAQs */}
        <EmergingSection className="space-y-8 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--color-maroon)] flex items-center justify-center gap-2">
              <HelpCircle className="h-5 w-5 text-[var(--color-terracotta)]" />
              Frequently Addressed Inquiries
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/70 font-light">
              Everything you need to know about our traveling service model and quotation flow.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--color-hairline)] bg-white/70 backdrop-blur-sm p-6 shadow-sm space-y-2"
              >
                <h3 className="font-serif text-lg font-normal text-[var(--color-maroon)]">
                  {faq.q}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/75 font-light leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </EmergingSection>

      </div>
    </div>
  );
}
