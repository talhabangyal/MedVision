"use client";

import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface CtaBannerProps {
  onBookDemo?: () => void;
}

export function CtaBanner({ onBookDemo }: CtaBannerProps) {
  return (
    <section className="py-12 sm:py-20 mx-auto px-4 sm:px-6 lg:px-8">
      {/* Expansive Dark Apple Liquid Glass Banner */}
      <div data-aos="zoom-in" className="liquid-glass-dark relative overflow-hidden rounded-[36px] sm:rounded-[52px] text-white p-8 sm:p-16 lg:p-20 text-center space-y-6">
        {/* Top Specular Reflection */}
        <div className="pointer-events-none absolute inset-x-14 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        {/* Luminous Glow Accents */}
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(0,153,102,0.28) 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(237,50,55,0.16) 0%, transparent 70%)" }}
        />

        {/* Decorative Constellations */}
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
        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Elevate Your Diagnostic Precision &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-[#00A870] to-emerald-400">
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
              className="relative group overflow-hidden inline-flex items-center gap-2 px-8 sm:px-10 py-4 rounded-full text-xs sm:text-sm font-bold text-[#373435] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 border border-amber-200/70 shadow-[0_14px_30px_-6px_rgba(251,191,36,0.45),_inset_0_1.5px_1.5px_rgba(255,255,255,0.65)] transition-all active:scale-95 cursor-pointer"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/35 to-transparent rounded-t-full" />
              <span className="relative z-10 flex items-center gap-2">
                <span>Launch Interactive Platform Demo</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
