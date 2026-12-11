"use client";

import React from "react";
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
    <section className="py-12 sm:py-20 mx-auto px-4 sm:px-6 lg:px-8">
      {/* Master Apple Liquid Glass Shell */}
      <div data-aos="fade-up" className="liquid-glass-shell relative rounded-[36px] sm:rounded-[48px] p-6 sm:p-12 lg:p-16 overflow-hidden">
        {/* Top Specular Edge Reflection */}
        <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative z-10">
          {/* Left Column: Specialist with Translucent Emerald Glass Badge */}
          <div data-aos="zoom-in" data-aos-delay="100" className="lg:col-span-5 relative flex justify-center">
            {/* Outline Decorative Frame */}
            <div className="absolute inset-0 m-auto -translate-x-3 -translate-y-3 w-full max-w-[348px] aspect-[4/5] rounded-[40px] border-2 border-[#009966]/30 pointer-events-none hidden sm:block" />

            {/* Sparkle Accent */}
            <Sparkles className="absolute -top-4 -left-4 w-8 h-8 text-[#00A870] z-20 hidden sm:block" />

            {/* Specialist Portrait with Liquid Glass Bezel */}
            <div className="liquid-glass-card group relative w-full max-w-[350px] p-2 rounded-[40px] z-10">
              <div className="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden bg-slate-900">
                <Image
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=700&h=900"
                  alt="Chief Radiologist & Medical Officer"
                  fill
                  sizes="(max-width: 640px) 90vw, 350px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Translucent Emerald Liquid Glass Nameplate */}
                <div className="absolute bottom-5 inset-x-5 backdrop-blur-xl bg-[#009966]/80 border border-white/35 text-white p-4 rounded-2xl shadow-[0_12px_30px_rgba(0,153,102,0.35),_inset_0_1px_1px_rgba(255,255,255,0.45)] text-center transform transition-transform duration-300 group-hover:scale-[1.02]">
                  <p className="text-sm font-black tracking-wide uppercase drop-shadow-2xs">
                    Dr. Elena Vance, MD
                  </p>
                  <p className="text-xs text-emerald-50 font-medium">Head of Clinical Neuroimaging</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Platform Capabilities */}
          <div data-aos="fade-left" data-aos-delay="140" className="lg:col-span-7 space-y-6">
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

            {/* Frosted Checklist Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="liquid-glass-card rounded-2xl p-3 flex items-center gap-2.5"
                >
                  <div className="w-6 h-6 rounded-full bg-[#009966]/15 border border-[#009966]/25 flex items-center justify-center shrink-0 text-[#009966]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-slate-700 leading-snug">{item}</span>
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div className="pt-4 flex items-center gap-6">
              <button
                type="button"
                onClick={onBookDemo}
                className="liquid-btn-emerald group inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-bold cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>Book a Clinical Demo</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
