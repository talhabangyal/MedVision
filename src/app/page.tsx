"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { HomeNavbar } from "@/components/home/HomeNavbar";
import { HeroSection } from "@/components/home/HeroSection";
import { HospitalTicker } from "@/components/home/HospitalTicker";
import { DiagnosticChallengeSection } from "@/components/home/DiagnosticChallengeSection";
import { ClinicalPartnerSection } from "@/components/home/ClinicalPartnerSection";
import { SolutionsAccordion } from "@/components/home/SolutionsAccordion";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { PricingSection } from "@/components/home/PricingSection";
import { CtaBanner } from "@/components/home/CtaBanner";
import { ResearchGrid } from "@/components/home/ResearchGrid";
import { HomeFooter } from "@/components/home/HomeFooter";
import { LiquidMeshBackdrop } from "@/components/ui";

const BookDemoModal = dynamic(
  () => import("@/components/home/BookDemoModal").then((m) => m.BookDemoModal),
  { ssr: false }
);

export default function HomePage() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] overflow-x-clip selection:bg-[#009966]/20 selection:text-[#007A52]">
      {/* Apple Liquid Ambient Mesh Background */}
      <LiquidMeshBackdrop />

      {/* Floating Navbar */}
      <HomeNavbar />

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

      {/* High-Contrast Liquid Glass Footer */}
      <HomeFooter />

      {/* Lazy-Loaded Interactive Clinical Demo Booking Modal */}
      {isDemoModalOpen && (
        <BookDemoModal
          isOpen={isDemoModalOpen}
          onClose={() => setIsDemoModalOpen(false)}
        />
      )}
    </div>
  );
}
