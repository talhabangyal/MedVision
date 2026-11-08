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
  ArrowRight,
  Stethoscope,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { HomeNavbar, HomeFooter, BookDemoModal, secondaryNavLinks } from "@/components/home";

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
    <div className="relative min-h-screen w-full bg-[#F2F6F3] font-sans antialiased text-[#373435] flex flex-col justify-between selection:bg-[#009966]/20 selection:text-[#009966]">
      {/* Light Apple Liquid Ambient Mesh Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-radial from-[#FFFFFF] via-[#F1F6F3] to-[#DFEBE4]" />
        <div className="absolute -top-32 -left-32 w-[650px] h-[650px] rounded-full bg-[#009966]/12 blur-[140px] mix-blend-multiply" />
        <div className="absolute top-1/4 -right-28 w-[600px] h-[600px] rounded-full bg-[#009966]/10 blur-[150px] mix-blend-multiply" />
        <div className="absolute top-2/3 left-1/4 w-[540px] h-[540px] rounded-full bg-[#ED3237]/7 blur-[140px] mix-blend-multiply" />
        <div className="absolute -bottom-40 right-1/3 w-[620px] h-[620px] rounded-full bg-[#00A870]/9 blur-[130px] mix-blend-multiply" />
        <div
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(0,0,0,0.8) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Floating Navbar matching Main Index Header */}
      <HomeNavbar links={secondaryNavLinks} />

      {/* Main Content Stream */}
      <main className="relative z-10 w-full pt-28 sm:pt-36 pb-20 space-y-16 sm:space-y-20">
        {/* ================= HERO SECTION (Curved Charcoal Container) ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[40px] sm:rounded-[56px] bg-[#252324] text-white p-8 sm:p-14 lg:p-18 overflow-hidden shadow-[0_30px_90px_-20px_rgba(0,0,0,0.35)] border border-white/10">
            {/* Ambient Interior Glows */}
            <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#009966]/25 blur-[120px] pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#ED3237]/15 blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-4xl space-y-6">
              {/* Category Pill Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-emerald-400 text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4 text-[#00A870]" />
                <span>Knowledge Base &amp; Clinical Documentation</span>
              </div>

              {/* Master Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
                Frequently Asked{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B87A] via-[#009966] to-[#00A870]">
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
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by keyword, modality, or compliance standard..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white/10 hover:bg-white/15 focus:bg-white/20 border border-white/20 text-white placeholder-slate-400 text-xs sm:text-sm backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-[#009966] transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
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
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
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
                      ? "bg-white text-[#009966] shadow-[0_4px_16px_rgba(0,153,102,0.18),_inset_0_1px_1px_rgba(255,255,255,1)] border border-white/90 scale-105"
                      : "bg-white/60 hover:bg-white/85 text-slate-600 border border-white/70"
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
              <div className="p-12 text-center rounded-[32px] bg-white/70 border border-white/90 backdrop-blur-md space-y-3">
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
                  className="px-4 py-2 rounded-full text-xs font-bold text-[#009966] bg-[#009966]/10 hover:bg-[#009966]/20 transition-colors"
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
                    className={`rounded-[28px] border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? "bg-white/95 border-[#009966]/40 shadow-[0_12px_32px_rgba(0,153,102,0.08),_inset_0_1px_1px_rgba(255,255,255,1)]"
                        : "bg-white/70 hover:bg-white/85 border-white/90 shadow-2xs"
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
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? "bg-[#009966] text-white rotate-180"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 sm:px-7 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100/80 space-y-3">
                        <p>{faq.a}</p>
                        {faq.highlight && (
                          <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/60 text-xs text-emerald-900 flex items-center gap-2">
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
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="backdrop-blur-[45px] bg-white/[0.82] border border-white/90 shadow-[0_20px_60px_-15px_rgba(0,40,25,0.06),_0_10px_25px_-5px_rgba(0,0,0,0.02),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[36px] sm:rounded-[48px] p-8 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ED3237]/10 text-[#ED3237] text-xs font-bold uppercase tracking-wider">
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
                  className="px-6 py-3.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#00A870] via-[#009966] to-[#007A52] hover:from-[#00B87A] hover:to-[#008559] shadow-md text-center transition-all cursor-pointer"
                >
                  Contact Clinical Desk
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-6 py-3.5 rounded-full text-xs font-bold text-slate-700 bg-white/80 hover:bg-white border border-slate-200 shadow-2xs text-center transition-all cursor-pointer"
                >
                  Schedule Live Consultation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ================= BOTTOM CTA BANNER ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[40px] sm:rounded-[48px] bg-gradient-to-r from-[#00A870] via-[#009966] to-[#007A52] text-white p-8 sm:p-14 lg:p-16 overflow-hidden shadow-[0_25px_70px_-15px_rgba(0,153,102,0.45)]">
            <div className="relative z-10 max-w-3xl space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white uppercase tracking-wider">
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
                  className="px-7 py-3.5 rounded-full text-sm font-bold text-[#007A52] bg-white hover:bg-slate-50 shadow-lg active:scale-95 transition-all cursor-pointer"
                >
                  Create Free Account
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-7 py-3.5 rounded-full text-sm font-bold text-white bg-black/25 hover:bg-black/35 border border-white/25 backdrop-blur-md active:scale-95 transition-all cursor-pointer"
                >
                  Book Clinical Demo
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clinical Demo Modal */}
      <BookDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />

      {/* Master High-Contrast Footer matching Main Index */}
      <HomeFooter />
    </div>
  );
}
