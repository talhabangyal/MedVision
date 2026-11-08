"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface CtaBannerProps {
  onBookDemo?: () => void;
}

export function CtaBanner({ onBookDemo }: CtaBannerProps) {
  return (
    <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Expansive Rounded Card matching Reference Video Frame 018s */}
      <div className="relative overflow-hidden rounded-[36px] sm:rounded-[52px] bg-[#373435] text-white p-8 sm:p-16 lg:p-20 text-center space-y-6 shadow-[0_30px_70px_-20px_rgba(55,52,53,0.45)] border border-slate-700/80">
        {/* Luminous Glow Accents */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-[#009966]/25 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-[#ED3237]/15 blur-[130px] pointer-events-none" />

        {/* Decorative Constellations on left and right matching Video */}
        <div className="absolute top-10 left-10 text-[#00A870]/40 hidden md:block">
          <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="currentColor">
            <path d="M10 80 Q 40 20 90 30" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="10" cy="80" r="4" fill="currentColor" />
            <circle cx="90" cy="30" r="4" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute bottom-10 right-10 text-emerald-400/40 hidden md:block">
          <Sparkles className="w-12 h-12" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Elevate Your Diagnostic Precision &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-[#00A870]">
              Imaging Workflow
            </span>
          </h2>

          {/* Squiggle */}
          <div className="flex justify-center">
            <svg
              className="w-36 h-4 text-amber-400"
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

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
            Experience automated 3D volumetric analysis, multi-planar reformatting, and HIPAA
            Safe Harbor de-identification built for modern healthcare facilities.
          </p>

          <div className="pt-4 flex justify-center">
            <button
              type="button"
              onClick={onBookDemo}
              className="relative group overflow-hidden inline-flex items-center gap-2 px-8 sm:px-10 py-4 rounded-full text-xs sm:text-sm font-bold text-[#373435] bg-amber-400 hover:bg-amber-300 shadow-[0_12px_24px_-6px_rgba(251,191,36,0.45)] transition-all active:scale-95 cursor-pointer"
            >
              <span>Launch Interactive Platform Demo</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
