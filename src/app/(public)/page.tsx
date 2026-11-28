import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { CredibilityMarquee } from "@/components/sections/CredibilityMarquee";
import { WorksGallery } from "@/components/gallery/WorksGallery";
import { ReelSpotlightCard } from "@/components/sections/ReelSpotlightCard";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { EditorialFooter } from "@/components/sections/EditorialFooter";
import { EmergingSection } from "@/components/ui/EmergingSection";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-alabaster)] overflow-x-hidden">
      {/* 01. Hero Spread with Parallax Arch - Clean, pristine landing presentation */}
      <HeroSection />

      {/* 02. Credibility Infinite Marquee with subtle emergence */}
      <EmergingSection startScale={0.96} startY={20}>
        <CredibilityMarquee />
      </EmergingSection>

      {/* 03. Selected Works Gallery & Lightbox */}
      <EmergingSection id="works" startScale={0.94} startY={32}>
        <WorksGallery />
      </EmergingSection>

      {/* 04. Haute Couture In Motion · Viral Reel Spotlight */}
      <EmergingSection id="reels" startScale={0.93} startY={36}>
        <ReelSpotlightCard />
      </EmergingSection>

      {/* 05. Services Menu Accordion */}
      <EmergingSection id="services" startScale={0.94} startY={32}>
        <ServicesAccordion />
      </EmergingSection>

      {/* 06. The Craft & Methodology */}
      <EmergingSection id="process" startScale={0.94} startY={32}>
        <ProcessSection />
      </EmergingSection>

      {/* 07. Testimonials & Metrics */}
      <EmergingSection id="accolades" startScale={0.94} startY={32}>
        <TestimonialsSection />
      </EmergingSection>

      {/* 08. Closing Statement & Minimalist Footer */}
      <EditorialFooter />
    </div>
  );
}
