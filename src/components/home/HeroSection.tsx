"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ArrowUpRight, Sparkles, Activity } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Smoked Obsidian Apple Liquid Glass Hero Card */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-7">
          <div data-aos="fade-up" className="liquid-glass-dark relative overflow-hidden rounded-[36px] sm:rounded-[44px] text-white p-7 sm:p-12 transition-transform duration-500">
            {/* Top Specular Edge Reflection */}
            <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

            {/* Luminous Brand Ambient Glow Orbs inside card (zero-filter radial gradients) */}
            <div
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(0,153,102,0.32) 0%, transparent 70%)" }}
            />
            <div
              className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(237,50,55,0.18) 0%, transparent 70%)" }}
            />

            {/* Top Pill Tag & Decorative Squiggle */}
            <div className="relative z-10 flex items-center gap-4 mb-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-[#009966]/85 backdrop-blur-md text-white border border-white/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]">
                <Activity className="w-3.5 h-3.5" />
                <span>Diagnostic AI 3.0</span>
              </span>

              {/* Decorative Vector Squiggle */}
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
            <h1 className="relative z-10 text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.08] mb-5">
              Scale Diagnostic Speed{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-[#00A870] to-emerald-400">
                Without Losing Precision
              </span>
            </h1>

            {/* Subtitle */}
            <p className="relative z-10 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mb-8 font-normal">
              We explain your X-rays in clear, plain language using AI—helping you understand
              every finding in seconds. Want a specialist&apos;s opinion? Easily book an appointment
              to consult certified doctors directly on the platform.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="relative z-10 flex flex-wrap items-center gap-4">
              <Link
                href="/auth/signup"
                className="liquid-btn-emerald group inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full text-sm font-bold cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>Start Free Trial</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>

              <Link
                href="#solutions"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-white/95 hover:text-white bg-white/[0.1] hover:bg-white/[0.18] border border-white/25 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] transition-all active:scale-95"
              >
                <span>View Modalities</span>
              </Link>
            </div>
          </div>

          {/* Frosted Liquid Glass Social Proof Telemetry Bar */}
          <div data-aos="fade-up" data-aos-delay="120" className="liquid-glass-pill rounded-3xl sm:rounded-full px-5 py-3.5 inline-flex flex-wrap items-center gap-5 sm:gap-8">
            {/* Avatars Pile */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5 overflow-hidden">
                <Image
                  width={40}
                  height={40}
                  unoptimized
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=120&h=120"
                  alt="Dr. Elena Vance"
                />
                <Image
                  width={40}
                  height={40}
                  unoptimized
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover shadow-sm"
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=120&h=120"
                  alt="Prof. Marcus Thorne"
                />
                <Image
                  width={40}
                  height={40}
                  unoptimized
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
            <div className="hidden sm:block h-8 w-px bg-slate-300/80" />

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

        {/* Right Column: Hero Specialist with Multi-Layer Glass Frame */}
        <div data-aos="zoom-in" data-aos-delay="150" className="lg:col-span-5 relative flex justify-center">
          {/* Ambient Refraction Halo */}
          <div
            className="absolute inset-0 m-auto w-[360px] sm:w-[440px] h-[360px] sm:h-[440px] rounded-full -z-10 pointer-events-none"
            style={{ background: "radial-gradient(circle, rgba(0,153,102,0.22) 0%, rgba(0,168,112,0.08) 45%, transparent 70%)" }}
          />

          {/* Outer Glass Bezel Frame */}
          <div className="liquid-glass-card group relative w-full max-w-[430px] p-2.5 rounded-[40px] sm:rounded-[48px]">
            <div className="relative w-full aspect-[4/5] rounded-[32px] sm:rounded-[40px] overflow-hidden bg-slate-900/5">
              <Image
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800&h=1000"
                alt="Lead Clinical Radiologist"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 430px"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* Subtle Top Specular Gloss on Portrait */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-black/25" />

              {/* Floating visionOS Telemetry Glass HUD Pill */}
              <div className="liquid-glass-pill absolute bottom-4 inset-x-4 p-3.5 sm:p-4 rounded-2xl flex items-center justify-between transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#009966]/15 border border-[#009966]/25 flex items-center justify-center text-[#009966] font-bold shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#373435]">Automated MPR Complete</p>
                    <p className="text-[11px] text-slate-500 font-medium">Volumetric Dice Score: 98.4%</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#007A52] bg-[#009966]/12 border border-[#009966]/25 px-2.5 py-1 rounded-full">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#009966] opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#009966]" />
                  </span>
                  Live
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
