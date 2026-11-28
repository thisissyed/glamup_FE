"use client";

import React from "react";
import { Sparkles, Lock } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 sm:py-24 bg-[var(--color-alabaster)] text-[var(--color-maroon)]">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-sand)]/60 px-4 py-1.5 text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[var(--color-terracotta)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Data Protection & Privacy</span>
          </div>
          <h1 className="font-serif text-3xl xs:text-4xl sm:text-5xl font-normal tracking-tight text-[var(--color-maroon)] leading-[1.05]">
            Privacy & Data Security Policy
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/70 max-w-lg mx-auto font-light leading-relaxed">
            Effective Date: January 1, 2026 · Compliant with the Information Technology Act, 2000 and Digital Personal Data Protection standards.
          </p>
        </div>

        {/* Policy Content */}
        <div className="space-y-10 rounded-[32px] border border-[var(--color-hairline)] bg-white/70 backdrop-blur-md p-8 sm:p-12 shadow-sm font-sans text-xs sm:text-sm text-[var(--color-maroon)]/85 leading-relaxed font-light">
          
          {/* Overview */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">01.</span>
              Our Commitment to Privacy
            </h2>
            <p>
              At <strong>Rumsha Rao Atelier</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), we hold client confidentiality and trust in the highest regard. This Privacy Policy delineates how personal information is collected, safeguarded, utilized, and disclosed when you visit our website, submit booking inquiries, or engage our on-location beauty services.
            </p>
          </section>

          {/* Data Collected */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">02.</span>
              Information We Collect
            </h2>
            <p>
              We collect information strictly necessary to provide bespoke artistry and seamless concierge logistics:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Personal Identifiers:</strong> Your full name, mobile / WhatsApp contact number, and email address.</li>
              <li><strong>Event & Logistics Details:</strong> Event dates, scheduled morning call times, venue coordinates, hotel suite information, and bridal look preferences.</li>
              <li><strong>Dermatological Disclosures:</strong> Information voluntarily provided concerning skin sensitivities, allergies, or prior treatments to protect your health during application.</li>
              <li><strong>Digital Communication Records:</strong> Notes, quotation approvals, and chat logs exchanged with our bridal concierge.</li>
            </ul>
          </section>

          {/* Payment Security */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">03.</span>
              Digital Payment & Transaction Security
            </h2>
            <div className="p-4 rounded-xl bg-[var(--color-sand)]/30 border border-[var(--color-hairline)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--color-terracotta)] font-semibold text-xs">
                <Lock className="h-4 w-4" />
                <span>Zero Card / Bank Credential Storage</span>
              </div>
              <p>
                <strong>Rumsha Rao Atelier never collects or stores complete debit/credit card numbers, CVVs, or UPI PINs on our servers.</strong>
              </p>
            </div>
            <p className="pt-2">
              All digital payment transactions (UPI QR codes, net banking, or debit/credit cards) are processed through RBI-authorized, certified PCI-DSS Level 1 compliant payment gateway providers (such as Razorpay). Information transmitted during transactions is protected using 256-bit TLS encryption.
            </p>
          </section>

          {/* Purpose of Processing */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">04.</span>
              Purpose of Processing
            </h2>
            <p>Your personal data is utilized solely for:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Reviewing calendar availability and preparing personalized service quotations.</li>
              <li>Coordinating arrival logistics and on-location call times on your event day.</li>
              <li>Transmitting transactional receipts, booking confirmations, and appointment reminders.</li>
              <li>Internal quality assurance and compliance with tax and financial record-keeping standards.</li>
            </ul>
            <p className="pt-1">
              <strong>We do not sell, rent, lease, or monetize your personal information to third-party advertisers or brokers under any circumstance.</strong>
            </p>
          </section>

          {/* Photography & Media Privacy */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">05.</span>
              Photography & Digital Media Consent
            </h2>
            <p>
              As a creative bridal atelier, visual portfolio demonstration is central to our craft. However, we deeply respect personal privacy:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>We will always seek verbal or written comfort prior to sharing behind-the-scenes transformations.</li>
              <li>Clients wishing for absolute privacy (e.g. exclusive private weddings or non-disclosure) may request full media exclusion in writing prior to their appointment.</li>
              <li>You may request the removal of any published photograph or reel featuring your likeness at any time by emailing our concierge desk.</li>
            </ul>
          </section>

          {/* Client Rights & Grievance Officer */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">06.</span>
              User Rights & Grievance Redressal
            </h2>
            <p>
              In accordance with applicable law, you possess the right to access, rectify, or request erasure of your personal contact records stored within our booking system.
            </p>
            <div className="p-4 rounded-xl bg-white border border-[var(--color-hairline)] space-y-1 text-xs">
              <p className="font-semibold text-[var(--color-maroon)]">Designated Grievance & Privacy Officer:</p>
              <p>Rumsha Rao Atelier (Rumsha&apos;s Makeup Artistry)</p>
              <p>Address: 14 Waterfield Road, Bandra West, Mumbai 400050, Maharashtra, India</p>
              <p>Email: <a href="mailto:concierge@rumsharaoatelier.com" className="text-[var(--color-terracotta)] underline">concierge@rumsharaoatelier.com</a></p>
              <p>Phone: +91 (0) 98200 12345</p>
            </div>
          </section>

        </div>

      </div>
    </div>
  );
}
