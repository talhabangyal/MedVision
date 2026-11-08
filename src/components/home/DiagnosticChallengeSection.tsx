"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowUpRight, AlertCircle } from "lucide-react";

export function DiagnosticChallengeSection() {
  const challenges = [
    "Severe radiology case backlogs and delayed patient triage",
    "Time-consuming manual slice-by-slice tumor contouring fatigue",
    "Inter-observer variance across multi-center clinical trials",
    "Fragmented PACS archives and slow volumetric reformatting",
  ];

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Problem & Clinical Value Proposition */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#373435] leading-tight">
              Transform <span className="text-[#009966]">Diagnostic Radiology</span> Workflows
            </h2>
            {/* Decorative Squiggle Accent */}
            <svg
              className="w-36 h-4 text-[#ED3237]"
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

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Modern imaging centers are overwhelmed by high-slice-count CT and MRI scans. Without
            hardware-accelerated machine intelligence, radiologists spend precious clinical hours on
            repetitive manual measurements rather than patient diagnosis.
          </p>

          <div className="space-y-3 pt-2">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700">
              Without automated decision support, healthcare teams face:
            </p>
            <div className="space-y-2.5">
              {challenges.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#ED3237]/10 flex items-center justify-center shrink-0 mt-0.5 text-[#ED3237]">
                    <AlertCircle className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <Link
              href="#solutions"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold text-white bg-[#373435] hover:bg-[#252324] shadow-md transition-all active:scale-95"
            >
              <span>Explore Diagnostic Solutions</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#009966]" />
            </Link>
          </div>
        </div>

        {/* Right Column: Overlapping Dual Rounded Image Cards matching Video Frame 002s */}
        <div className="lg:col-span-6 relative flex justify-center py-6">
          {/* Card 1: Senior Clinician */}
          <div className="relative w-64 sm:w-80 aspect-[4/5] rounded-[36px] overflow-hidden border-4 border-white shadow-xl bg-slate-100 z-10">
            <Image
              src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600&h=800"
              alt="Department Radiologist"
              fill
              className="object-cover"
            />
          </div>

          {/* Card 2: Overlapping Attending Physician with Hand Gestures */}
          <div className="absolute top-16 right-4 sm:right-8 w-56 sm:w-72 aspect-[4/5] rounded-[36px] overflow-hidden border-4 border-white shadow-2xl bg-slate-900 z-20">
            <Image
              src="https://images.unsplash.com/photo-1594824813501-48358488e0f6?auto=format&fit=crop&q=80&w=600&h=800"
              alt="Diagnostic Imaging Specialist"
              fill
              className="object-cover"
            />
          </div>

          {/* Decorative Vector Doodle */}
          <div className="absolute -top-4 right-0 z-30 text-[#ED3237] opacity-80 hidden sm:block">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
