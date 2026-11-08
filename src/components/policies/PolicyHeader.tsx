"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, ArrowLeft, Menu, X } from "lucide-react";
import { PolicySidebar } from "./PolicySidebar";

export function PolicyHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-[30px] bg-white/75 border-b border-white/80 shadow-[0_2px_15px_rgba(0,0,0,0.02)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo - Floating Transparent Vector (Strict AGENTS.md rule: NEVER wrapped in a container box) */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-white/60 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link
            href="/"
            className="inline-flex items-center transition-opacity hover:opacity-90"
          >
            <Image
              src="/logo/logo.svg"
              alt="MedVision AI Logo"
              width={160}
              height={40}
              priority
              className="h-8 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Center / Right Telemetry Badge & Action Links */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#009966]/10 border border-[#009966]/20 text-[#009966] text-xs font-semibold backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#009966] animate-pulse" />
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>HIPAA Compliant &amp; DICOM Secure</span>
          </div>

          <Link
            href="/auth/login"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 bg-white/70 hover:bg-white/90 border border-white/80 shadow-xs hover:text-[#009966] transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#009966]" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-[#F2F6F3]/95 backdrop-blur-2xl p-6 overflow-y-auto border-t border-slate-200/60 shadow-xl">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Legal &amp; Clinical Policies
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs text-[#009966] font-semibold"
            >
              Close Menu
            </button>
          </div>
          <PolicySidebar onItemClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </header>
  );
}
