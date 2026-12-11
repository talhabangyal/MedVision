"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HelpCircle,
  ChevronDown,
  Search,
  Sparkles,
  FileText,
  ShieldCheck,
  Cpu,
  Layers,
  PhoneCall,
  Stethoscope,
  CheckCircle2,
  Lock,
} from "lucide-react";
import dynamic from "next/dynamic";
import { HomeNavbar, secondaryNavLinks } from "@/components/home/HomeNavbar";
import { HomeFooter } from "@/components/home/HomeFooter";
import { LiquidMeshBackdrop } from "@/components/ui";

const BookDemoModal = dynamic(
  () => import("@/components/home/BookDemoModal").then((m) => m.BookDemoModal),
  { ssr: false }
);

interface FAQItem {
  q: string;
  a: string;
  category: "all" | "explainer" | "imaging" | "security" | "integration";
  highlight?: string;
}

const faqDataset: FAQItem[] = [
  {
    category: "explainer",
    q: "How does MedVision AI explain complex radiology reports for patients?",
    a: "Our clinical language engine ingests raw radiology reports (PDFs, scanned text, or DICOM Structured Reports) and decomposes medical terminology into intuitive plain language. It maps dense medical phrases—like 'hypointense nodular focus' or 'vasogenic edema'—into everyday concepts without altering the radiologist's core diagnosis. It highlights what is normal, what needs follow-up, and generates customized questions for your next doctor's appointment.",
    highlight: "Plain-English translations anchored directly to radiologist impressions.",
  },
  {
    category: "imaging",
    q: "Which medical imaging modalities and file formats are supported?",
    a: "MedVision AI natively ingests DICOM v3.0 datasets across Magnetic Resonance Imaging (MRI: T1, T2, FLAIR, DWI/ADC), Computed Tomography (CT: contrast & non-contrast thin-slice), Positron Emission Tomography (PET-CT), Digital Radiography (X-Ray), Mammography (BI-RADS), and whole-slide Histopathology (WSI). We also support standard image formats (JPEG, PNG, TIFF) for preview.",
    highlight: "Universal DICOM v3.0 support across all 6 major hospital imaging modalities.",
  },
  {
    category: "security",
    q: "Is MedVision AI certified under HIPAA and HITECH standards?",
    a: "Yes. All data in transit is encrypted using TLS 1.3, and persistent volumes utilize AES-256 encryption. We sign binding Business Associate Agreements (BAAs) with institutional healthcare clients and enforce automated HIPAA Safe Harbor de-identification to strip all 18 patient identifiers before any computational inference.",
    highlight: "Zero-trust encryption with automated 18-element PHI de-identification.",
  },
  {
    category: "explainer",
    q: "Does MedVision AI make autonomous clinical diagnostic decisions?",
    a: "No. MedVision AI is classified as a Clinical Decision Support (CDS) Software as a Medical Device (SaMD). The AI provides quantitative metrics, volumetric contours, and plain-language report explanations to empower patients and assist physicians. All automated findings require review and validation by a licensed, board-certified medical officer.",
    highlight: "Strict Class II Decision Support architecture requiring physician oversight.",
  },
  {
    category: "integration",
    q: "Can hospitals connect their PACS archive and Vendor Neutral Archives (VNA)?",
    a: "Yes. MedVision AI features secure DICOM C-STORE and DICOMweb (WADO-RS, QIDO-RS, STOW-RS) proxy relays, enabling bidirectional study exchange with hospital PACS/VNA systems including Epic Radiant, Philips IntelliSpace, GE Centricity, and Siemens syngo.via.",
    highlight: "Plug-and-play DICOMweb proxy relays compatible with major hospital PACS.",
  },
  {
    category: "explainer",
    q: "How does the AI prevent hallucinations in medical report summaries?",
    a: "Our clinical model uses a retrieval-grounded verification system linked directly to certified medical ontologies (SNOMED-CT, RadLex, ICD-10). It is strictly constrained to the text and impressions provided in the original radiologist report and will never invent diagnoses, speculative prognoses, or unconfirmed pathologies.",
    highlight: "Ontology-grounded guardrails eliminate hallucinations and speculation.",
  },
  {
    category: "security",
    q: "Are patient imaging scans used to train public AI models?",
    a: "Never. MedVision AI maintains a strict zero-retention policy. Scans and reports are processed in ephemeral, isolated compute containers and purged immediately following session completion unless explicitly archived in an institutional client's private HIPAA-compliant vault.",
    highlight: "Zero-retention architecture ensures your private health data stays private.",
  },
  {
    category: "integration",
    q: "What user roles and permission tiers are supported?",
    a: "We support three primary role tiers: Hospital Administrators (organization management, role-based access control, audit logs), Medical Officers (radiologists, oncologists, attending physicians with 3D segmentation and verification tools), and Patients (secure, plain-language diagnostic report viewing).",
    highlight: "Granular multi-tenant RBAC designed for clinical teams and patients.",
  },
  {
    category: "imaging",
    q: "What is 3D Volumetric Reconstruction and how does it help?",
    a: "Rather than looking at flat, 2D cross-sectional black-and-white slices, MedVision AI renders a real-time, interactive 3D model of organs and lesions. Clinicians and patients can rotate, slice, and measure tumor kinetics and volume changes over time with sub-millimeter precision.",
    highlight: "Sub-millimeter volumetric rendering with interactive slice navigation.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "explainer" | "imaging" | "security" | "integration"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const categories = [
    { id: "all", label: "All Questions", icon: HelpCircle },
    { id: "explainer", label: "Report Explainer", icon: FileText },
    { id: "imaging", label: "DICOM & 3D Imaging", icon: Cpu },
    { id: "security", label: "Security & HIPAA", icon: ShieldCheck },
    { id: "integration", label: "Hospital PACS & VNAs", icon: Layers },
  ] as const;

  const filteredFaqs = faqDataset.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesSearch =
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] flex flex-col justify-between selection:bg-[#009966]/20 selection:text-[#009966]">
      {/* Apple Liquid Ambient Mesh Background */}
      <LiquidMeshBackdrop />

      {/* Floating Navbar matching Main Index Header */}
      <HomeNavbar links={secondaryNavLinks} />

      {/* Main Content Stream */}
      <main className="relative z-10 w-full pt-28 sm:pt-36 pb-20 space-y-16 sm:space-y-20">
        {/* ================= HERO SECTION (Dark Apple Liquid Glass Container) ================= */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8">
          <div data-aos="fade-up" className="liquid-glass-dark relative rounded-[40px] sm:rounded-[56px] text-white p-8 sm:p-14 lg:p-18 overflow-hidden">
            <div className="pointer-events-none absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            {/* Ambient Interior Glows */}
            <div
              className="absolute -top-40 -left-40 w-[440px] h-[440px] rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(0,153,102,0.28) 0%, transparent 70%)" }}
            />
            <div
              className="absolute -bottom-40 -right-40 w-[440px] h-[440px] rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(237,50,55,0.16) 0%, transparent 70%)" }}
            />

            <div className="relative z-10 max-w-4xl space-y-6">
              {/* Category Pill Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.1] border border-white/20 backdrop-blur-xl text-emerald-300 text-xs sm:text-sm font-semibold shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                <Sparkles className="w-4 h-4 text-[#00A870]" />
                <span>Knowledge Base &amp; Clinical Documentation</span>
              </div>

              {/* Master Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
                Frequently Asked{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-[#00A870] to-emerald-400">
                  Questions
                </span>
              </h1>

              {/* Lead Paragraph */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Explore technical answers regarding our automated radiology report explainer, DICOM v3.0
                imaging pipelines, HIPAA Safe Harbor de-identification, and enterprise PACS connectivity.
              </p>

              {/* Search Bar */}
              <div className="pt-2 max-w-xl">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by keyword, modality, or compliance standard..."
                    className="w-full pl-12 pr-16 py-3.5 rounded-full bg-white/[0.1] hover:bg-white/[0.15] focus:bg-white/[0.18] border border-white/25 text-white placeholder-slate-400 text-xs sm:text-sm backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] focus:outline-none focus:ring-4 focus:ring-[#009966]/25 focus:border-[#00A870] transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-300 hover:text-white cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Quick Telemetry Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00A870]" />
                  <span>24/7 Clinical Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#00A870]" />
                  <span>100% HIPAA BAA Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#00A870]" />
                  <span>30+ PACS Formats</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-rose-400" />
                  <span>Zero-Retention Privacy</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CATEGORY SELECTOR & FAQ ACCORDION ================= */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Category Tabs */}
          <div data-aos="fade-up" data-aos-delay="80" className="flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => {
              const IconComp = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4.5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white/95 text-[#009966] shadow-[0_8px_22px_rgba(0,153,102,0.16),_inset_0_1.5px_1.5px_rgba(255,255,255,1)] border border-[#009966]/25 scale-105"
                      : "liquid-btn-glass text-slate-600 hover:text-[#009966]"
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isSelected ? "text-[#009966]" : "text-slate-500"}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* FAQ Accordion List */}
          <div className="max-w-4xl mx-auto space-y-4">
            {filteredFaqs.length === 0 ? (
              <div className="liquid-glass-shell p-12 text-center rounded-[32px] space-y-3">
                <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
                <h3 className="text-base font-bold text-[#373435]">No matching questions found</h3>
                <p className="text-xs text-slate-500">
                  Try adjusting your search terms or select &quot;All Questions&quot; to browse our complete catalog.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="liquid-btn-glass px-4 py-2 rounded-full text-xs font-bold text-[#009966] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq.q}
                    data-aos="fade-up"
                    data-aos-delay={Math.min(index * 50, 300)}
                    className={`liquid-glass-card rounded-[28px] overflow-hidden ${
                      isOpen
                        ? "ring-2 ring-[#009966]/25 border-[#009966]/35 bg-white/92 shadow-[0_16px_38px_-8px_rgba(0,153,102,0.14),_inset_0_1.5px_2px_rgba(255,255,255,1)]"
                        : "hover:-translate-y-0.5"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-6 sm:p-7 text-left gap-4 cursor-pointer"
                    >
                      <div className="space-y-1.5 pr-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#009966]">
                          {faq.category === "explainer" && "Report Explainer"}
                          {faq.category === "imaging" && "Imaging Modality"}
                          {faq.category === "security" && "Security & HIPAA"}
                          {faq.category === "integration" && "PACS Integration"}
                        </span>
                        <h3 className="text-base sm:text-lg font-bold text-[#373435] leading-snug">
                          {faq.q}
                        </h3>
                      </div>
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isOpen
                            ? "liquid-btn-emerald text-white rotate-180"
                            : "liquid-btn-glass text-slate-600"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4 relative z-10" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 sm:px-7 pb-6 pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 space-y-3 animate-glass-fade-up">
                        <p>{faq.a}</p>
                        {faq.highlight && (
                          <div className="p-3.5 rounded-2xl bg-emerald-50/75 backdrop-blur-md border border-emerald-200/70 text-xs text-emerald-900 flex items-center gap-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]">
                            <Sparkles className="w-3.5 h-3.5 text-[#009966] shrink-0" />
                            <span>
                              <strong>Key Takeaway:</strong> {faq.highlight}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* ================= DIRECT CLINICAL SUPPORT BOX ================= */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8">
          <div data-aos="fade-up" className="liquid-glass-shell relative rounded-[36px] sm:rounded-[48px] p-8 sm:p-12 overflow-hidden">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ED3237]/12 border border-[#ED3237]/20 text-[#ED3237] text-xs font-bold uppercase tracking-wider">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Immediate Medical Specialist Assistance</span>
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">
                  Need a Direct Clinical Answer for Your Healthcare Facility?
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                  Our chief medical officers and technical PACS deployment engineers are on standby to answer
                  custom institutional inquiries, review sample DICOM archives, or prepare a formal HIPAA Business Associate Agreement.
                </p>
              </div>

              <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-3 justify-end">
                <Link
                  href="/contact"
                  className="liquid-btn-emerald px-6 py-3.5 rounded-full text-xs font-bold text-center cursor-pointer"
                >
                  <span className="relative z-10">Contact Clinical Desk</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="liquid-btn-glass px-6 py-3.5 rounded-full text-xs font-bold text-slate-700 text-center cursor-pointer"
                >
                  Schedule Live Consultation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= BOTTOM CTA BANNER ================= */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8">
          <div data-aos="zoom-in" className="relative rounded-[40px] sm:rounded-[48px] bg-gradient-to-br from-[#00B276] via-[#009966] to-[#007A52] text-white p-8 sm:p-14 lg:p-16 overflow-hidden border border-white/30 shadow-[0_28px_75px_-15px_rgba(0,153,102,0.45),_inset_0_1.5px_2px_rgba(255,255,255,0.45)]">
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/15 blur-3xl" />

            <div className="relative z-10 max-w-3xl space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/25 backdrop-blur-md text-xs font-bold text-white uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ready to experience clarity?</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Unlock Clear, Transparent Medical Imaging Today
              </h2>
              <p className="text-sm sm:text-base text-emerald-50 leading-relaxed max-w-2xl">
                Explore the radiology report explainer, run interactive 3D segmentations, and ensure your clinical documentation is crystal clear.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/auth/signup"
                  className="liquid-btn-glass px-7 py-3.5 rounded-full text-sm font-bold text-[#007A52] cursor-pointer"
                >
                  Create Free Account
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-7 py-3.5 rounded-full text-sm font-bold text-white bg-black/25 hover:bg-black/35 border border-white/25 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] active:scale-95 transition-all cursor-pointer"
                >
                  Book Clinical Demo
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Lazy-Loaded Clinical Demo Modal */}
      {isDemoModalOpen && (
        <BookDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
      )}

      {/* Master High-Contrast Liquid Glass Footer */}
      <HomeFooter />
    </div>
  );
}
