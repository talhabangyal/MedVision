import React from "react";
import { Activity, ShieldCheck, Building2, HeartPulse, Sparkles, Orbit, Stethoscope } from "lucide-react";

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
  const tickerItems = [...hospitals, ...hospitals];

  return (
    <section
      data-aos="fade-up"
      className="relative py-12 border-y border-white/80 bg-white/55 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] overflow-hidden select-none"
    >
      {/* Seamless Pearl-Jade Edge Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 bg-gradient-to-r from-[#F2F6F4] via-[#F2F6F4]/85 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 bg-gradient-to-l from-[#F2F6F4] via-[#F2F6F4]/85 to-transparent z-10" />

      <div className="mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
        <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-400">
          Trusted By Leading Hospitals &amp; Research Centers
        </p>
      </div>

      {/* Infinite Slider Marquee Track (no per-item backdrop-filter for 60fps smooth compositing) */}
      <div className="relative flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-6 sm:gap-10 lg:gap-14 pr-6 sm:pr-10 lg:pr-14">
          {tickerItems.map((hospital, idx) => {
            const Icon = hospital.icon;
            return (
              <div
                key={`${hospital.name}-${idx}`}
                className="group bg-white/85 border border-white/95 shadow-[0_8px_20px_-8px_rgba(0,40,25,0.08),_inset_0_1px_1px_rgba(255,255,255,1)] px-4 py-2.5 rounded-full flex items-center gap-3 shrink-0 cursor-default opacity-90 hover:opacity-100 transition-opacity duration-150"
              >
                <div className="w-8 h-8 rounded-full bg-slate-100/90 border border-white group-hover:bg-[#009966]/15 group-hover:border-[#009966]/30 group-hover:text-[#009966] text-slate-600 flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>

                <div className="text-left pr-1">
                  <span className="block text-sm font-extrabold tracking-tight text-[#373435] group-hover:text-[#009966] transition-colors font-serif">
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
