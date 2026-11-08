"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { HomeNavbar, HomeFooter, secondaryNavLinks } from "@/components/home";

const faqs = [
  {
    q: "Which medical imaging modalities are supported?",
    a: "MedVision AI natively processes DICOM v3.0 datasets across Magnetic Resonance Imaging (MRI), Computed Tomography (CT), Positron Emission Tomography (PET-CT), and digital Histopathology whole slide images (WSI).",
  },
  {
    q: "Is MedVision AI certified under HIPAA and HITECH?",
    a: "Yes. All data in transit is encrypted using TLS 1.3, and persistent volumes utilize AES-256 encryption. We sign binding Business Associate Agreements (BAAs) with all institutional healthcare clients and support automated HIPAA Safe Harbor de-identification.",
  },
  {
    q: "Does the AI make autonomous diagnostic decisions?",
    a: "No. MedVision AI is classified as a Clinical Decision Support (CDS) Software as a Medical Device (SaMD). All automated lesion segmentations, volumetric calculations, and contours must be reviewed and validated by a board-certified medical officer or radiologist.",
  },
  {
    q: "Can we connect our hospital PACS archive directly?",
    a: "Yes. MedVision AI features secure DICOM C-STORE and DICOMweb (WADO-RS / QIDO-RS / STOW-RS) proxy relays, allowing bidirectional study exchange with hospital PACS and Vendor Neutral Archives (VNAs).",
  },
  {
    q: "What user roles are available in the platform?",
    a: "We support three primary role tiers: Hospital Administrators (organization management, audit logs), Medical Officers (radiologists, oncologists, attending physicians), and Patients (secure diagnostic report viewing).",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F3] font-sans text-[#373435] flex flex-col justify-between">
      {/* Light Apple Liquid Glass Ambient Mesh */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-radial from-[#FFFFFF] via-[#F1F6F3] to-[#DFEBE4]" />
        <div className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-[#009966]/12 blur-[130px] mix-blend-multiply" />
        <div className="absolute top-1/3 -right-28 w-[580px] h-[580px] rounded-full bg-[#009966]/10 blur-[140px] mix-blend-multiply" />
      </div>

      {/* Floating Navbar matching Main Index Header with custom links */}
      <HomeNavbar links={secondaryNavLinks} />

      {/* Content */}
      <main className="relative z-10 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 sm:pb-24 flex-1">
        <div className="backdrop-blur-[45px] bg-white/[0.82] border border-white/90 shadow-[0_20px_60px_-15px_rgba(0,40,25,0.06),_0_10px_25px_-5px_rgba(0,0,0,0.02),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[32px] sm:rounded-[40px] p-6 sm:p-12 space-y-8">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#009966]/10 text-[#009966] text-xs font-semibold">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Common Questions</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#373435]">
              Frequently Asked Questions
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Find answers to common clinical, architectural, and regulatory inquiries regarding MedVision AI.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-white/80 bg-white/70 backdrop-blur-md overflow-hidden transition-all duration-200"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-4.5 text-left text-sm sm:text-base font-bold text-[#373435] hover:text-[#009966] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#009966]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4.5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Master High-Contrast Footer matching Main Index */}
      <HomeFooter />
    </div>
  );
}
