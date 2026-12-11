"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Building2, User, BookOpen, Clock, CheckCircle2, Stethoscope, Globe, Lock, Sparkles, } from "lucide-react";
import dynamic from "next/dynamic";
import { HomeNavbar, secondaryNavLinks } from "@/components/home/HomeNavbar";
import { HomeFooter } from "@/components/home/HomeFooter";
import { LiquidMeshBackdrop } from "@/components/ui";
const BookDemoModal = dynamic(() => import("@/components/home/BookDemoModal").then((m) => m.BookDemoModal), { ssr: false });
export function ContactPageContent() {
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [contactRole, setContactRole] = useState("patient");
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        specialization: "",
        scanType: "",
        subject: "",
        message: "",
    });
    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.firstName && formData.lastName && formData.email && formData.phone && formData.subject && formData.message) {
            setFormSubmitted(true);
        }
    };
    return (<div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] flex flex-col justify-between selection:bg-[#009966]/20 selection:text-[#009966]">
      {/* Apple Liquid Ambient Mesh Background */}
      <LiquidMeshBackdrop />

      {/* Floating Navbar matching Main Index Header */}
      <HomeNavbar links={secondaryNavLinks}/>

      {/* Main Content Stream */}
      <main className="relative z-10 w-full pt-28 sm:pt-36 pb-20 space-y-16 sm:space-y-20">
        {/* ================= HERO SECTION (Dark Apple Liquid Glass Container) ================= */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8">
          <div data-aos="fade-up" className="liquid-glass-dark relative rounded-[40px] sm:rounded-[56px] text-white p-8 sm:p-14 lg:p-18 overflow-hidden">
            {/* Top Specular Edge Reflection */}
            <div className="pointer-events-none absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"/>

            {/* Ambient Interior Glows */}
            <div className="absolute -top-40 -left-40 w-[440px] h-[440px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(0,153,102,0.28) 0%, transparent 70%)" }}/>
            <div className="absolute -bottom-40 -right-40 w-[440px] h-[440px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(237,50,55,0.16) 0%, transparent 70%)" }}/>

            <div className="relative z-10 max-w-4xl space-y-6">
              {/* Category Pill Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.1] border border-white/20 backdrop-blur-xl text-emerald-300 text-xs sm:text-sm font-semibold shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                <Mail className="w-4 h-4 text-[#00A870]"/>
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
                  <Clock className="w-4 h-4 text-[#00A870]"/>
                  <span>&lt; 2 Hr Typical Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-[#00A870]"/>
                  <span>Physician Consultation Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#00A870]"/>
                  <span>End-to-End HIPAA Encrypted</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-rose-400"/>
                  <span>Global Cloud Availability</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT INFORMATION & SEND US A MESSAGE ================= */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="liquid-glass-shell relative rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 overflow-hidden">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"/>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Contact Information + Map */}
              <div data-aos="fade-right" className="lg:col-span-5 space-y-6">
                <div className="space-y-2.5">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">
                    Contact information
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    We help you find clarity, remove friction, and keep your clinical workflow moving forward—strategically and confidently.
                  </p>
                </div>

                <div className="space-y-4 pt-1">
                  <div className="flex items-center gap-3.5 text-sm text-[#373435] font-medium">
                    <Phone className="w-4 h-4 text-[#009966] shrink-0"/>
                    <span>+1 (555) 842-9200</span>
                  </div>
                  <div className="flex items-center gap-3.5 text-sm text-[#373435] font-medium">
                    <Mail className="w-4 h-4 text-[#009966] shrink-0"/>
                    <span>clinical@medvision.ai</span>
                  </div>
                  <div className="flex items-center gap-3.5 text-sm text-[#373435] font-medium">
                    <MapPin className="w-4 h-4 text-[#009966] shrink-0"/>
                    <span>400 Brookline Ave, Boston, MA 02215</span>
                  </div>
                  <div className="flex items-center gap-3.5 text-sm text-[#373435] font-medium">
                    <Clock className="w-4 h-4 text-[#009966] shrink-0"/>
                    <span>Monday - Friday, 9:00 AM - 6:00 PM (EST)</span>
                  </div>
                </div>

                {/* Embedded Map */}
                <div className="rounded-3xl overflow-hidden border border-white/80 shadow-sm h-56 sm:h-64 bg-slate-100">
                  <iframe
                    title="MedVision AI Clinical Headquarters Map"
                    src="https://www.google.com/maps?q=400+Brookline+Ave,+Boston,+MA+02215&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Right Column: Send Us a Message Form */}
              <div data-aos="fade-left" className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">
                    Send Us a Message
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Fill up the form and our team will get back to you within 24 hours.
                  </p>
                </div>

                {formSubmitted ? (
                  <div className="liquid-glass-card p-8 rounded-3xl bg-emerald-50/75 border-emerald-200/80 text-center space-y-4 animate-glass-fade-up">
                    <div className="w-14 h-14 rounded-full bg-[#009966] text-white flex items-center justify-center mx-auto shadow-[0_8px_20px_rgba(0,153,102,0.35)]">
                      <CheckCircle2 className="w-7 h-7"/>
                    </div>
                    <h3 className="text-xl font-extrabold text-[#373435]">
                      Message Transmitted Securely
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-[#373435]">{formData.firstName} {formData.lastName}</strong>. Our clinical team will reply to{" "}
                      <strong className="text-[#373435]">{formData.email}</strong> within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          firstName: "",
                          lastName: "",
                          email: "",
                          phone: "",
                          company: "",
                          specialization: "",
                          scanType: "",
                          subject: "",
                          message: "",
                        });
                      }}
                      className="liquid-btn-glass px-5 py-2.5 rounded-full text-xs font-bold text-[#009966] cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Role Radio Selector: Patient / Doctor / Hospital */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                        <span>I am contacting as a</span>
                        <span className="text-[#ED3237]">*</span>
                      </label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { id: "patient", label: "Patient" },
                          { id: "doctor", label: "Doctor" },
                          { id: "hospital", label: "Hospital" },
                        ].map((option) => {
                          const selected = contactRole === option.id;
                          return (
                            <label
                              key={option.id}
                              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-2xl text-xs font-bold cursor-pointer transition-all border ${
                                selected
                                  ? "bg-[#009966]/12 text-[#007A52] border-[#009966]/40 shadow-sm"
                                  : "bg-white/60 text-slate-600 border-white/80 hover:bg-white/85"
                              }`}
                            >
                              <input
                                type="radio"
                                name="contactRole"
                                value={option.id}
                                checked={selected}
                                onChange={() => setContactRole(option.id)}
                                className="accent-[#009966] w-3.5 h-3.5 cursor-pointer"
                              />
                              <span>{option.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                          <span>First name</span>
                          <span className="text-[#ED3237]">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                          <input
                            type="text"
                            required
                            value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                            placeholder="Enter first name"
                            className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                          <span>Last name</span>
                          <span className="text-[#ED3237]">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                          <input
                            type="text"
                            required
                            value={formData.lastName}
                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                            placeholder="Enter last name"
                            className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                          <span>Email</span>
                          <span className="text-[#ED3237]">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="Enter email"
                            className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                          <span>Phone</span>
                          <span className="text-[#ED3237]">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="Enter phone"
                            className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Role-Specific Required Fields */}
                    {contactRole === "patient" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                            <span>X-Ray / Scan Type</span>
                            <span className="text-[#ED3237]">*</span>
                          </label>
                          <div className="relative">
                            <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                            <input
                              type="text"
                              required
                              value={formData.scanType}
                              onChange={(e) => setFormData({ ...formData, scanType: e.target.value })}
                              placeholder="e.g. Chest X-Ray, Brain MRI"
                              className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                            <span>Subject</span>
                            <span className="text-[#ED3237]">*</span>
                          </label>
                          <div className="relative">
                            <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                            <input
                              type="text"
                              required
                              value={formData.subject}
                              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                              placeholder="Enter Subject"
                              className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {contactRole === "doctor" && (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                              <span>Medical Specialization</span>
                              <span className="text-[#ED3237]">*</span>
                            </label>
                            <div className="relative">
                              <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                              <input
                                type="text"
                                required
                                value={formData.specialization}
                                onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                                placeholder="e.g. Neuroradiology"
                                className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                              />
                            </div>
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                              <span>Hospital / Clinic Name</span>
                              <span className="text-[#ED3237]">*</span>
                            </label>
                            <div className="relative">
                              <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                              <input
                                type="text"
                                required
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                placeholder="Enter hospital or clinic"
                                className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                            <span>Subject</span>
                            <span className="text-[#ED3237]">*</span>
                          </label>
                          <div className="relative">
                            <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                            <input
                              type="text"
                              required
                              value={formData.subject}
                              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                              placeholder="Enter Subject"
                              className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    {contactRole === "hospital" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                            <span>Hospital / Company Name</span>
                            <span className="text-[#ED3237]">*</span>
                          </label>
                          <div className="relative">
                            <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                            <input
                              type="text"
                              required
                              value={formData.company}
                              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                              placeholder="Enter hospital or company name"
                              className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                            <span>Subject</span>
                            <span className="text-[#ED3237]">*</span>
                          </label>
                          <div className="relative">
                            <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
                            <input
                              type="text"
                              required
                              value={formData.subject}
                              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                              placeholder="e.g. PACS Integration / BAA"
                              className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#373435] flex items-center gap-1 px-1">
                        <span>Message</span>
                        <span className="text-[#ED3237]">*</span>
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Type here . . ."
                        className="liquid-glass-input w-full px-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435] placeholder:text-slate-400 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="liquid-btn-emerald px-7 py-3.5 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer"
                    >
                      <span className="relative z-10">Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================= BOTTOM CTA BANNER ================= */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8">
          <div data-aos="zoom-in" className="relative rounded-[40px] sm:rounded-[48px] bg-gradient-to-br from-[#00B276] via-[#009966] to-[#007A52] text-white p-8 sm:p-14 lg:p-16 overflow-hidden border border-white/30 shadow-[0_28px_75px_-15px_rgba(0,153,102,0.45),_inset_0_1.5px_2px_rgba(255,255,255,0.45)]">
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/15 blur-3xl"/>

            <div className="relative z-10 max-w-3xl space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/25 backdrop-blur-md text-xs font-bold text-white uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5"/>
                <span>Ready to experience clarity?</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Empower Your Department with Precision Medical AI
              </h2>
              <p className="text-sm sm:text-base text-emerald-50 leading-relaxed max-w-2xl">
                Experience automated radiology report translation, sub-second 3D volumetric rendering, and zero-trust HIPAA architecture.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link href="/auth/signup" className="liquid-btn-glass px-7 py-3.5 rounded-full text-sm font-bold text-[#007A52] cursor-pointer">
                  Launch Platform
                </Link>
                <button type="button" onClick={() => setIsDemoModalOpen(true)} className="px-7 py-3.5 rounded-full text-sm font-bold text-white bg-black/25 hover:bg-black/35 border border-white/25 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] active:scale-95 transition-all cursor-pointer">
                  Schedule Demo
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Lazy-Loaded Clinical Demo Modal */}
      {isDemoModalOpen && (<BookDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)}/>)}

      {/* Master High-Contrast Liquid Glass Footer */}
      <HomeFooter />
    </div>);
}
