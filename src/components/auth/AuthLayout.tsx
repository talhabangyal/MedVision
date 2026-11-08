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
    <div className="relative min-h-screen w-full overflow-hidden bg-[#F2F6F3] flex items-center justify-center p-3 sm:p-6 md:p-10 font-sans select-none">
      {/* Light Apple-style Liquid Ambient Mesh Background tuned to Logo Colors (#009966 and #ED3237) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft pearl jade-white fluid base */}
        <div className="absolute inset-0 bg-radial from-[#FFFFFF] via-[#F1F6F3] to-[#DFEBE4]" />

        {/* Ambient Blurred Liquid Glowing Orbs */}
        <div className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-[#009966]/15 blur-[120px] mix-blend-multiply animate-pulse" />
        <div className="absolute top-1/3 -right-28 w-[580px] h-[580px] rounded-full bg-[#009966]/12 blur-[130px] mix-blend-multiply" />
        <div className="absolute -bottom-40 left-1/3 w-[520px] h-[520px] rounded-full bg-[#ED3237]/10 blur-[130px] mix-blend-multiply" />
        <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-[#00A870]/10 blur-[100px] mix-blend-multiply" />

        {/* Subtle glass grain texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.025] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(0,0,0,0.8) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Master Apple Liquid Glass Container (Light Theme) */}
      <div className="relative z-10 w-full max-w-[1240px] min-h-[760px] rounded-[36px] sm:rounded-[44px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 backdrop-blur-[50px] bg-white/[0.78] border border-white/90 shadow-[0_25px_80px_-15px_rgba(0,40,25,0.08),_0_10px_25px_-5px_rgba(0,0,0,0.03),_inset_0_1px_2px_rgba(255,255,255,1),_inset_0_-1px_1px_rgba(0,0,0,0.02)]">
        
        {/* Left Column: Glass Form & Navigation */}
        <div className="lg:col-span-6 bg-white/[0.55] backdrop-blur-[35px] p-6 sm:p-10 md:p-14 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-slate-200/50">
          
          {/* Brand Logo Header - NO BACKGROUND ON LOGO */}
          <div className="flex items-center justify-between mb-8">
            <Link
              href="/"
              className="inline-flex items-center transition-transform hover:opacity-90 active:scale-[0.99] group"
            >
              <Image
                src="/logo/logo.svg"
                alt="Medical Image Analysis Logo"
                width={175}
                height={46}
                priority
                className="h-8 sm:h-9 w-auto max-w-[190px] object-contain group-hover:scale-[1.02] transition-transform drop-shadow-2xs"
              />
            </Link>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#009966] bg-[#009966]/10 backdrop-blur-md border border-[#009966]/20 shadow-[0_2px_8px_rgba(0,153,102,0.08)] px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ED3237] animate-pulse" />
              Clinical DICOM v3.0
            </span>
          </div>

          {/* Centered Form Wrapper */}
          <div className="w-full max-w-[400px] mx-auto my-auto py-2">
            <div className="text-center mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#373435] drop-shadow-xs">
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
          <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center justify-center text-[11px] text-slate-500 text-center font-medium">
            <span suppressHydrationWarning>&copy; {year} copyright Medvision.ai</span>
          </div>
        </div>

        {/* Right Column: Liquid Glass Testimonial & Architectural Illustration */}
        <div className="hidden lg:flex lg:col-span-6 bg-gradient-to-br from-white/[0.45] via-white/[0.25] to-[#009966]/[0.05] backdrop-blur-[35px] p-10 md:p-14 flex-col justify-between relative overflow-hidden">
          
          {/* Floating Liquid Glass Testimonial Card */}
          <div className="w-full max-w-md mx-auto pt-4 z-10">
            <div className="p-7 rounded-[32px] bg-white/[0.75] backdrop-blur-2xl border border-white/95 shadow-[0_20px_50px_rgba(0,0,0,0.04),_inset_0_1px_2px_rgba(255,255,255,1)] transition-all hover:bg-white/[0.82]">
              {/* Crimson Accent Quote Mark matching logo's #ED3237 */}
              <div className="text-[#ED3237] font-serif text-5xl leading-none select-none mb-2 drop-shadow-xs">
                “
              </div>

              {/* Testimonial Body */}
              <p className="text-[#373435] font-semibold text-[17px] leading-snug tracking-tight mb-4">
                {quote.text}
              </p>

              {/* Bottom Closing Quote Mark */}
              <div className="text-[#ED3237] font-serif text-5xl leading-none select-none text-right -mt-4 mb-2 drop-shadow-xs">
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
                  <div className="w-11 h-11 rounded-full bg-[#009966] text-white flex items-center justify-center font-bold text-sm shadow-md">
                    {quote.author[0]}
                  </div>
                )}
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#373435] leading-tight">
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
