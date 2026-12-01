"use client";

import React, { useState, useEffect, useActionState } from "react";
import Link from "next/link";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { ATELIER_SERVICES } from "@/lib/services";
import { usePublicServices } from "@/features/services/hooks/usePublicServices";
import { BookingCalendar } from "./BookingCalendar";
import { submitBookingAction } from "@/actions/booking";
import type { BookingActionResult } from "@/lib/schemas";
import { X, ArrowRight, ArrowLeft, Clock, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const initialActionState: BookingActionResult = {
  success: false,
};

export function BookingDrawer() {
  const { isOpen, closeDrawer, selectedServiceId, setSelectedServiceId } =
    useBookingDrawer();

  const [userStep, setUserStep] = useState<1 | 2 | 3>(1);
  const [chosenServiceId, setChosenServiceId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");

  // Live client-side form values & validation
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  const [formState, formAction, isPending] = useActionState(
    submitBookingAction,
    initialActionState
  );

  const { data: remoteServices, isLoading: isLoadingServices } = usePublicServices();

  // Harmonize remote services with atelier presentation, filtering inactive (never fall back to mock services)
  const availableServices = (remoteServices || [])
    .filter((s) => s.isActive !== false)
    .map((svc, idx) => {
      const matchedAtelier = ATELIER_SERVICES.find(
        (a) =>
          a.id === svc.id ||
          a.backendId === svc.id ||
          a.title.toLowerCase().includes(svc.name.toLowerCase())
      );
      return {
        id: svc.id,
        backendId: svc.id,
        index: String(idx + 1).padStart(2, "0"),
        title: svc.name,
        tagline:
          svc.description ||
          matchedAtelier?.tagline ||
          "Bespoke on-location couture artistry.",
        priceFormatted: `₹${svc.displayPrice || svc.basePrice || "10,000"}`,
        durationMinutes: svc.durationMinutes || 120,
      };
    });

  // Derive active service
  const activeServiceId =
    chosenServiceId || selectedServiceId || availableServices[0]?.id || "";
  const selectedService =
    availableServices.find((s) => s.id === activeServiceId) ||
    availableServices[0] ||
    null;

  // Derive active step
  const isCompleted = formState.success && !!formState.bookingId;
  const currentStep = isCompleted
    ? 4
    : userStep === 1 && selectedServiceId && !chosenServiceId
    ? 2
    : userStep;

  // Lock body scroll and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, closeDrawer]);

  // Client-side validation before submission
  const validateClientFields = (): boolean => {
    const errors: Record<string, string> = {};

    if (!clientName.trim() || clientName.trim().length < 2) {
      errors.clientName = "Full name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!clientEmail.trim() || !emailRegex.test(clientEmail.trim())) {
      errors.clientEmail = "Please enter a valid email address.";
    }

    const phoneRegex = /^(\+91|91)?[6-9]\d{9}$|^\+[1-9]\d{6,14}$/;
    if (!clientPhone.trim() || !phoneRegex.test(clientPhone.trim())) {
      errors.clientPhone =
        "Please enter a valid 10-digit mobile number (e.g. 9820012345) or +country code.";
    }

    if (!eventLocation.trim() || eventLocation.trim().length < 5) {
      errors.eventLocation =
        "Event address must be at least 5 characters (e.g. Hotel, Area, or City).";
    }

    if (!selectedDate) {
      errors.eventDate = "Please choose an appointment date.";
    }

    if (!selectedSlot) {
      errors.timeSlot = "Please select a preferred timeslot.";
    }

    setClientErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const isValid = validateClientFields();
    if (!isValid) {
      e.preventDefault();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[120] flex justify-end bg-[var(--color-maroon)]/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Atelier Appointment Reservation"
    >
      {/* Backdrop tap to close */}
      <div className="absolute inset-0" onClick={closeDrawer} />

      {/* Slide-Over Drawer Container with 48px Left Radius (Bottom-sheet rounded top on mobile) */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-xl h-full bg-[var(--color-alabaster)] rounded-t-[2rem] sm:rounded-t-none sm:rounded-l-[3rem] shadow-2xl border-l border-[var(--color-hairline)] flex flex-col z-10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Pull / Drag Indicator */}
        <div className="w-12 h-1 bg-[var(--color-maroon)]/20 rounded-full mx-auto mt-3 mb-0 sm:hidden" />

        {/* Drawer Header */}
        <div className="p-5 sm:p-10 pb-4 sm:pb-6 border-b border-[var(--color-hairline)] flex items-center justify-between">
          <div>
            <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
              Reservation Concierge · Step {currentStep} of 3
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[var(--color-maroon)]">
              {currentStep === 1 && "Choose Your Artistry"}
              {currentStep === 2 && "Select Date & Time"}
              {currentStep === 3 && "Event & Guest Details"}
              {currentStep === 4 && "Reservation Confirmed"}
            </h3>
          </div>

          <button
            onClick={closeDrawer}
            className="p-2 sm:p-2.5 rounded-full hover:bg-[var(--color-sand)] text-[var(--color-maroon)] transition-colors cursor-pointer"
            aria-label="Close booking drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Hairline Progress Indicator */}
        <div className="h-[2px] w-full bg-[var(--color-hairline)]">
          <div
            className="h-full bg-[var(--color-maroon)] transition-all duration-500"
            style={{
              width:
                currentStep === 1
                  ? "33%"
                  : currentStep === 2
                  ? "66%"
                  : "100%",
            }}
          />
        </div>

        {/* Scrollable Body Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-10 space-y-6">
          <AnimatePresence mode="wait">
            {/* STEP 1: SERVICE SELECTION */}
            {currentStep === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {isLoadingServices ? (
                  <div className="space-y-4">
                    {[1, 2].map((i) => (
                      <div
                        key={i}
                        className="h-28 rounded-2xl border border-[var(--color-hairline)] bg-[var(--color-sand)]/40 animate-pulse"
                      />
                    ))}
                  </div>
                ) : availableServices.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[var(--color-hairline)] bg-[var(--color-sand)]/30 p-8 text-center space-y-3">
                    <Sparkles className="h-6 w-6 text-[var(--color-terracotta)] mx-auto" />
                    <h4 className="font-serif text-xl text-[var(--color-maroon)]">
                      No services available
                    </h4>
                    <p className="font-sans text-xs text-[var(--color-maroon)]/70 leading-relaxed">
                      Our artistry services are currently being updated. Please contact us directly for bespoke booking inquiries.
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/contact"
                        onClick={closeDrawer}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--color-maroon)] px-5 py-2 font-sans text-xs uppercase tracking-wider text-[var(--color-maroon)] hover:bg-[var(--color-maroon)] hover:text-[var(--color-alabaster)] transition-all"
                      >
                        <span>Inquire Directly</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  availableServices.map((s) => {
                    const isChosen = selectedService?.id === s.id;
                    return (
                      <div
                        key={s.id}
                        onClick={() => {
                          setChosenServiceId(s.id);
                          setSelectedServiceId(s.id);
                        }}
                        className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                          isChosen
                            ? "border-[var(--color-maroon)] bg-[var(--color-sand)]/50 shadow-sm"
                            : "border-[var(--color-hairline)] bg-[var(--color-alabaster)] hover:border-[var(--color-maroon)]/40"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <span className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-terracotta)]">
                              {s.index}
                            </span>
                            <h4 className="font-serif text-xl font-normal text-[var(--color-maroon)]">
                              {s.title}
                            </h4>
                          </div>
                          <span className="font-serif text-lg font-medium text-[var(--color-maroon)]">
                            {s.priceFormatted}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-[var(--color-maroon)]/70 font-light leading-relaxed mb-3">
                          {s.tagline}
                        </p>
                        <div className="flex items-center gap-2 text-[11px] font-sans text-[var(--color-maroon)]/60">
                          <Clock className="h-3 w-3" />
                          <span>{s.durationMinutes} minutes dedicated artistry</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </motion.div>
            )}

            {/* STEP 2: DATE & TIME SELECTION */}
            {currentStep === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="p-4 rounded-xl bg-[var(--color-sand)]/40 border border-[var(--color-hairline)] flex items-center justify-between text-xs font-sans">
                  <span className="text-[var(--color-maroon)]/70">
                    Selected: <strong>{selectedService?.title}</strong> ({selectedService?.durationMinutes} min)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedServiceId(null);
                      setUserStep(1);
                    }}
                    className="text-[var(--color-terracotta)] underline hover:opacity-80 cursor-pointer"
                  >
                    Change
                  </button>
                </div>

                <BookingCalendar
                  selectedDate={selectedDate}
                  selectedSlot={selectedSlot}
                  onSelectDate={(date) => {
                    setSelectedDate(date);
                    setSelectedSlot("");
                    if (clientErrors.eventDate) {
                      setClientErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.eventDate;
                        return copy;
                      });
                    }
                  }}
                  onSelectSlot={(slot) => {
                    setSelectedSlot(slot);
                    if (clientErrors.timeSlot) {
                      setClientErrors((prev) => {
                        const copy = { ...prev };
                        delete copy.timeSlot;
                        return copy;
                      });
                    }
                  }}
                />

                {(clientErrors.eventDate || clientErrors.timeSlot) && (
                  <p className="text-xs text-[var(--color-terracotta)] font-sans">
                    {clientErrors.eventDate || clientErrors.timeSlot}
                  </p>
                )}
              </motion.div>
            )}

            {/* STEP 3: GUEST DETAILS & SERVER ACTION FORM */}
            {currentStep === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <form
                  action={formAction}
                  onSubmit={handleFormSubmit}
                  className="space-y-6"
                >
                  {/* Hidden Fields for Server Action */}
                  <input
                    type="hidden"
                    name="serviceId"
                    value={selectedService?.id || ""}
                  />
                  <input type="hidden" name="eventDate" value={selectedDate} />
                  <input type="hidden" name="timeSlot" value={selectedSlot} />

                  {/* Honeypot field for bot mitigation */}
                  <input
                    type="text"
                    name="website"
                    autoComplete="off"
                    tabIndex={-1}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Booking Recap Bar */}
                  <div className="p-4 rounded-xl bg-[var(--color-sand)]/50 border border-[var(--color-hairline)] flex items-center justify-between text-xs font-sans text-[var(--color-maroon)]">
                    <div>
                      <p className="font-medium">{selectedService?.title}</p>
                      <p className="text-[var(--color-maroon)]/60 text-[11px]">
                        {selectedDate} · {selectedSlot}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setUserStep(2)}
                      className="text-[var(--color-terracotta)] underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>

                  {/* Server or Global Error Banner */}
                  {formState.message && !formState.success && (
                    <div className="p-3.5 rounded-xl bg-[var(--color-terracotta)]/10 border border-[var(--color-terracotta)]/20 text-[var(--color-terracotta)] text-xs font-sans flex items-start gap-2.5">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>{formState.message}</span>
                    </div>
                  )}

                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block font-sans text-xs uppercase tracking-wider text-[var(--color-maroon)]/70">
                      Full Name *
                    </label>
                    <input
                      required
                      name="clientName"
                      type="text"
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        if (clientErrors.clientName) {
                          setClientErrors((prev) => {
                            const copy = { ...prev };
                            delete copy.clientName;
                            return copy;
                          });
                        }
                      }}
                      placeholder="e.g. Radhika Singhania"
                      className={`w-full bg-transparent border-b py-2 text-sm text-[var(--color-maroon)] placeholder-[var(--color-maroon)]/30 focus:outline-none transition-colors ${
                        clientErrors.clientName || formState.errors?.clientName
                          ? "border-[var(--color-terracotta)]"
                          : "border-[var(--color-hairline)] focus:border-[var(--color-maroon)]"
                      }`}
                    />
                    {(clientErrors.clientName || formState.errors?.clientName) && (
                      <p className="text-[11px] text-[var(--color-terracotta)] font-sans">
                        {clientErrors.clientName || formState.errors?.clientName?.[0]}
                      </p>
                    )}
                  </div>

                  {/* Contact Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block font-sans text-xs uppercase tracking-wider text-[var(--color-maroon)]/70">
                        Email Address *
                      </label>
                      <input
                        required
                        name="clientEmail"
                        type="email"
                        value={clientEmail}
                        onChange={(e) => {
                          setClientEmail(e.target.value);
                          if (clientErrors.clientEmail) {
                            setClientErrors((prev) => {
                              const copy = { ...prev };
                              delete copy.clientEmail;
                              return copy;
                            });
                          }
                        }}
                        placeholder="radhika@example.com"
                        className={`w-full bg-transparent border-b py-2 text-sm text-[var(--color-maroon)] placeholder-[var(--color-maroon)]/30 focus:outline-none transition-colors ${
                          clientErrors.clientEmail || formState.errors?.clientEmail
                            ? "border-[var(--color-terracotta)]"
                            : "border-[var(--color-hairline)] focus:border-[var(--color-maroon)]"
                        }`}
                      />
                      {(clientErrors.clientEmail || formState.errors?.clientEmail) && (
                        <p className="text-[11px] text-[var(--color-terracotta)] font-sans">
                          {clientErrors.clientEmail || formState.errors?.clientEmail?.[0]}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="block font-sans text-xs uppercase tracking-wider text-[var(--color-maroon)]/70">
                        Phone (WhatsApp) *
                      </label>
                      <input
                        required
                        name="clientPhone"
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => {
                          setClientPhone(e.target.value);
                          if (clientErrors.clientPhone) {
                            setClientErrors((prev) => {
                              const copy = { ...prev };
                              delete copy.clientPhone;
                              return copy;
                            });
                          }
                        }}
                        placeholder="9820012345 or +91..."
                        className={`w-full bg-transparent border-b py-2 text-sm text-[var(--color-maroon)] placeholder-[var(--color-maroon)]/30 focus:outline-none transition-colors ${
                          clientErrors.clientPhone || formState.errors?.clientPhone
                            ? "border-[var(--color-terracotta)]"
                            : "border-[var(--color-hairline)] focus:border-[var(--color-maroon)]"
                        }`}
                      />
                      {(clientErrors.clientPhone || formState.errors?.clientPhone) && (
                        <p className="text-[11px] text-[var(--color-terracotta)] font-sans">
                          {clientErrors.clientPhone || formState.errors?.clientPhone?.[0]}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Venue / Location (Solid 5+ chars validation) */}
                  <div className="space-y-1.5">
                    <label className="block font-sans text-xs uppercase tracking-wider text-[var(--color-maroon)]/70">
                      Venue / Destination Address (Min 5 chars) *
                    </label>
                    <input
                      required
                      minLength={5}
                      name="eventLocation"
                      type="text"
                      value={eventLocation}
                      onChange={(e) => {
                        setEventLocation(e.target.value);
                        if (clientErrors.eventLocation) {
                          setClientErrors((prev) => {
                            const copy = { ...prev };
                            delete copy.eventLocation;
                            return copy;
                          });
                        }
                      }}
                      placeholder="e.g. Taj Lake Palace, Udaipur / Residence, Bandra West"
                      className={`w-full bg-transparent border-b py-2 text-sm text-[var(--color-maroon)] placeholder-[var(--color-maroon)]/30 focus:outline-none transition-colors ${
                        clientErrors.eventLocation || formState.errors?.eventLocation
                          ? "border-[var(--color-terracotta)]"
                          : "border-[var(--color-hairline)] focus:border-[var(--color-maroon)]"
                      }`}
                    />
                    {(clientErrors.eventLocation || formState.errors?.eventLocation) && (
                      <p className="text-[11px] text-[var(--color-terracotta)] font-sans">
                        {clientErrors.eventLocation || formState.errors?.eventLocation?.[0]}
                      </p>
                    )}
                  </div>

                  {/* Special Notes */}
                  <div className="space-y-1.5">
                    <label className="block font-sans text-xs uppercase tracking-wider text-[var(--color-maroon)]/70">
                      Skin Notes or Vision Requests
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your outfit palette, sensitive skin needs, or photographer schedule..."
                      className="w-full bg-transparent border-b border-[var(--color-hairline)] focus:border-[var(--color-maroon)] py-2 text-sm text-[var(--color-maroon)] placeholder-[var(--color-maroon)]/30 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button with Premium Glowing Gradient */}
                  <button
                    type="submit"
                    disabled={isPending}
                    className="relative overflow-hidden w-full rounded-full btn-premium-gradient animate-glow-pulse py-4 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-alabaster)] hover:scale-[1.01] active:scale-[0.98] transition-all shadow-[var(--shadow-glow-md)] hover:shadow-[var(--shadow-glow-lg)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 border border-white/20 select-none"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    />
                    {isPending ? (
                      <span>Reserving Date with Concierge...</span>
                    ) : (
                      <>
                        <span>Submit Reservation Request</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            )}

            {/* STEP 4: SUCCESS CONFIRMATION */}
            {currentStep === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center text-center space-y-6"
              >
                <div className="h-16 w-16 rounded-full bg-[var(--color-maroon)]/10 text-[var(--color-maroon)] flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8" />
                </div>

                <div className="space-y-2">
                  <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-[var(--color-terracotta)] font-medium">
                    Atelier Booking Received
                  </span>
                  <h4 className="font-serif text-3xl font-normal text-[var(--color-maroon)]">
                    Your appointment is requested.
                  </h4>
                  <p className="font-sans text-xs text-[var(--color-maroon)]/70 max-w-sm mx-auto leading-relaxed font-light">
                    Reference Code:{" "}
                    <strong className="text-[var(--color-maroon)]">
                      {formState.bookingId}
                    </strong>
                  </p>
                </div>

                {/* Recap Card */}
                <div className="w-full p-5 rounded-2xl bg-[var(--color-sand)]/50 border border-[var(--color-hairline)] text-left text-xs font-sans space-y-2.5">
                  <div className="flex justify-between">
                    <span className="text-[var(--color-maroon)]/60">Service</span>
                    <span className="font-medium text-[var(--color-maroon)]">
                      {selectedService?.title}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-maroon)]/60">Date & Slot</span>
                    <span className="font-medium text-[var(--color-maroon)]">
                      {selectedDate} · {selectedSlot}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--color-maroon)]/60">Concierge SLA</span>
                    <span className="font-medium text-[var(--color-terracotta)]">
                      Direct WhatsApp confirmation within 4 hrs
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeDrawer}
                  className="rounded-full border border-[var(--color-maroon)] px-8 py-3 font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)] hover:bg-[var(--color-maroon)] hover:text-[var(--color-alabaster)] transition-all cursor-pointer active:scale-95"
                >
                  Return to Atelier Spread
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Drawer Bottom Navigation (For Steps 1 & 2) */}
        {currentStep < 3 && (
          <div className="p-4 sm:p-8 border-t border-[var(--color-hairline)] flex items-center justify-between">
            {currentStep === 2 ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedServiceId(null);
                  setUserStep(1);
                }}
                className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wider text-[var(--color-maroon)]/70 hover:text-[var(--color-maroon)] cursor-pointer py-2 px-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              disabled={
                (currentStep === 1 && (!selectedService || isLoadingServices)) ||
                (currentStep === 2 && (!selectedDate || !selectedSlot))
              }
              onClick={() => {
                if (currentStep === 1 && selectedService) setUserStep(2);
                else if (currentStep === 2 && selectedDate && selectedSlot)
                  setUserStep(3);
              }}
              className="inline-flex items-center gap-2 rounded-full btn-premium-gradient px-7 py-3 font-sans text-xs uppercase tracking-[0.18em] text-[var(--color-alabaster)] shadow-[var(--shadow-glow-sm)] hover:shadow-[var(--shadow-glow-md)] transition-all disabled:opacity-40 disabled:pointer-events-none cursor-pointer active:scale-95"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
