"use client";

import React, { useState } from "react";
import {
  HomeNavbar,
  HeroSection,
  HospitalTicker,
  DiagnosticChallengeSection,
  ClinicalPartnerSection,
  SolutionsAccordion,
  ReviewsSection,
  PricingSection,
  CtaBanner,
  ResearchGrid,
  HomeFooter,
  BookDemoModal,
} from "@/components/home";

export default function HomePage() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-[#FAF8F5] font-sans antialiased text-[#373435] overflow-x-hidden selection:bg-[#009966]/20 selection:text-[#007A52]">
      {/* Light Apple-style Liquid Ambient Mesh Background matching AGENTS.md Design System */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-radial from-[#FFFFFF] via-[#FAF8F5] to-[#EEF5F1]" />
        
        {/* Luminous Ambient Glow Orbs */}
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-[#009966]/10 blur-[140px] mix-blend-multiply" />
        <div className="absolute top-1/4 -right-32 w-[650px] h-[650px] rounded-full bg-[#009966]/8 blur-[150px] mix-blend-multiply" />
        <div className="absolute top-2/3 left-1/3 w-[580px] h-[580px] rounded-full bg-[#ED3237]/6 blur-[140px] mix-blend-multiply" />
        <div className="absolute -bottom-40 right-1/4 w-[600px] h-[600px] rounded-full bg-[#00A870]/8 blur-[130px] mix-blend-multiply" />

        {/* Subtle glass grain texture */}
        <div
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(0,0,0,0.8) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Floating Navbar with Book Demo Trigger */}
      <HomeNavbar onBookDemo={() => setIsDemoModalOpen(true)} />

      {/* Main Sections */}
      <main className="relative z-10">
        <HeroSection />
        <HospitalTicker />
        <DiagnosticChallengeSection />
        <ClinicalPartnerSection onBookDemo={() => setIsDemoModalOpen(true)} />
        <SolutionsAccordion />
        <ReviewsSection />
        <PricingSection />
        <CtaBanner onBookDemo={() => setIsDemoModalOpen(true)} />
        <ResearchGrid />
      </main>

      {/* High-Contrast Master Footer */}
      <HomeFooter />

      {/* Interactive Clinical Demo Booking Modal */}
      <BookDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  );
}
