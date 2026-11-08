"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ArrowUpRight, Sparkles, Activity } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Asymmetrical Hero Block based on Reference Video */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8">
          {/* Asymmetrical Curved Polygon Shell */}
          <div className="relative overflow-hidden rounded-[36px] sm:rounded-[44px] bg-[#373435] text-white p-7 sm:p-12 shadow-[0_25px_60px_-15px_rgba(55,52,53,0.35)] border border-slate-700/60 transition-transform duration-300">
            {/* Luminous Brand Ambient Glow Orbs inside card */}
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#009966]/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-[#ED3237]/15 blur-3xl pointer-events-none" />

            {/* Top Pill Tag & Decorative Squiggle */}
            <div className="flex items-center gap-4 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-[#009966] text-white shadow-xs">
                <Activity className="w-3.5 h-3.5" />
                <span>Diagnostic AI 3.0</span>
              </span>

              {/* Decorative Vector Squiggle matching Reference Video */}
              <svg
                className="w-24 sm:w-32 h-6 text-[#00A870]"
                viewBox="0 0 140 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 14C24 4 36 26 56 16C76 6 88 28 108 18C120 12 130 22 136 20"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.1] mb-5">
              Scale Diagnostic Speed{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-[#00A870]">
                Without Losing Precision
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mb-8 font-normal">
              High-velocity cloud DICOM analysis built for clinical radiology reading rooms.
              Execute 3D volumetric organ segmentation, automated tumor kinetics, and multi-planar
              reconstruction in sub-second inference.
            </p>

            {/* Primary Action Button */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/auth/signup"
                className="relative group overflow-hidden inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#00A870] via-[#009966] to-[#007A52] hover:from-[#00B87A] hover:to-[#008559] shadow-[0_12px_24px_-6px_rgba(0,153,102,0.5),_inset_0_1px_1px_rgba(255,255,255,0.45)] active:scale-95 transition-all cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>Start Free Trial</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent rounded-t-full pointer-events-none" />
              </Link>

              <Link
                href="#solutions"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md transition-all"
              >
                <span>View Modalities</span>
              </Link>
            </div>
          </div>

          {/* Social Proof Strip matching Reference Video */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-2 px-2">
            {/* Avatars Pile */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5 overflow-hidden">
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=120&h=120"
                  alt="Dr. Elena Vance"
                />
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120&h=120"
                  alt="Prof. Marcus Thorne"
                />
                <img
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1594824813501-48358488e0f6?auto=format&fit=crop&q=80&w=120&h=120"
                  alt="Dr. Sarah Mitchell"
                />
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#373435]">10,000+</p>
                <p className="text-xs text-slate-500 font-medium">Attending Clinicians</p>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="hidden sm:block h-8 w-px bg-slate-300" />

            {/* Star Rating */}
            <div>
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500" />
                ))}
                <span className="text-xs font-bold text-[#373435] ml-1">4.9 / 5.0</span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Over 100K+ Clinical Studies</p>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Specialist & Radiology Diagnostics Imagery */}
        <div className="lg:col-span-5 relative flex justify-center">
          {/* Subtle Ambient Background Ring */}
          <div className="absolute inset-0 m-auto w-[360px] sm:w-[440px] h-[360px] sm:h-[440px] rounded-full bg-gradient-to-tr from-[#009966]/20 via-[#00A870]/10 to-transparent blur-2xl -z-10" />

          {/* Hero Portrait with Decorative Curved Borders matching Reference Video */}
          <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-[36px] sm:rounded-[44px] overflow-hidden border-2 border-white shadow-2xl bg-slate-900/5">
            <Image
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800&h=1000"
              alt="Lead Clinical Radiologist"
              fill
              priority
              className="object-cover object-top"
            />

            {/* Floating Telemetry Glass Pill on Image */}
            <div className="absolute bottom-5 inset-x-5 backdrop-blur-xl bg-white/85 border border-white/90 p-4 rounded-2xl shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#009966]/15 flex items-center justify-center text-[#009966] font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#373435]">Automated MPR Complete</p>
                  <p className="text-[11px] text-slate-500">Volumetric Dice Score: 98.4%</p>
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#009966] bg-[#009966]/10 px-2 py-0.5 rounded-full">
                Live
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
