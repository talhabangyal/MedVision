"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowUpRight, Sparkles } from "lucide-react";

interface ClinicalPartnerSectionProps {
  onBookDemo?: () => void;
}

export function ClinicalPartnerSection({ onBookDemo }: ClinicalPartnerSectionProps) {
  const highlights = [
    "Certified HIPAA Safe Harbor & DICOM v3.0 compliant",
    "Over 500+ hospital deployments and multi-center trials",
    "Sub-second multi-planar reconstruction (MPR) pipeline",
    "Evidence-based tumor kinetic and volumetric frameworks",
  ];

  return (
    <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Master Liquid Glass Container matching Video Frame 004s */}
      <div className="backdrop-blur-[45px] bg-white/[0.85] border border-white/95 shadow-[0_25px_70px_-20px_rgba(0,40,25,0.06),_0_10px_25px_-5px_rgba(0,0,0,0.02),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[36px] sm:rounded-[48px] p-6 sm:p-12 lg:p-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Specialist with Badge & Star Accents */}
          <div className="lg:col-span-5 relative flex justify-center">
            {/* Outline Decorative Frame */}
            <div className="absolute inset-0 m-auto -translate-x-3 -translate-y-3 w-full max-w-[340px] aspect-[4/5] rounded-[36px] border-2 border-emerald-400/40 pointer-events-none hidden sm:block" />

            {/* Sparkle Accent */}
            <Sparkles className="absolute -top-4 -left-4 w-8 h-8 text-[#00A870] z-20 hidden sm:block" />

            {/* Specialist Portrait */}
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-[36px] overflow-hidden border-4 border-white shadow-xl bg-slate-900 z-10">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=700&h=900"
                alt="Chief Radiologist & Medical Officer"
                fill
                className="object-cover object-top"
              />

              {/* Yellow/Amber Floating Name Badge matching Reference Video Frame 004s */}
              <div className="absolute bottom-6 inset-x-6 bg-[#009966] text-white p-4 rounded-2xl shadow-lg text-center transform transition-transform hover:scale-105">
                <p className="text-sm font-black tracking-wide uppercase">Dr. Elena Vance, MD</p>
                <p className="text-xs text-emerald-100 font-medium">Head of Clinical Neuroimaging</p>
              </div>
            </div>
          </div>

          {/* Right Column: Platform Capabilities */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <span>✳</span>
                <span>About The Engine</span>
                <span>✳</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#373435] leading-tight">
                Engineered for Clinical <span className="text-[#009966]">Diagnostic Excellence</span>
              </h2>

              {/* Decorative Swirl */}
              <svg
                className="w-28 h-4 text-[#00A870]"
                viewBox="0 0 120 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2 10C20 4 35 16 55 10C75 4 90 16 115 10"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              We empower medical specialists and oncology teams to transform raw radiological slice
              series into actionable 3D anatomical insights. Our cloud engine couples serverless Python
              FastAPI pipelines with client-side WebGL rendering.
            </p>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              With years of validation across leading university medical centers, we provide the
              precision, compliance, and velocity necessary to streamline clinical reporting and
              accelerate diagnosis.
            </p>

            {/* Checklist */}
            <div className="space-y-2.5 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#009966]/15 flex items-center justify-center shrink-0 text-[#009966]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Action Button & Curved Arrow */}
            <div className="pt-4 flex items-center gap-6">
              <button
                type="button"
                onClick={onBookDemo}
                className="relative group overflow-hidden inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#00A870] via-[#009966] to-[#007A52] hover:from-[#00B87A] hover:to-[#008559] shadow-[0_10px_25px_-5px_rgba(0,153,102,0.4)] transition-all active:scale-95 cursor-pointer"
              >
                <span>Book a Clinical Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
