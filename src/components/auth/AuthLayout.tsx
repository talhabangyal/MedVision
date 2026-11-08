"use client";

import React from "react";
import Link from "next/link";
import { Activity } from "lucide-react";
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
  return (
    <div className="min-h-screen w-full bg-[#E5E9E1] flex items-center justify-center p-0 sm:p-4 md:p-8 font-sans">
      {/* Outer rounded window card matching the reference image presentation */}
      <div className="w-full max-w-[1240px] min-h-[760px] bg-white rounded-none sm:rounded-[36px] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-slate-200/80">
        
        {/* Left Column: Form & Navigation */}
        <div className="lg:col-span-6 bg-[#F4F5ED] p-6 sm:p-10 md:p-14 flex flex-col justify-between relative">
          
          {/* Brand Logo Header */}
          <div className="flex items-center justify-between mb-8">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-slate-900 group"
            >
              <div className="w-8 h-8 rounded-xl bg-[#1E4D38] flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
                <Activity className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-[#1E4D38] leading-none">
                  MedVision<span className="text-emerald-600">.ai</span>
                </span>
                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-0.5">
                  Medical Imaging Suite
                </span>
              </div>
            </Link>

            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-100/70 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              Clinical DICOM v3.0
            </span>
          </div>

          {/* Centered Form Wrapper */}
          <div className="w-full max-w-[400px] mx-auto my-auto py-2">
            <div className="text-center mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs sm:text-sm text-slate-500 mt-1.5 font-normal max-w-sm mx-auto">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Injected Page Form */}
            {children}
          </div>

          {/* Bottom Security / Compliance Badge */}
          <div className="mt-8 pt-4 border-t border-slate-300/60 flex items-center justify-between text-[11px] text-slate-400">
            <span>HIPAA Compliant & ISO 27001</span>
            <span className="hidden sm:inline">256-Bit TLS Diagnostic Link</span>
          </div>
        </div>

        {/* Right Column: Testimonial & Architectural Illustration */}
        <div className="hidden lg:flex lg:col-span-6 bg-white p-10 md:p-14 flex-col justify-between relative overflow-hidden">
          
          {/* Testimonial Quote Section */}
          <div className="w-full max-w-md mx-auto pt-6 z-10">
            {/* Orange Quote Mark */}
            <div className="text-[#E26D2F] font-serif text-5xl leading-none select-none mb-3">
              “
            </div>

            {/* Testimonial Body */}
            <p className="text-slate-800 font-semibold text-lg leading-snug tracking-tight mb-4">
              {quote.text}
            </p>

            {/* Bottom Closing Quote Mark */}
            <div className="text-[#E26D2F] font-serif text-5xl leading-none select-none text-right -mt-2 mb-4">
              ”
            </div>

            {/* Author Profile */}
            <div className="flex items-center gap-3.5 mt-2">
              {quote.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={quote.avatarUrl}
                  alt={quote.author}
                  className="w-10 h-10 rounded-full object-cover border-2 border-emerald-900/10 shadow-xs"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#1E4D38] text-white flex items-center justify-center font-bold text-sm">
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

          {/* Medical & Architectural Line Illustration */}
          <div className="w-full mt-auto pt-8">
            <MedicalAuthIllustration />
          </div>
        </div>

      </div>
    </div>
  );
}
