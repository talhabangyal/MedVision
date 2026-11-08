"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { MedicalAuthIllustration } from "./AuthIllustration";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  quote?: {
    text: string;
    author: string;
    role: string;
    avatarUrl?: string;
  };
}

export function AuthLayout({
  children,
  title,
  subtitle = "Welcome back! Please enter your details to continue",
  quote = {
    text: "Transforming clinical imaging workflows! MedVision makes segmenting complex 3D MRI, CT, and histological scans effortless. Instant diagnostic precision and seamless multi-center collaboration.",
    author: "Dr. Elena Vance, MD, PhD",
    role: "Director of Neuroradiology, Cambridge Clinical Imaging",
    avatarUrl:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=160&h=160",
  },
}: AuthLayoutProps) {
  const [year, setYear] = useState<number | string>("");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0d261c] flex items-center justify-center p-3 sm:p-6 md:p-10 font-sans select-none">
      {/* Dynamic Apple-style Liquid Ambient Mesh Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep emerald-teal fluid base */}
        <div className="absolute inset-0 bg-radial from-[#184e38] via-[#0d2a1f] to-[#071711]" />

        {/* Ambient Blurred Liquid Glowing Orbs */}
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-emerald-400/25 blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute top-1/4 -right-28 w-[600px] h-[600px] rounded-full bg-teal-300/20 blur-[140px] mix-blend-screen" />
        <div className="absolute -bottom-40 left-1/3 w-[550px] h-[550px] rounded-full bg-amber-400/15 blur-[130px] mix-blend-screen" />
        <div className="absolute top-1/2 left-1/4 w-[420px] h-[420px] rounded-full bg-emerald-600/20 blur-[100px] mix-blend-screen" />

        {/* Delicate glass noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Master Apple Liquid Glass Container */}
      <div className="relative z-10 w-full max-w-[1240px] min-h-[760px] rounded-[36px] sm:rounded-[44px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 backdrop-blur-[50px] bg-white/[0.68] border border-white/70 shadow-[0_30px_90px_-20px_rgba(5,20,13,0.5),_inset_0_1px_2px_rgba(255,255,255,0.9),_inset_0_-1px_1px_rgba(0,0,0,0.05)]">
        
        {/* Left Column: Glass Form & Navigation */}
        <div className="lg:col-span-6 bg-white/[0.45] backdrop-blur-[35px] p-6 sm:p-10 md:p-14 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-white/60">
          
          {/* Brand Logo Header */}
          <div className="flex items-center justify-between mb-8">
            <Link
              href="/"
              className="inline-flex items-center p-2 px-3 rounded-2xl bg-white/70 hover:bg-white/90 backdrop-blur-md border border-white/80 shadow-[0_4px_16px_rgba(0,0,0,0.03),_inset_0_1px_1px_rgba(255,255,255,0.9)] transition-all group"
            >
              <Image
                src="/logo/logo.svg"
                alt="Medical Image Analysis Logo"
                width={160}
                height={42}
                priority
                className="h-8 sm:h-9 w-auto max-w-[170px] object-contain group-hover:scale-[1.02] transition-transform"
              />
            </Link>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-900 bg-white/60 backdrop-blur-md border border-white/80 shadow-[0_2px_8px_rgba(0,0,0,0.03),_inset_0_1px_1px_rgba(255,255,255,0.8)] px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              Clinical DICOM v3.0
            </span>
          </div>

          {/* Centered Form Wrapper */}
          <div className="w-full max-w-[400px] mx-auto my-auto py-2">
            <div className="text-center mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 drop-shadow-xs">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 font-normal max-w-sm mx-auto">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Injected Page Form */}
            {children}
          </div>

          {/* Bottom Copyright - Centered without extra text */}
          <div className="mt-8 pt-4 border-t border-slate-300/50 flex items-center justify-center text-[11px] text-slate-500 text-center font-medium">
            <span suppressHydrationWarning>&copy; {year} copyright Medvision.ai</span>
          </div>
        </div>

        {/* Right Column: Liquid Glass Testimonial & Architectural Illustration */}
        <div className="hidden lg:flex lg:col-span-6 bg-gradient-to-br from-white/[0.25] via-white/[0.15] to-emerald-500/[0.08] backdrop-blur-[35px] p-10 md:p-14 flex-col justify-between relative overflow-hidden">
          
          {/* Floating Liquid Glass Testimonial Card */}
          <div className="w-full max-w-md mx-auto pt-4 z-10">
            <div className="p-7 rounded-[32px] bg-white/[0.55] backdrop-blur-2xl border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.06),_inset_0_1px_2px_rgba(255,255,255,0.95)] transition-all hover:bg-white/[0.62]">
              {/* Orange Specular Quote Mark */}
              <div className="text-[#E26D2F] font-serif text-5xl leading-none select-none mb-2 drop-shadow-xs">
                “
              </div>

              {/* Testimonial Body */}
              <p className="text-slate-800 font-semibold text-[17px] leading-snug tracking-tight mb-4">
                {quote.text}
              </p>

              {/* Bottom Closing Quote Mark */}
              <div className="text-[#E26D2F] font-serif text-5xl leading-none select-none text-right -mt-4 mb-2 drop-shadow-xs">
                ”
              </div>

              {/* Author Profile with Liquid Glass avatar ring */}
              <div className="flex items-center gap-3.5 pt-3 border-t border-slate-200/60">
                {quote.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={quote.avatarUrl}
                    alt={quote.author}
                    className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-md"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#1E4D38] text-white flex items-center justify-center font-bold text-sm shadow-md">
                    {quote.author[0]}
                  </div>
                )}
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-900 leading-tight">
                    {quote.author}
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium leading-tight">
                    {quote.role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Medical & Architectural Line Illustration with soft reflections */}
          <div className="w-full mt-auto pt-6 opacity-95">
            <MedicalAuthIllustration />
          </div>
        </div>

      </div>
    </div>
  );
}
