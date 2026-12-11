"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Cpu, Layers, Activity, ShieldCheck } from "lucide-react";

const solutions = [
  {
    id: "segmentation",
    title: "Automated 3D Volumetric Segmentation (MRI & CT)",
    description:
      "Deep convolutional neural networks automatically contour anatomical structures, organ boundaries, and lesion volumes with high Dice coefficients.",
    badge: "AI Modeling",
    icon: Cpu,
    iconBg: "bg-[#ED3237]/12 text-[#ED3237] border-[#ED3237]/20",
  },
  {
    id: "mpr",
    title: "Multi-Planar Reconstruction (MPR) & PACS Relays",
    description:
      "Render real-time Axial, Sagittal, and Coronal views from dense volumetric slice stacks with bidirectional DICOM C-STORE and DICOMweb integration.",
    badge: "PACS Native",
    icon: Layers,
    iconBg: "bg-[#009966]/12 text-[#009966] border-[#009966]/20",
  },
  {
    id: "oncology",
    title: "Tumor Kinetics & Longitudinal Volumetric Tracking",
    description:
      "Track tumor volumetric doubling time, RECIST 1.1 metric calculations, and response-to-treatment regressions across multi-time-point studies.",
    badge: "Clinical Oncology",
    icon: Activity,
    iconBg: "bg-amber-500/12 text-amber-700 border-amber-500/20",
  },
  {
    id: "hipaa-deid",
    title: "HIPAA Safe Harbor De-identification & Research Pipelines",
    description:
      "Automated scrub of all 18 direct HIPAA patient identifiers from DICOM headers and burned-in pixel frames for multi-center research cohorts.",
    badge: "HIPAA Certified",
    icon: ShieldCheck,
    iconBg: "bg-indigo-500/12 text-indigo-700 border-indigo-500/20",
  },
];

export function SolutionsAccordion() {
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  return (
    <section id="solutions" className="py-16 sm:py-24 mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div data-aos="fade-up" className="text-center space-y-3 mb-12 sm:mb-16">
        <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          <span>✳</span>
          <span>Diagnostic Solutions</span>
          <span>✳</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#373435]">
          How We Accelerate <span className="text-[#009966]">Diagnostic Accuracy</span>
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

      {/* Liquid Glass Accordion Cards */}
      <div className="space-y-4 max-w-5xl mx-auto">
        {solutions.map((item, idx) => {
          const Icon = item.icon;
          const isExpanded = activeIdx === idx;

          return (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              onClick={() => setActiveIdx(isExpanded ? null : idx)}
              className={`liquid-glass-card group rounded-3xl p-5 sm:p-7 cursor-pointer ${
                isExpanded
                  ? "ring-2 ring-[#009966]/25 border-[#009966]/35 bg-white/90 shadow-[0_18px_40px_-8px_rgba(0,153,102,0.14),_inset_0_1.5px_2px_rgba(255,255,255,1)]"
                  : "hover:-translate-y-0.5"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-2xl border backdrop-blur-md flex items-center justify-center shrink-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)] ${item.iconBg}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.badge}
                    </span>
                    <h3 className="text-base sm:text-xl font-extrabold text-[#373435] truncate group-hover:text-[#009966] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Arrow Pill Indicator */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isExpanded
                      ? "liquid-btn-emerald text-white rotate-45"
                      : "liquid-btn-glass text-slate-700 group-hover:text-[#009966]"
                  }`}
                >
                  <ArrowUpRight className="w-5 h-5 relative z-10" />
                </div>
              </div>

              {/* Expandable Content */}
              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-200/70 pl-0 sm:pl-18 text-xs sm:text-sm text-slate-600 leading-relaxed animate-glass-fade-up">
                  <p>{item.description}</p>
                  <div className="pt-3">
                    <Link
                      href="/auth/signup"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#009966] hover:text-[#007A52] hover:underline"
                    >
                      <span>Explore this module in sandbox</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
