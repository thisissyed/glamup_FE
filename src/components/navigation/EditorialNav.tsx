"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { Menu, X, Calendar, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GlowingCTAButton } from "@/components/ui/button";

export function EditorialNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openDrawer } = useBookingDrawer();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/#works", label: "Selected Works", count: "01" },
    { href: "/#services", label: "Services Menu", count: "02" },
    { href: "/about", label: "The Atelier", count: "03" },
    { href: "/contact", label: "Concierge", count: "04" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[var(--color-alabaster)]/90 backdrop-blur-md border-b border-[var(--color-hairline)] py-3 sm:py-4 shadow-sm"
            : "bg-transparent py-5 sm:py-6"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12 flex items-center justify-between">
          {/* Monogram */}
          <Link
            href="/"
            className="group flex items-baseline gap-2 text-[var(--color-maroon)] transition-opacity hover:opacity-85"
          >
            <span className="font-serif text-xl sm:text-2xl md:text-3xl tracking-widest font-semibold uppercase">
              Rumsha
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase font-sans text-[var(--color-terracotta)] font-medium">
              ATELIER
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)]/80 hover:text-[var(--color-maroon)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[var(--color-maroon)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3 sm:gap-4">
            <GlowingCTAButton
              onClick={() => openDrawer()}
              size="sm"
              className="hidden sm:inline-flex"
            >
              Book Appointment
            </GlowingCTAButton>

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[var(--color-maroon)] rounded-full hover:bg-[var(--color-sand)]/60 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Sticky Mobile Quick Action Bar (visible on mobile when scrolled) */}
      <AnimatePresence>
        {scrolled && !mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed bottom-4 left-4 right-4 z-40"
          >
            <div className="bg-[var(--color-alabaster)]/95 backdrop-blur-lg border border-[var(--color-hairline)] p-2 rounded-full shadow-2xl flex items-center justify-between gap-3">
              <div className="pl-4">
                <span className="font-serif text-xs font-medium text-[var(--color-maroon)] block leading-tight">
                  Rumsha Atelier
                </span>
                <span className="font-sans text-[9px] uppercase tracking-wider text-[var(--color-terracotta)] block">
                  Limited 2025/2026 Dates
                </span>
              </div>
              <GlowingCTAButton
                onClick={() => openDrawer()}
                size="sm"
                className="shrink-0 px-4 py-2 text-[10px]"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Reserve</span>
              </GlowingCTAButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[var(--color-alabaster)]/98 backdrop-blur-xl pt-24 px-6 flex flex-col justify-between pb-8 md:hidden overflow-y-auto"
          >
            {/* Pull indicator */}
            <div className="w-12 h-1 bg-[var(--color-maroon)]/20 rounded-full mx-auto -mt-2 mb-6" />

            <div className="flex flex-col space-y-6">
              <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[var(--color-terracotta)] font-medium">
                Menu Directory
              </span>

              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline justify-between py-2 border-b border-[var(--color-hairline-light)]"
                  >
                    <span className="font-serif text-2xl xs:text-3xl text-[var(--color-maroon)] group-hover:text-[var(--color-terracotta)] transition-colors">
                      {link.label}
                    </span>
                    <span className="font-sans text-xs text-[var(--color-terracotta)]/70">
                      {link.count}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="pt-6 border-t border-[var(--color-hairline)] flex flex-col gap-4 mt-8">
              <GlowingCTAButton
                onClick={() => {
                  setMobileOpen(false);
                  openDrawer();
                }}
                size="md"
                className="w-full text-center"
              >
                <Sparkles className="h-4 w-4" />
                <span>Reserve Appointment</span>
              </GlowingCTAButton>

              <div className="text-center space-y-1">
                <p className="text-xs font-serif text-[var(--color-maroon)] font-medium">
                  Atelier Bandra West, Mumbai
                </p>
                <p className="text-[10px] uppercase tracking-wider text-[var(--color-maroon)]/60 font-sans">
                  Available for Global Bridal Travel
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
