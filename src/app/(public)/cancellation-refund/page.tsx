"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, AlertTriangle, Clock, ShieldCheck } from "lucide-react";

export default function CancellationRefundPage() {
  return (
    <div className="py-16 sm:py-24 bg-[var(--color-alabaster)] text-[var(--color-maroon)]">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-hairline)] bg-[var(--color-sand)]/60 px-4 py-1.5 text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[var(--color-terracotta)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Transparent Booking Policies</span>
          </div>
          <h1 className="font-serif text-3xl xs:text-4xl sm:text-5xl font-normal tracking-tight text-[var(--color-maroon)] leading-[1.05]">
            Cancellation & Refund Policy
          </h1>
          <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/70 max-w-lg mx-auto font-light leading-relaxed">
            Effective Date: January 1, 2026 · Clearly defining our slot reservation, rescheduling parameters, and advance deposit refund timelines.
          </p>
        </div>

        {/* Highlight Callout Box: 48-Hour Deposit Rule */}
        <div className="rounded-[28px] border-2 border-[var(--color-terracotta)]/30 bg-gradient-to-br from-[var(--color-sand)]/40 to-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-[var(--color-maroon)] text-white shrink-0 mt-0.5">
              <AlertTriangle className="h-6 w-6 text-amber-300" />
            </div>
            <div className="space-y-2">
              <span className="font-sans text-[11px] uppercase tracking-widest font-bold text-[var(--color-terracotta)]">
                Crucial Policy Summary
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] leading-snug">
                Advance Deposit Non-Refundability Within 48 Hours
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[var(--color-maroon)]/80 font-light leading-relaxed">
                <strong>Advance reservation deposits are strictly non-refundable if the booking is canceled within 48 hours of the scheduled event date and call time.</strong> Because Rumsha Rao reserves each calendar date exclusively and declines competing inquiries, cancellations inside 48 hours cause irreversible slot loss.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-10 rounded-[32px] border border-[var(--color-hairline)] bg-white/70 backdrop-blur-md p-8 sm:p-12 shadow-sm font-sans text-xs sm:text-sm text-[var(--color-maroon)]/85 leading-relaxed font-light">
          
          {/* Section 1 */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">01.</span>
              Nature of Advance Reservation Deposit
            </h2>
            <p>
              When your customized quotation is approved, an advance deposit (typically 30% to 50% of the total artistry fee, as specified in your quotation) is required to lock your event date on Rumsha Rao&apos;s master calendar.
            </p>
            <p>
              Once your deposit is verified, your date is locked, travel arrangements are blocked, and all other prospective inquiries for that time window are formally declined.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">02.</span>
              Cancellation Windows & Eligibility
            </h2>
            
            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-2xl bg-[var(--color-sand)]/30 border border-[var(--color-hairline)] space-y-1.5">
                <div className="flex items-center gap-2 text-[var(--color-maroon)] font-semibold text-xs sm:text-sm">
                  <Clock className="h-4 w-4 text-[var(--color-terracotta)]" />
                  <span>A. Cancellation More Than 48 Hours Prior to Event Date</span>
                </div>
                <p className="text-xs text-[var(--color-maroon)]/75">
                  If written cancellation notice is received more than 48 hours before the scheduled event start time, the Client may choose:
                </p>
                <ul className="list-disc pl-5 text-xs text-[var(--color-maroon)]/75 space-y-1 pt-1">
                  <li><strong>Credit Note / Transfer:</strong> 100% of the deposit credited toward an alternate date within six (6) months, subject to calendar availability.</li>
                  <li><strong>Monetary Refund:</strong> A partial refund equal to the advance deposit minus a 15% date-holding and administrative fee.</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-red-50/60 border border-red-200 space-y-1.5">
                <div className="flex items-center gap-2 text-red-900 font-semibold text-xs sm:text-sm">
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                  <span>B. Cancellation Within 48 Hours of Event Date</span>
                </div>
                <p className="text-xs text-red-950/80">
                  Cancellations initiated less than 48 hours prior to the call time are <strong>100% non-refundable</strong>. No credit vouchers or cash refunds will be issued, as the Atelier cannot re-book the reserved slot on immediate notice.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">03.</span>
              Rescheduling Protocol
            </h2>
            <p>
              We understand wedding timelines and auspicious muhurthams can occasionally shift:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Advance Notice:</strong> Clients may request one (1) date change with no penalty if requested at least <strong>7 calendar days</strong> prior to the original event date.</li>
              <li><strong>Subject to Calendar:</strong> The new date is strictly subject to Rumsha&apos;s existing bookings. If the requested alternate date is unavailable, standard cancellation terms apply.</li>
              <li><strong>Destination Flights/Logistics:</strong> Any non-refundable travel or hotel bookings already purchased for destination events remain the responsibility of the Client.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">04.</span>
              Artist Guarantee & Extraordinary Circumstances
            </h2>
            <div className="p-4 rounded-2xl bg-[var(--color-sand)]/30 border border-[var(--color-hairline)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--color-terracotta)] font-semibold text-xs">
                <ShieldCheck className="h-4 w-4" />
                <span>Our Uncompromising Commitment to You</span>
              </div>
              <p>
                In the rare, unprecedented event that Rumsha Rao is physically unable to personally fulfill your appointment due to severe sudden medical incapacity or force majeure acts of God:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                <li><strong>Option 1 (Full 100% Refund):</strong> Immediate 100% refund of all advance deposits and monies paid, processed within 48 hours.</li>
                <li><strong>Option 2 (Verified Master Replacement):</strong> Provision of a trusted, senior associate artist of equivalent editorial pedigree, subject to your express written acceptance.</li>
              </ul>
            </div>
          </section>

          {/* Section 5 */}
          <section className="space-y-3 pb-8 border-b border-[var(--color-hairline)]">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">05.</span>
              Refund Processing Methods & Timelines
            </h2>
            <p>
              Where a monetary refund is approved under this policy:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>Method:</strong> Refunds are remitted directly to the original payment source (UPI account, net banking, or debit/credit card).</li>
              <li><strong>Timeline:</strong> Remittances are initiated within <strong>5 to 7 business days</strong> following written approval. (Bank processing and settlement cycles may require an additional 2–3 working days depending on your bank).</li>
              <li><strong>Written Receipt:</strong> A digital refund confirmation statement with transaction reference ID will be emailed to your registered address.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-[var(--color-maroon)] flex items-center gap-2.5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">06.</span>
              How to Submit a Cancellation or Refund Request
            </h2>
            <p>
              All cancellation and refund requests must be delivered in formal writing to prevent ambiguity. Telephone calls or verbal messages alone do not constitute official cancellation notice.
            </p>
            <div className="p-4 rounded-xl bg-white border border-[var(--color-hairline)] space-y-1.5 text-xs">
              <p className="font-semibold text-[var(--color-maroon)]">Official Concierge Cancellation Desk:</p>
              <p>Email: <a href="mailto:concierge@rumsharaoatelier.com" className="text-[var(--color-terracotta)] underline">concierge@rumsharaoatelier.com</a></p>
              <p>Subject Line: <em>&ldquo;Cancellation Request – Booking ID #[Your-ID] – [Client Name]&rdquo;</em></p>
              <p>WhatsApp Desk: +91 (0) 98200 12345</p>
            </div>
          </section>

        </div>

        {/* Back navigation */}
        <div className="text-center pt-4">
          <Link
            href="/terms"
            className="text-xs font-sans text-[var(--color-maroon)]/70 hover:text-[var(--color-terracotta)] underline transition-colors"
          >
            ← View General Terms & Conditions of Artistry
          </Link>
        </div>

      </div>
    </div>
  );
}
