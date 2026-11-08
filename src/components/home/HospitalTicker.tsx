"use client";

import React from "react";
import { Activity, ShieldCheck, Cross, Building2, HeartPulse, Sparkles, Orbit, Stethoscope } from "lucide-react";

interface HospitalItem {
  name: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
}

const hospitals: HospitalItem[] = [
  { name: "Johns Hopkins Medicine", sub: "Radiology Center", icon: Building2 },
  { name: "Mayo Clinic Network", sub: "Clinical Diagnostics", icon: HeartPulse },
  { name: "Harvard Medical Faculty", sub: "Imaging Sciences", icon: ShieldCheck },
  { name: "Stanford Health Care", sub: "Neuroscience Institute", icon: Orbit },
  { name: "Cambridge Imaging Sciences", sub: "Translational Lab", icon: Sparkles },
  { name: "Charité Medical Center", sub: "Department of Oncology", icon: Activity },
  { name: "Oxford Clinical Diagnostics", sub: "Pathology Unit", icon: Stethoscope },
  { name: "Cleveland Clinic Foundation", sub: "Cardiology & Thoracic", icon: HeartPulse },
  { name: "Mount Sinai Health System", sub: "Precision Medicine", icon: Orbit },
];

export function HospitalTicker() {
  // Duplicate array for an infinite loop with zero visual gaps
  const tickerItems = [...hospitals, ...hospitals];

  return (
    <section className="relative py-12 border-y border-slate-200/60 bg-white/40 backdrop-blur-md overflow-hidden select-none">
      {/* Subtle Gradient Edge Fade Masks for Liquid Glass aesthetic */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/80 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-[#FAF8F5] via-[#FAF8F5]/80 to-transparent z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
        <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-400">
          Trusted By Leading Hospitals &amp; Research Centers
        </p>
      </div>

      {/* Infinite Slider Marquee Track */}
      <div className="relative flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 sm:gap-12 lg:gap-16 pr-8 sm:pr-12 lg:pr-16">
          {tickerItems.map((hospital, idx) => {
            const Icon = hospital.icon;
            return (
              <div
                key={`${hospital.name}-${idx}`}
                className="group flex items-center gap-3 shrink-0 cursor-default opacity-80 hover:opacity-100 transition-opacity"
              >
                {/* Emblem Badge */}
                <div className="w-8 h-8 rounded-xl bg-slate-200/60 group-hover:bg-[#009966]/15 group-hover:text-[#009966] text-slate-600 flex items-center justify-center shrink-0 transition-colors shadow-2xs">
                  <Icon className="w-4 h-4 transition-transform group-hover:scale-110" />
                </div>

                {/* Name & Subtitle */}
                <div className="text-left">
                  <span className="block text-sm sm:text-base font-extrabold tracking-tight text-[#373435] group-hover:text-[#009966] transition-colors font-serif">
                    {hospital.name}
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {hospital.sub}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
