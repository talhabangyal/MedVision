"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  Building2,
  ShieldAlert,
  Sparkles,
  Send,
  Clock,
  CheckCircle2,
  Stethoscope,
  Globe,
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

export default function ContactPage() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "pacs",
    organization: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
    }
  };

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
            {/* Top Specular Edge Reflection */}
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
                <Mail className="w-4 h-4 text-[#00A870]" />
                <span>Clinical &amp; Enterprise Communication Desk</span>
              </div>

              {/* Master Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
                Connect with Our Medical Imaging{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-[#00A870] to-emerald-400">
                  AI Specialists
                </span>
              </h1>

              {/* Lead Paragraph */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Have questions regarding hospital PACS integration, radiology report explainer deployment,
                custom deep learning segmentation pipelines, or executing a HIPAA Business Associate Agreement?
                Our clinical engineering team is ready to assist.
              </p>

              {/* Quick Telemetry Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#00A870]" />
                  <span>&lt; 2 Hr Typical Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-[#00A870]" />
                  <span>Physician Consultation Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#00A870]" />
                  <span>End-to-End HIPAA Encrypted</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-rose-400" />
                  <span>Global Cloud Availability</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SPLIT CONTACT FORM & CLINICAL DIRECTORY ================= */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Interactive Liquid Glass Message Form */}
            <div data-aos="fade-right" className="liquid-glass-shell relative lg:col-span-7 rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 space-y-6 overflow-hidden">
              <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

              <div className="space-y-2 border-b border-slate-200/70 pb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#009966]">Direct Message</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">
                  Send a Secure Clinical Inquiry
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Fill out the form below. Inquiries are routed directly to licensed medical officers or lead platform engineers.
                </p>
              </div>

              {formSubmitted ? (
                <div className="liquid-glass-card p-8 rounded-3xl bg-emerald-50/75 border-emerald-200/80 text-center space-y-4 animate-glass-fade-up">
                  <div className="w-14 h-14 rounded-full bg-[#009966] text-white flex items-center justify-center mx-auto shadow-[0_8px_20px_rgba(0,153,102,0.35)]">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-extrabold text-[#373435]">
                    Message Transmitted Securely
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#373435]">{formData.name}</strong>. Your message regarding{" "}
                    <strong className="text-[#009966] uppercase">{formData.inquiryType}</strong> has been logged in our HIPAA-compliant dispatch queue. A clinical specialist will reply to{" "}
                    <strong className="text-[#373435]">{formData.email}</strong> within 2 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        inquiryType: "pacs",
                        organization: "",
                        message: "",
                      });
                    }}
                    className="liquid-btn-glass px-5 py-2.5 rounded-full text-xs font-bold text-[#009966] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                        <span>Your Full Name</span>
                        <span className="text-[#ED3237]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Alexander Wright"
                        className="liquid-glass-input w-full px-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                        <span>Professional / Personal Email</span>
                        <span className="text-[#ED3237]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="wright@healthsystem.org"
                        className="liquid-glass-input w-full px-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#373435] px-1">Inquiry Category</label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="liquid-glass-input w-full px-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] cursor-pointer"
                      >
                        <option value="pacs">Hospital PACS / VNA Integration</option>
                        <option value="explainer">Report Explainer Clinical Trial</option>
                        <option value="hipaa">HIPAA BAA &amp; Security Compliance</option>
                        <option value="research">Academic &amp; Clinical Research</option>
                        <option value="billing">Enterprise Licensing &amp; Billing</option>
                        <option value="other">General Medical Query</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#373435] px-1">Hospital / Healthcare Facility</label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Massachusetts General / Private Clinic"
                        className="liquid-glass-input w-full px-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                      <span>Message / Diagnostic Specifics</span>
                      <span className="text-[#ED3237]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe your imaging workflow, number of monthly studies, or specific questions regarding radiology report interpretation..."
                      className="liquid-glass-input w-full px-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400 resize-none"
                    />
                  </div>

                  <div className="liquid-glass-card p-3.5 rounded-2xl text-[11px] text-slate-600 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#009966] shrink-0" />
                    <span>
                      Submissions are encrypted via TLS 1.3 under our strict HIPAA Safe Harbor de-identification protocol.
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="liquid-btn-emerald group w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      <span>Transmit Clinical Inquiry</span>
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Department Directory & Booking Banner */}
            <div className="lg:col-span-5 space-y-6">
              {/* Directory Cards */}
              <div className="space-y-4">
                {/* 1. Partnerships */}
                <div data-aos="fade-left" data-aos-delay="0" className="liquid-glass-card p-6 rounded-[28px] space-y-2 hover:-translate-y-0.5">
                  <div className="w-10 h-10 rounded-xl bg-[#009966]/12 border border-[#009966]/20 flex items-center justify-center text-[#009966]">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#373435]">Institutional Partnerships</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Hospital enterprise contracts, custom PACS relay connectors, and multi-department licensing.
                  </p>
                  <p className="text-xs font-semibold text-[#009966] pt-1">partnerships@medvision.ai</p>
                </div>

                {/* 2. HIPAA Office */}
                <div data-aos="fade-left" data-aos-delay="70" className="liquid-glass-card p-6 rounded-[28px] space-y-2 hover:-translate-y-0.5">
                  <div className="w-10 h-10 rounded-xl bg-[#ED3237]/12 border border-[#ED3237]/20 flex items-center justify-center text-[#ED3237]">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#373435]">HIPAA &amp; Privacy Office</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Direct inquiries to our Data Protection Officer, BAA counter-signatures, and SOC2 audit reports.
                  </p>
                  <p className="text-xs font-semibold text-[#009966] pt-1">privacy@medvision.ai</p>
                </div>

                {/* 3. Clinical Support */}
                <div data-aos="fade-left" data-aos-delay="140" className="liquid-glass-card p-6 rounded-[28px] space-y-2 hover:-translate-y-0.5">
                  <div className="w-10 h-10 rounded-xl bg-[#009966]/12 border border-[#009966]/20 flex items-center justify-center text-[#009966]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#373435]">24/7 Clinical Support Line</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Emergency radiologist workstation routing and urgent DICOM sync support.
                  </p>
                  <p className="text-xs font-semibold text-[#373435] pt-1">+1 (800) 555-MEDV (6338)</p>
                </div>

                {/* 4. Headquarters */}
                <div data-aos="fade-left" data-aos-delay="210" className="liquid-glass-card p-6 rounded-[28px] space-y-2 hover:-translate-y-0.5">
                  <div className="w-10 h-10 rounded-xl bg-[#009966]/12 border border-[#009966]/20 flex items-center justify-center text-[#009966]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#373435]">Clinical Headquarters</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    MedVision AI Inc. • 400 Technology Square, Cambridge, MA 02139
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono">Mon – Fri: 08:00 – 20:00 EST</p>
                </div>
              </div>

              {/* Direct Booking Card */}
              <div data-aos="fade-up" className="liquid-glass-dark p-7 rounded-[32px] text-white space-y-4 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                <div className="absolute top-0 right-0 w-44 h-44 bg-[#009966]/24 rounded-full blur-[60px] pointer-events-none" />
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00A870]">
                  <Stethoscope className="w-4 h-4" />
                  <span>Prefer an Interactive Walkthrough?</span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  Schedule a 1-on-1 Clinical Demonstration
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Book directly with our lead neuroradiologists or PACS integration specialists for a real-time study demonstration.
                </p>
                <button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="liquid-btn-emerald w-full py-3 rounded-full text-xs font-bold cursor-pointer"
                >
                  <span className="relative z-10">Book Clinical Demo</span>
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
                Empower Your Department with Precision Medical AI
              </h2>
              <p className="text-sm sm:text-base text-emerald-50 leading-relaxed max-w-2xl">
                Experience automated radiology report translation, sub-second 3D volumetric rendering, and zero-trust HIPAA architecture.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/auth/signup"
                  className="liquid-btn-glass px-7 py-3.5 rounded-full text-sm font-bold text-[#007A52] cursor-pointer"
                >
                  Launch Platform
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-7 py-3.5 rounded-full text-sm font-bold text-white bg-black/25 hover:bg-black/35 border border-white/25 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] active:scale-95 transition-all cursor-pointer"
                >
                  Schedule Demo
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
