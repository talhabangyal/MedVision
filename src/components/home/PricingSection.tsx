"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight, ShieldCheck } from "lucide-react";

export function PricingSection() {
  const departmentFeatures = [
    "5 Certified Radiologist / Medical Officer Seats",
    "Automated 3D Volumetric Segmentation (MRI & CT)",
    "Standard DICOM C-STORE PACS Integration",
    "Automated HIPAA Safe Harbor De-identification",
    "Encrypted Multi-Planar Reconstruction (MPR)",
    "Standard Business Associate Agreement (BAA)",
  ];

  const enterpriseFeatures = [
    "Unlimited Attending Clinicians & Research Fellows",
    "Dedicated Fluid Compute GPU Cluster (Sub-second MPR)",
    "Bidirectional DICOMweb (WADO-RS / QIDO-RS / STOW-RS)",
    "Longitudinal Tumor Kinetic & RECIST 1.1 Analytics",
    "Custom Institutional Safe Harbor De-identification Rules",
    "Enterprise BAA with Custom Security Audit Support",
    "Dedicated Clinical Deployment Engineer & 99.95% SLA",
  ];

  return (
    <section id="pricing" className="py-16 sm:py-24 mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div data-aos="fade-up" className="text-center space-y-3 mb-12 sm:mb-16">
        <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          <span>✳</span>
          <span>Choose Your Plan</span>
          <span>✳</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#373435]">
          Simple, transparent pricing.{" "}
          <span className="text-[#009966]">No hidden fees.</span>
        </h2>

        {/* Decorative Squiggle */}
        <div className="flex justify-center">
          <svg
            className="w-36 h-4 text-[#00A870]"
            viewBox="0 0 140 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 12C24 4 36 18 56 10C76 2 88 18 108 10C120 4 130 16 136 12"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* 2 Comparison Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
        {/* Card 1: Clinical Department Plan */}
        <div data-aos="fade-right" data-aos-delay="80" className="liquid-glass-shell relative rounded-[36px] p-8 sm:p-10 flex flex-col justify-between space-y-8 transition-transform duration-300 hover:-translate-y-1">
          {/* Top Specular Edge */}
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-black text-[#373435]">Clinical Department</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Optimized for diagnostic radiology reading rooms and specialized clinics.
              </p>
            </div>

            {/* Squiggle Divider */}
            <svg
              className="w-24 h-3 text-[#00A870]"
              viewBox="0 0 100 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 8C18 2 32 14 48 8C64 2 78 14 98 8"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            {/* Price */}
            <div className="pt-2">
              <span className="text-4xl sm:text-5xl font-black text-[#373435] tracking-tight">
                PKR 139,500
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-semibold ml-1.5">
                / month
              </span>
            </div>

            {/* Features Checklist */}
            <div className="space-y-3 pt-4 border-t border-slate-200/70">
              {departmentFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#009966]/15 border border-[#009966]/20 flex items-center justify-center shrink-0 text-[#009966]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-slate-700">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-4">
            <Link
              href="/auth/signup"
              className="liquid-btn-emerald group w-full py-3.5 px-6 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span>Start 30-Day Clinical Trial</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
            <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#009966]" />
              <span>HIPAA Compliant. No long-term lock-in.</span>
            </p>
          </div>
        </div>

        {/* Card 2: Hospital Enterprise (Smoked Dark Liquid Glass) */}
        <div data-aos="fade-left" data-aos-delay="160" className="liquid-glass-dark relative rounded-[36px] text-white p-8 sm:p-10 flex flex-col justify-between space-y-8 overflow-hidden transition-transform duration-300 hover:-translate-y-1">
          {/* Top Specular Edge */}
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

          {/* Luminous Ambient Glow Orbs inside card */}
          <div
            className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,153,102,0.34) 0%, transparent 70%)" }}
          />
          <div
            className="absolute -bottom-24 -left-16 w-60 h-60 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,168,112,0.18) 0%, transparent 70%)" }}
          />

          <div className="space-y-4 relative z-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-black text-white">Hospital Enterprise</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Enterprise-grade infrastructure for multi-hospital networks and clinical trials.
                </p>
              </div>

              {/* Frosted Gold Glass MOST POPULAR Badge */}
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400/90 backdrop-blur-md border border-amber-200/70 text-[#373435] shadow-[0_6px_16px_rgba(251,191,36,0.3),_inset_0_1px_1px_rgba(255,255,255,0.65)] shrink-0">
                Most Popular
              </span>
            </div>

            {/* Squiggle Divider */}
            <svg
              className="w-24 h-3 text-[#00A870]"
              viewBox="0 0 100 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 8C18 2 32 14 48 8C64 2 78 14 98 8"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            {/* Price */}
            <div className="pt-2">
              <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                PKR 419,500
              </span>
              <span className="text-xs sm:text-sm text-slate-300 font-semibold ml-1.5">
                / month
              </span>
            </div>

            {/* Features Checklist */}
            <div className="space-y-3 pt-4 border-t border-white/12">
              {enterpriseFeatures.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#00A870]/20 border border-[#00A870]/35 flex items-center justify-center shrink-0 text-[#00A870]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-slate-200">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-4 relative z-10">
            <Link
              href="/pages/contact"
              className="liquid-btn-emerald group w-full py-3.5 px-6 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span>Deploy Hospital Enterprise</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
            <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00A870]" />
              <span>Includes Custom Institutional BAA &amp; On-Premise Relay.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
