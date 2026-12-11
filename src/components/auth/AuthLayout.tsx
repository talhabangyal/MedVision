"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MedicalAuthIllustration } from "./AuthIllustration";
import { LiquidMeshBackdrop } from "@/components/ui";
import { useCurrentYear } from "@/hooks/useCurrentYear";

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
  const year = useCurrentYear();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#E8F3EE] flex items-center justify-center p-3 sm:p-6 md:p-10 font-sans select-none">
      {/* Inline SVG Optical Refraction Filter for Apple Liquid Glass Lens Distortion */}
      <svg className="sr-only" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="apple-liquid-lens" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012"
              numOctaves="2"
              seed="7"
              result="lensNoise"
            />
            <feGaussianBlur in="lensNoise" stdDeviation="6" result="smoothLens" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothLens"
              scale="10"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Chromatic Apple Liquid Mesh Backdrop */}
      <LiquidMeshBackdrop variant="auth" />

      {/* Sculptural Refracting Color Spheres Positioned Directly Behind the Glass Shell */}
      <div className="relative w-full flex items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-14 w-72 h-72 rounded-full z-0"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, rgba(0, 184, 122, 0.55) 0%, rgba(0, 153, 102, 0.22) 52%, transparent 74%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 left-1/3 w-80 h-80 rounded-full z-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(237, 50, 55, 0.36) 0%, rgba(237, 50, 55, 0.10) 54%, transparent 74%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 -right-12 w-80 h-80 rounded-full z-0"
          style={{
            background:
              "radial-gradient(circle at 45% 45%, rgba(0, 153, 102, 0.45) 0%, rgba(0, 168, 112, 0.16) 55%, transparent 75%)",
          }}
        />

        {/* Master Apple iOS 26 Liquid Glass Shell */}
        <div
          data-aos="zoom-in"
          className="apple-liquid-panel relative z-10 w-full min-h-[760px] rounded-[36px] sm:rounded-[44px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Diagonal 135° Specular Glass Glare Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/10 z-0"
          />

          {/* Top & Bottom Fresnel Rim Hairlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 bottom-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent z-20"
          />

          {/* Left Column: Translucent Liquid Glass Form Chamber */}
          <div className="lg:col-span-6 relative z-10 bg-white/[0.26] p-6 sm:p-10 md:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/65 shadow-[inset_-1px_0_1px_rgba(255,255,255,0.65)]">
            {/* Brand Logo Header - STRICT RULE: NO BACKGROUND ON LOGO */}
            <div className="flex items-center justify-between mb-6">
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
                  className="h-8 sm:h-9 w-auto max-w-[190px] object-contain group-hover:scale-[1.02] transition-transform"
                />
              </Link>

              <span className="apple-liquid-card inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#007A52] px-3.5 py-1.5 rounded-full">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ED3237] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#ED3237]" />
                </span>
                Clinical DICOM v3.0
              </span>
            </div>

            {/* Inner Convex Liquid Glass Form Pedestal */}
            <div className="apple-liquid-card apple-liquid-card-lens w-full max-w-[430px] mx-auto my-auto rounded-[32px] p-6 sm:p-8">
              {/* Top Specular Meniscus on Form Card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
              />

              <div className="text-center mb-6">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#373435]">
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

            {/* Bottom Copyright */}
            <div className="mt-6 pt-4 border-t border-white/60 flex items-center justify-center text-[11px] text-slate-600 text-center font-medium">
              <span suppressHydrationWarning>&copy; {year} copyright Medvision.ai</span>
            </div>
          </div>

          {/* Right Column: Refracting Liquid Glass Testimonial & Architectural Illustration */}
          <div className="hidden lg:flex lg:col-span-6 relative z-10 bg-gradient-to-br from-[#009966]/[0.08] via-white/[0.12] to-[#ED3237]/[0.06] p-10 md:p-14 flex-col justify-between overflow-hidden">
            {/* Floating Convex Lens Testimonial Card */}
            <div data-aos="fade-up" data-aos-delay="120" className="w-full max-w-md mx-auto pt-2 z-10">
              <div className="apple-liquid-card apple-liquid-card-lens p-7 rounded-[32px] hover:-translate-y-1">
                {/* Diagonal Specular Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-br from-white/45 via-transparent to-transparent"
                />

                <div className="relative z-10">
                  {/* Crimson Accent Quote Mark matching logo's #ED3237 */}
                  <div className="text-[#ED3237] font-serif text-5xl leading-none select-none mb-2">
                    “
                  </div>

                  {/* Testimonial Body */}
                  <p className="text-[#373435] font-semibold text-[17px] leading-snug tracking-tight mb-4">
                    {quote.text}
                  </p>

                  {/* Bottom Closing Quote Mark */}
                  <div className="text-[#ED3237] font-serif text-5xl leading-none select-none text-right -mt-4 mb-2">
                    ”
                  </div>

                  {/* Author Profile with Liquid Glass Avatar Ring */}
                  <div className="flex items-center gap-3.5 pt-3.5 border-t border-white/70">
                    {quote.avatarUrl ? (
                      <div className="p-0.5 rounded-full bg-white/75 border border-white shadow-[0_4px_12px_rgba(0,40,25,0.12)] shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={quote.avatarUrl}
                          alt={quote.author}
                          className="w-11 h-11 rounded-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-[#009966] text-white flex items-center justify-center font-bold text-sm shadow-md">
                        {quote.author[0]}
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[#373435] leading-tight">
                        {quote.author}
                      </span>
                      <span className="text-[11px] text-slate-600 font-medium leading-tight">
                        {quote.role}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Medical & Architectural Line Illustration */}
            <div data-aos="fade-up" data-aos-delay="200" className="w-full mt-auto pt-6 opacity-95">
              <MedicalAuthIllustration />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
