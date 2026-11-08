"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ChevronDown, HelpCircle } from "lucide-react";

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
    <div className="relative min-h-screen w-full bg-[#F2F6F3] font-sans text-[#373435]">
      {/* Light Apple Liquid Glass Ambient Mesh */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-radial from-[#FFFFFF] via-[#F1F6F3] to-[#DFEBE4]" />
        <div className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-[#009966]/12 blur-[130px] mix-blend-multiply" />
        <div className="absolute top-1/3 -right-28 w-[580px] h-[580px] rounded-full bg-[#009966]/10 blur-[140px] mix-blend-multiply" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-[30px] bg-white/80 border-b border-white/80 shadow-[0_2px_15px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
            <Image
              src="/logo/logo.svg"
              alt="MedVision AI Logo"
              width={160}
              height={40}
              priority
              className="h-8 w-auto object-contain"
            />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/policies"
              className="text-xs font-semibold text-slate-600 hover:text-[#009966] transition-colors"
            >
              Policies
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 bg-white/75 hover:bg-white/95 border border-white/80 shadow-xs hover:text-[#009966] transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#009966]" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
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
    </div>
  );
}
