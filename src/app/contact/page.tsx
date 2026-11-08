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
  MessageSquare,
} from "lucide-react";
import { HomeNavbar, HomeFooter, BookDemoModal, secondaryNavLinks } from "@/components/home";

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
                <Mail className="w-4 h-4 text-[#00A870]" />
                <span>Clinical &amp; Enterprise Communication Desk</span>
              </div>

              {/* Master Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white">
                Connect with Our Medical Imaging{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00B87A] via-[#009966] to-[#00A870]">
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
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Interactive Liquid Glass Message Form */}
            <div className="lg:col-span-7 backdrop-blur-[45px] bg-white/[0.82] border border-white/90 shadow-[0_20px_60px_-15px_rgba(0,40,25,0.06),_0_10px_25px_-5px_rgba(0,0,0,0.02),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 space-y-6">
              <div className="space-y-2 border-b border-slate-200/80 pb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#009966]">Direct Message</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">
                  Send a Secure Clinical Inquiry
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Fill out the form below. Inquiries are routed directly to licensed medical officers or lead platform engineers.
                </p>
              </div>

              {formSubmitted ? (
                <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200/80 text-center space-y-4 animate-in fade-in-50 duration-200">
                  <div className="w-14 h-14 rounded-full bg-[#009966] text-white flex items-center justify-center mx-auto shadow-md">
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
                    className="px-5 py-2.5 rounded-full text-xs font-bold text-[#009966] bg-white border border-[#009966]/30 hover:bg-emerald-50/50 shadow-2xs transition-all cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#373435] flex items-center gap-1">
                        <span>Your Full Name</span>
                        <span className="text-[#ED3237]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Alexander Wright"
                        className="w-full px-4 py-3 rounded-2xl bg-white/70 hover:bg-white focus:bg-white border border-slate-200/90 focus:border-[#009966] text-xs sm:text-sm text-[#373435] focus:outline-none focus:ring-4 focus:ring-[#009966]/10 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#373435] flex items-center gap-1">
                        <span>Professional / Personal Email</span>
                        <span className="text-[#ED3237]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="wright@healthsystem.org"
                        className="w-full px-4 py-3 rounded-2xl bg-white/70 hover:bg-white focus:bg-white border border-slate-200/90 focus:border-[#009966] text-xs sm:text-sm text-[#373435] focus:outline-none focus:ring-4 focus:ring-[#009966]/10 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#373435]">Inquiry Category</label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-white/70 hover:bg-white focus:bg-white border border-slate-200/90 focus:border-[#009966] text-xs sm:text-sm text-[#373435] focus:outline-none focus:ring-4 focus:ring-[#009966]/10 transition-all"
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
                      <label className="text-xs font-bold text-[#373435]">Hospital / Healthcare Facility</label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Massachusetts General / Private Clinic"
                        className="w-full px-4 py-3 rounded-2xl bg-white/70 hover:bg-white focus:bg-white border border-slate-200/90 focus:border-[#009966] text-xs sm:text-sm text-[#373435] focus:outline-none focus:ring-4 focus:ring-[#009966]/10 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#373435] flex items-center gap-1">
                      <span>Message / Diagnostic Specifics</span>
                      <span className="text-[#ED3237]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe your imaging workflow, number of monthly studies, or specific questions regarding radiology report interpretation..."
                      className="w-full px-4 py-3 rounded-2xl bg-white/70 hover:bg-white focus:bg-white border border-slate-200/90 focus:border-[#009966] text-xs sm:text-sm text-[#373435] focus:outline-none focus:ring-4 focus:ring-[#009966]/10 transition-all resize-none"
                    />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#009966] shrink-0" />
                    <span>
                      Submissions are encrypted via TLS 1.3 under our strict HIPAA Safe Harbor de-identification protocol.
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="relative group overflow-hidden w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#00A870] via-[#009966] to-[#007A52] hover:from-[#00B87A] hover:to-[#008559] shadow-[0_10px_24px_-4px_rgba(0,153,102,0.45),_inset_0_1px_1px_rgba(255,255,255,0.4)] active:scale-98 transition-all cursor-pointer"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      <span>Transmit Clinical Inquiry</span>
                    </span>
                    <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent rounded-t-full pointer-events-none" />
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Department Directory & Booking Banner */}
            <div className="lg:col-span-5 space-y-6">
              {/* Directory Cards */}
              <div className="space-y-4">
                {/* 1. Partnerships */}
                <div className="p-6 rounded-[28px] bg-white/80 border border-white/90 shadow-2xs backdrop-blur-md space-y-2 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#009966]/10 flex items-center justify-center text-[#009966]">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#373435]">Institutional Partnerships</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Hospital enterprise contracts, custom PACS relay connectors, and multi-department licensing.
                  </p>
                  <p className="text-xs font-semibold text-[#009966] pt-1">partnerships@medvision.ai</p>
                </div>

                {/* 2. HIPAA Office */}
                <div className="p-6 rounded-[28px] bg-white/80 border border-white/90 shadow-2xs backdrop-blur-md space-y-2 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#ED3237]/10 flex items-center justify-center text-[#ED3237]">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#373435]">HIPAA &amp; Privacy Office</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Direct inquiries to our Data Protection Officer, BAA counter-signatures, and SOC2 audit reports.
                  </p>
                  <p className="text-xs font-semibold text-[#009966] pt-1">privacy@medvision.ai</p>
                </div>

                {/* 3. Clinical Support */}
                <div className="p-6 rounded-[28px] bg-white/80 border border-white/90 shadow-2xs backdrop-blur-md space-y-2 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#009966]/10 flex items-center justify-center text-[#009966]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#373435]">24/7 Clinical Support Line</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Emergency radiologist workstation routing and urgent DICOM sync support.
                  </p>
                  <p className="text-xs font-semibold text-[#373435] pt-1">+1 (800) 555-MEDV (6338)</p>
                </div>

                {/* 4. Headquarters */}
                <div className="p-6 rounded-[28px] bg-white/80 border border-white/90 shadow-2xs backdrop-blur-md space-y-2 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#009966]/10 flex items-center justify-center text-[#009966]">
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
              <div className="p-7 rounded-[32px] bg-gradient-to-br from-[#252324] to-[#1E1C1D] text-white shadow-xl space-y-4 border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-44 h-44 bg-[#009966]/20 rounded-full blur-[60px] pointer-events-none" />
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
                  className="w-full py-3 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#00A870] to-[#009966] hover:from-[#00B87A] hover:to-[#008559] shadow-md transition-all cursor-pointer active:scale-95"
                >
                  Book Clinical Demo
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
                Empower Your Department with Precision Medical AI
              </h2>
              <p className="text-sm sm:text-base text-emerald-50 leading-relaxed max-w-2xl">
                Experience automated radiology report translation, sub-second 3D volumetric rendering, and zero-trust HIPAA architecture.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/auth/signup"
                  className="px-7 py-3.5 rounded-full text-sm font-bold text-[#007A52] bg-white hover:bg-slate-50 shadow-lg active:scale-95 transition-all cursor-pointer"
                >
                  Launch Platform
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-7 py-3.5 rounded-full text-sm font-bold text-white bg-black/25 hover:bg-black/35 border border-white/25 backdrop-blur-md active:scale-95 transition-all cursor-pointer"
                >
                  Schedule Demo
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
