import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { CredibilityMarquee } from "@/components/sections/CredibilityMarquee";
import { WorksGallery } from "@/components/gallery/WorksGallery";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { EditorialFooter } from "@/components/sections/EditorialFooter";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-alabaster)]">
      {/* 01. Hero Spread with Parallax Arch */}
      <HeroSection />

      {/* 02. Credibility Infinite Marquee */}
      <CredibilityMarquee />

      {/* 03. Selected Works Gallery & Lightbox */}
      <WorksGallery />

      {/* 04. Services Menu Accordion */}
      <ServicesAccordion />

      {/* 05. The Craft & Methodology */}
      <ProcessSection />

      {/* 06. Testimonials & Metrics */}
      <TestimonialsSection />

      {/* 07. Closing Statement & Minimalist Footer */}
      <EditorialFooter />
    </div>
  );
}
