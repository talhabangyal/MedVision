"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Sparkles,
  ShieldCheck,
  Activity,
  Cpu,
  Target,
  Eye,
  CheckCircle2,
  ArrowRight,
  Stethoscope,
  Layers,
  HelpCircle,
  Clock,
  Brain,
  Zap,
  Lock,
  MessageSquareCheck,
  ChevronRight,
  Search,
} from "lucide-react";
import { HomeNavbar, HomeFooter, BookDemoModal, secondaryNavLinks } from "@/components/home";

export default function AboutPage() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"patient" | "clinician">("patient");

  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F3] font-sans antialiased text-[#373435] flex flex-col justify-between selection:bg-[#009966]/20 selection:text-[#009966]">
      {/* Light Apple-style Liquid Ambient Mesh Background */}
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

      {/* Floating Navbar matching Main Index Header with custom links */}
      <HomeNavbar links={secondaryNavLinks} />

      {/* Main Content Stream */}
      <main className="relative z-10 w-full pt-28 sm:pt-36 pb-20 space-y-16 sm:space-y-24">
        {/* ================= HERO SECTION (Curved Charcoal Container matching Homepage) ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[40px] sm:rounded-[56px] bg-[#252324] text-white p-8 sm:p-14 lg:p-20 overflow-hidden shadow-[0_30px_90px_-20px_rgba(0,0,0,0.35)] border border-white/10">
            {/* Ambient Interior Glows */}
            <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#009966]/25 blur-[120px] pointer-events-none" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#ED3237]/15 blur-[120px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#00A870]/10 blur-[160px] pointer-events-none" />

            <div className="relative z-10 max-w-4xl space-y-8">
              {/* Category Pill Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-emerald-400 text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4 text-[#00A870]" />
                <span>Next-Gen Medical Report Intelligence &amp; 3D Imaging</span>
              </div>

              {/* Master Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
                Demystifying Radiology Reports with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B87A] via-[#009966] to-[#00A870]">
                  Empathetic Clinical Intelligence
                </span>
              </h1>

              {/* Lead Paragraph */}
              <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-3xl">
                Every year, hundreds of millions of patients receive complex imaging reports packed with
                intimidating medical jargon, ambiguous abbreviations, and non-contextualized findings.
                <strong className="text-white font-semibold"> MedVision AI</strong> was created to explain
                dense CT, MRI, X-ray, and ultrasound radiology reports in plain, reassuring language while giving
                radiologists superhuman precision tools for 3D volumetric verification.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/auth/signup"
                  className="relative group overflow-hidden inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#00A870] via-[#009966] to-[#007A52] hover:from-[#00B87A] hover:to-[#008559] shadow-[0_12px_28px_-6px_rgba(0,153,102,0.55),_inset_0_1px_1px_rgba(255,255,255,0.45)] active:scale-95 transition-all cursor-pointer"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span>Try Report Explainer</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent rounded-t-full pointer-events-none" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-all cursor-pointer active:scale-95"
                >
                  <Stethoscope className="w-4 h-4 text-[#00A870]" />
                  <span>Book Clinical Demo</span>
                </button>
              </div>

              {/* Quick Stat Telemetry Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-white/10">
                <div className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">99.4%</div>
                  <p className="text-xs text-slate-400">Terminology Accuracy</p>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#00A870]">&lt; 3.2s</div>
                  <p className="text-xs text-slate-400">Report Translation Speed</p>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">2.4M+</div>
                  <p className="text-xs text-slate-400">Reports Grounded</p>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-rose-400">100%</div>
                  <p className="text-xs text-slate-400">HIPAA Safe Harbor</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MISSION & VISION DUAL MASTER CARDS ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#009966]/10 text-[#009966] text-xs font-bold uppercase tracking-wider">
              <Target className="w-3.5 h-3.5" />
              <span>Foundational Purpose</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#373435]">
              Our Mission &amp; Vision
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We envision a world where medical imaging is no longer a source of helpless confusion or
              anxiety, but an empowering window into personal health.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card 1: Our Mission */}
            <div className="relative group backdrop-blur-[45px] bg-white/[0.82] border border-white/90 shadow-[0_20px_60px_-15px_rgba(0,40,25,0.06),_0_10px_25px_-5px_rgba(0,0,0,0.02),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 space-y-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#009966]/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-[#009966]/15 transition-all" />

              <div className="w-14 h-14 rounded-2xl bg-[#009966]/10 flex items-center justify-center text-[#009966] border border-[#009966]/20">
                <Target className="w-7 h-7" />
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#009966]">Core Mission</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">
                  Empower Every Patient with Clear, Understandable Medical Insights
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Our mission is to eliminate the diagnostic communication divide between medical imaging
                  physicists and the people they care for. By combining medical-grade natural language
                  processing with volumetric DICOM segmentation, we translate dense radiologist notes into
                  compassionate, structured, and clinically validated plain-language explanations.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#009966] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong className="text-[#373435]">Eliminate Scanxiety:</strong> Replace scary, misunderstood
                    phrases with clear explanations of what is normal, what needs follow-up, and why.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#009966] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong className="text-[#373435]">Shared Doctor-Patient Conversations:</strong> Provide curated
                    questions patients can take directly to their consultation with confidence.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#009966] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong className="text-[#373435]">Zero-Hallucination Guardrails:</strong> Every explanation is
                    strictly anchored to the licensed radiologist’s signed impression without speculative extrapolation.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Our Vision */}
            <div className="relative group backdrop-blur-[45px] bg-white/[0.82] border border-white/90 shadow-[0_20px_60px_-15px_rgba(0,40,25,0.06),_0_10px_25px_-5px_rgba(0,0,0,0.02),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 space-y-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#ED3237]/8 rounded-full blur-[80px] pointer-events-none group-hover:bg-[#ED3237]/12 transition-all" />

              <div className="w-14 h-14 rounded-2xl bg-[#ED3237]/10 flex items-center justify-center text-[#ED3237] border border-[#ED3237]/20">
                <Eye className="w-7 h-7" />
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#ED3237]">Long-Term Vision</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">
                  A Unified Intelligent Standard for Diagnostic Radiology Worldwide
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  We envision a modern hospital infrastructure where no clinical imaging scan sits in an
                  isolated archive. In our future, every CT, MRI, and PET dataset is automatically paired with an
                  interactive, interactive 3D visual twin and an intuitive narrative explanation available instantly
                  across all health systems and borders.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#009966] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong className="text-[#373435]">Relieve Clinician Burnout:</strong> Automate up to 40% of
                    repetitive patient consultation prep time and documentation burden for radiologists.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#009966] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong className="text-[#373435]">Democratize Diagnostic Equity:</strong> Offer multi-lingual
                    radiology report explanations so underserved populations receive first-class healthcare literacy.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#009966] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700 font-medium">
                    <strong className="text-[#373435]">Seamless PACS Integration:</strong> Direct native compatibility
                    with Epic, Cerner, GE, Philips, and Siemens healthcare PACS/VNA ecosystems.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= RADIOLOGY REPORT EXPLAINER SPOTLIGHT (Interactive Showcase) ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="backdrop-blur-[45px] bg-white/[0.85] border border-white/95 shadow-[0_25px_80px_-15px_rgba(0,40,25,0.08),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[40px] sm:rounded-[52px] p-6 sm:p-12 lg:p-16 space-y-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200/80">
              <div className="space-y-3 max-w-2xl">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#009966]/10 text-[#009966] text-xs font-bold uppercase tracking-wider">
                  <FileText className="w-3.5 h-3.5" />
                  <span>The MedVision AI Engine</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#373435]">
                  How We Explain Complex Radiology Reports
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Compare how a real-world brain MRI report reads in its raw medical record vs. how MedVision AI
                  translates it into an empathetic, easy-to-grasp explanation for patients and families.
                </p>
              </div>

              {/* View Toggle */}
              <div className="inline-flex p-1.5 rounded-full bg-slate-900/[0.06] border border-white/80 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setActiveTab("patient")}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "patient"
                      ? "bg-white text-[#009966] shadow-[0_4px_12px_rgba(0,153,102,0.15)]"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Patient View (Plain English)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("clinician")}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "clinician"
                      ? "bg-white text-[#009966] shadow-[0_4px_12px_rgba(0,153,102,0.15)]"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Radiologist Workstation View
                </button>
              </div>
            </div>

            {/* Interactive Before / After Split Screen */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column: Raw Clinical Report (Dense Medical Technical Jargon) */}
              <div className="lg:col-span-6 flex flex-col justify-between rounded-[32px] bg-[#252324] text-slate-200 p-6 sm:p-8 border border-slate-700/80 shadow-xl space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-700/80 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                      <span className="text-xs font-mono font-bold tracking-wider text-slate-300 uppercase">
                        Raw Hospital DICOM Report (Unprocessed)
                      </span>
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      ID: #RAD-9482-MRI
                    </span>
                  </div>

                  <div className="space-y-3 font-mono text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                    <p className="text-slate-400 font-semibold uppercase text-[11px]">
                      // CLINICAL INDICATION: Chronic cephalalgia with visual aura.
                    </p>
                    <p>
                      <strong>TECHNIQUE:</strong> Multi-planar, multi-sequence MRI of the brain without and with IV
                      gadolinium (0.1 mmol/kg Gadavist). Axial T1, T2, FLAIR, and DWI/ADC maps acquired.
                    </p>
                    <p>
                      <strong>FINDINGS:</strong> Demonstrates a discrete 14mm well-circumscribed extra-axial lesion along
                      the left frontal convexity with broad dural base. Hyperintense on T2 with avid homogenous
                      post-contrast enhancement and a prominent &quot;dural tail&quot; sign.
                    </p>
                    <p>
                      Mild localized mass effect on adjacent sulci; no midline shift (0.0mm). No restricted diffusion
                      on DWI. Ventricular system is unremarkable for age.
                    </p>
                    <p className="text-rose-300">
                      <strong>IMPRESSION:</strong> 14mm extra-axial mass along left frontal convexity most consistent
                      with a benign Grade I meningioma. Recommended follow-up in 6 months for stability.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-800/40 text-xs text-rose-200 flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>
                    <strong>Patient Experience:</strong> Seeing phrases like &quot;extra-axial mass&quot; and &quot;dural tail&quot; causes severe anxiety without context.
                  </span>
                </div>
              </div>

              {/* Right Column: MedVision AI Explanation Output */}
              <div className="lg:col-span-6 flex flex-col justify-between rounded-[32px] bg-gradient-to-b from-white to-[#F2F8F5] p-6 sm:p-8 border-2 border-[#009966]/40 shadow-xl space-y-6 relative overflow-hidden">
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#009966]" />
                      <span className="text-xs font-bold tracking-wider text-[#009966] uppercase">
                        MedVision AI Explained Breakdown
                      </span>
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#009966]/10 text-[#009966]">
                      Confidence: 99.4%
                    </span>
                  </div>

                  {activeTab === "patient" ? (
                    <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {/* Plain Language Summary Box */}
                      <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 space-y-2">
                        <div className="flex items-center gap-2 text-[#009966] font-bold text-xs">
                          <MessageSquareCheck className="w-4 h-4" />
                          <span>The Big Picture (In Plain Words)</span>
                        </div>
                        <p className="text-slate-800 font-medium">
                          The scan identified a small, common bump (about the size of a blueberry, 14mm) sitting on the
                          protective lining on the outside of the brain. It is <strong>not inside your brain tissue</strong>,
                          has classic benign (non-cancerous) features, and is not pushing dangerously on any key brain structures.
                        </p>
                      </div>

                      {/* Itemized findings translated */}
                      <div className="space-y-2.5">
                        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
                          <CheckCircle2 className="w-4 h-4 text-[#009966] shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-[#373435]">What &quot;Extra-axial Meningioma&quot; means:</strong> This is
                            a slow-growing, benign growth arising from the outer covering of the brain. The vast majority do not spread.
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
                          <CheckCircle2 className="w-4 h-4 text-[#009966] shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-[#373435]">What is completely normal:</strong> Your brain&apos;s fluid
                            chambers are healthy, there is zero swelling, and no signs of bleeding or stroke.
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
                          <CheckCircle2 className="w-4 h-4 text-[#009966] shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-[#373435]">Next Recommended Step:</strong> Your radiologist recommends
                            a simple routine check-in scan in 6 months to make sure it remains stable and unchanged. Immediate surgery is typically not indicated.
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {/* Clinician Quant Analytics */}
                      <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#00A870]">3D Volumetric Segmentation</span>
                          <span className="font-mono text-slate-400">1.44 cm³ volume</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div className="p-2.5 rounded-lg bg-slate-800">
                            <span className="text-slate-400 block text-[10px]">Classification</span>
                            <span className="font-bold text-white">WHO Grade I (98.8%)</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-800">
                            <span className="text-slate-400 block text-[10px]">Peritumoral Edema</span>
                            <span className="font-bold text-emerald-400">None detected</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs text-slate-600">
                          Automated RadLex coding generated: <code>RID5942 (Meningioma)</code>, <code>RID13437 (Frontal Convexity)</code>.
                          Cross-referenced against 12,000 historical institutional cohorts.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Tag Badges */}
                <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#009966]/10 text-[#009966]">
                    Benign Presentation
                  </span>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                    6-Month Follow-Up
                  </span>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700">
                    Questions for Doctor Prepared
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 4-STEP TECHNICAL PIPELINE ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#009966]/10 text-[#009966] text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Step-by-Step Architecture</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#373435]">
              How the Report Explanation Pipeline Operates
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From raw hospital DICOM series to clear patient-facing summaries in seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="p-7 rounded-[32px] bg-white/70 border border-white/90 shadow-md backdrop-blur-md space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#009966]/10 text-[#009966] flex items-center justify-center font-extrabold text-lg border border-[#009966]/20">
                01
              </div>
              <h3 className="text-lg font-bold text-[#373435]">Ingest &amp; Extract</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Connects to hospital PACS via DICOMweb (WADO-RS) or allows direct upload of encrypted PDF and text reports.
                Optical Character Recognition (OCR) cleans raw clinical headers.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-7 rounded-[32px] bg-white/70 border border-white/90 shadow-md backdrop-blur-md space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#009966]/10 text-[#009966] flex items-center justify-center font-extrabold text-lg border border-[#009966]/20">
                02
              </div>
              <h3 className="text-lg font-bold text-[#373435]">Medical Ontology Parsing</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our medical language models map clinical findings against SNOMED-CT, RadLex, and ICD-10 ontologies to identify
                anatomy, measurements, and diagnostic certainty.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-7 rounded-[32px] bg-white/70 border border-white/90 shadow-md backdrop-blur-md space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#009966]/10 text-[#009966] flex items-center justify-center font-extrabold text-lg border border-[#009966]/20">
                03
              </div>
              <h3 className="text-lg font-bold text-[#373435]">Visual Grounding</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every sentence in the report explanation is linked directly to specific 3D slices and volumetric segmentations
                so patients and doctors can see exactly what is being described.
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-7 rounded-[32px] bg-white/70 border border-white/90 shadow-md backdrop-blur-md space-y-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-[#009966]/10 text-[#009966] flex items-center justify-center font-extrabold text-lg border border-[#009966]/20">
                04
              </div>
              <h3 className="text-lg font-bold text-[#373435]">Physician Verification</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Before final release, attending medical officers can review, edit, or approve the generated patient view
                with a single click, fulfilling all Class II decision support standards.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SUPPORTED IMAGING MODALITIES ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="backdrop-blur-[45px] bg-white/[0.82] border border-white/90 shadow-[0_20px_60px_-15px_rgba(0,40,25,0.06),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[36px] sm:rounded-[48px] p-8 sm:p-14 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#009966]/10 text-[#009966] text-xs font-bold uppercase tracking-wider">
                <Brain className="w-3.5 h-3.5" />
                <span>Modalities Covered</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#373435]">
                Comprehensive Diagnostic Modality Support
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Trained across all major anatomical systems and imaging technologies.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { title: "Brain & Spine MRI", tag: "Neuro", count: "T1/T2/FLAIR/DWI" },
                { title: "Chest & Torso CT", tag: "Pulmonology", count: "Sub-millimeter" },
                { title: "Digital X-Ray", tag: "MSK & Ortho", count: "Fracture/Joint" },
                { title: "Mammography", tag: "Oncology", count: "BI-RADS 1-5" },
                { title: "PET-CT Metabolic", tag: "Nuclear Med", count: "SUV Kinetics" },
                { title: "Ultrasound & Echo", tag: "Cardio", count: "Doppler Flow" },
              ].map((m) => (
                <div
                  key={m.title}
                  className="p-4 sm:p-5 rounded-2xl bg-white/70 border border-slate-200/70 hover:border-[#009966]/50 shadow-2xs hover:shadow-md transition-all text-center space-y-2"
                >
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#009966]/10 text-[#009966]">
                    {m.tag}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-[#373435]">{m.title}</h4>
                  <p className="text-[11px] text-slate-500 font-mono">{m.count}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= COMPLIANCE & PRIVACY BARRIER ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-[32px] bg-white/80 border border-white/90 shadow-sm backdrop-blur-md space-y-3">
              <Lock className="w-7 h-7 text-[#009966]" />
              <h3 className="text-base font-bold text-[#373435]">HIPAA Safe Harbor Certified</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                All 18 protected health information (PHI) identifiers are stripped client-side or de-identified via cryptographic hashing before any text is parsed.
              </p>
            </div>

            <div className="p-8 rounded-[32px] bg-white/80 border border-white/90 shadow-sm backdrop-blur-md space-y-3">
              <ShieldCheck className="w-7 h-7 text-[#009966]" />
              <h3 className="text-base font-bold text-[#373435]">Class II CDS Architecture</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Engineered strictly as Clinical Decision Support (SaMD). We empower human clinicians and inform patients without making autonomous prescriptions.
              </p>
            </div>

            <div className="p-8 rounded-[32px] bg-white/80 border border-white/90 shadow-sm backdrop-blur-md space-y-3">
              <Zap className="w-7 h-7 text-[#ED3237]" />
              <h3 className="text-base font-bold text-[#373435]">Zero Data Retention Policy</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Scans and generated report explanations are processed in ephemeral memory. Your clinical documents are never used to train third-party public models.
              </p>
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
                Transform Confusing Radiology Reports into Clear Patient Answers
              </h2>
              <p className="text-sm sm:text-base text-emerald-50 leading-relaxed max-w-2xl">
                Join thousands of diagnostic radiologists, oncologists, and patients using MedVision AI
                for faster comprehension, reduced anxiety, and validated 3D anatomical insight.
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
                  Schedule Clinical Consultation
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Interactive Clinical Demo Modal */}
      <BookDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />

      {/* Master High-Contrast Footer matching Main Index */}
      <HomeFooter />
    </div>
  );
}
