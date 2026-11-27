"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useBookingDrawer } from "@/components/providers/BookingDrawerContext";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[var(--color-alabaster)]/90 backdrop-blur-md border-b border-[var(--color-hairline)] py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 flex items-center justify-between">
          {/* Monogram */}
          <Link
            href="/"
            className="group flex items-baseline gap-2 text-[var(--color-maroon)] transition-opacity hover:opacity-85"
          >
            <span className="font-serif text-2xl md:text-3xl tracking-widest font-semibold uppercase">
              AANYA RAO
            </span>
            <span className="text-[10px] tracking-[0.25em] uppercase font-sans text-[var(--color-terracotta)] font-medium">
              ATELIER
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-10">
            <a
              href="#works"
              className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)]/80 hover:text-[var(--color-maroon)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[var(--color-maroon)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Selected Works
            </a>
            <a
              href="#services"
              className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)]/80 hover:text-[var(--color-maroon)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[var(--color-maroon)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Services Menu
            </a>
            <a
              href="#process"
              className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)]/80 hover:text-[var(--color-maroon)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[var(--color-maroon)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              The Craft
            </a>
            <a
              href="#accolades"
              className="font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-maroon)]/80 hover:text-[var(--color-maroon)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[var(--color-maroon)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform"
            >
              Accolades
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => openDrawer()}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[var(--color-maroon)] px-6 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-alabaster)] shadow-sm hover:bg-[var(--color-terracotta)] transition-all duration-300 active:scale-95 cursor-pointer"
            >
              Book Appointment
            </button>

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-[var(--color-maroon)] focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[var(--color-alabaster)] pt-28 px-8 flex flex-col justify-between pb-12 md:hidden"
          >
            <div className="flex flex-col space-y-8">
              <a
                href="#works"
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl text-[var(--color-maroon)] hover:italic transition-all"
              >
                Selected Works
              </a>
              <a
                href="#services"
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl text-[var(--color-maroon)] hover:italic transition-all"
              >
                Services Menu
              </a>
              <a
                href="#process"
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl text-[var(--color-maroon)] hover:italic transition-all"
              >
                The Craft & Process
              </a>
              <a
                href="#accolades"
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl text-[var(--color-maroon)] hover:italic transition-all"
              >
                Press & Accolades
              </a>
            </div>

            <div className="pt-6 border-t border-[var(--color-hairline)] flex flex-col gap-4">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openDrawer();
                }}
                className="w-full rounded-full bg-[var(--color-maroon)] py-3 text-center font-sans text-xs uppercase tracking-[0.2em] text-[var(--color-alabaster)]"
              >
                Book Appointment
              </button>
              <p className="text-center text-xs text-[var(--color-maroon)]/60 font-sans">
                Atelier Bandra West, Mumbai · Global Travel
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
