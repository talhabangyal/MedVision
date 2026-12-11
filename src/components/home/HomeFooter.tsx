"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useCurrentYear } from "@/hooks/useCurrentYear";

export function HomeFooter() {
  const year = useCurrentYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="relative liquid-glass-dark text-white pt-16 sm:pt-24 pb-12 overflow-hidden rounded-t-[40px] sm:rounded-t-[64px]">
      {/* Top Specular Edge Reflection */}
      <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />

      {/* Luminous Ambient Refraction Orbs */}
      <div
        className="pointer-events-none absolute -top-28 left-1/4 w-[420px] h-[420px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,153,102,0.22) 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-4 right-1/5 w-[380px] h-[380px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(237,50,55,0.13) 0%, transparent 70%)" }}
      />

      <div data-aos="fade-up" className="mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
              <Image
                src="/logo/logo.svg"
                alt="MedVision AI Logo"
                width={160}
                height={40}
                priority
                className="h-8 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Clinical-grade medical image analysis platform accelerating 3D DICOM volumetric
              reconstruction, tumor kinetics, and radiologist workflows under zero-trust HIPAA
              protections.
            </p>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Company</h4>
            <ul className="space-y-2.5 text-xs font-semibold text-slate-300">
              <li>
                <Link href="/" className="hover:text-[#00A870] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-[#00A870] transition-colors">
                  News & Blogs
                </Link>
              </li>
              <li>
                <Link href="/pages/about" className="hover:text-[#00A870] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/pages/contact" className="hover:text-[#00A870] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Quick Links</h4>
            <ul className="space-y-2.5 text-xs font-semibold text-slate-300">
              <li>
                <Link href="/#solutions" className="hover:text-[#00A870] transition-colors">
                  Diagnostic Solutions
                </Link>
              </li>
              <li>
                <Link href="/#research" className="hover:text-[#00A870] transition-colors">
                  Research
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-[#00A870] transition-colors">
                  Clinical Reviews
                </Link>
              </li>
              <li>
                <Link href="/policies" className="hover:text-[#00A870] transition-colors">
                  Policy
                </Link>
              </li>
              <li>
                <Link href="/pages/faq" className="hover:text-[#00A870] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Subscribe to our clinical updates
            </h4>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative flex items-center">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/[0.08] hover:bg-white/[0.12] focus:bg-white/[0.14] text-white placeholder:text-slate-400 text-xs rounded-full py-3 pl-4 pr-24 border border-white/15 focus:border-[#00A870]/70 focus:ring-4 focus:ring-[#009966]/20 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] outline-none transition-all"
                />
                <button
                  type="submit"
                  className="liquid-btn-emerald absolute right-1 top-1 bottom-1 px-3.5 rounded-full text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span className="relative z-10 flex items-center gap-1">
                    <span>Submit</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] text-[#00A870] font-medium">Thank you for subscribing!</p>
              )}
            </form>

            <div className="pt-2">
              <p className="text-xs text-slate-400 mb-2.5">Follow our research:</p>
              <div className="flex items-center gap-2.5">
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md hover:bg-[#009966] hover:border-[#00A870] hover:shadow-[0_0_20px_rgba(0,153,102,0.45)] flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95"
                  aria-label="X / Twitter"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md hover:bg-[#009966] hover:border-[#00A870] hover:shadow-[0_0_20px_rgba(0,153,102,0.45)] flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95"
                  aria-label="LinkedIn"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.48 1.48 0 1 0 0-2.96 1.48 1.48 0 0 0 0 2.96m1.4 9.74v-8.37H5.06v8.37h2.8z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md hover:bg-[#009966] hover:border-[#00A870] hover:shadow-[0_0_20px_rgba(0,153,102,0.45)] flex items-center justify-center text-slate-300 hover:text-white transition-all active:scale-95"
                  aria-label="GitHub"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span suppressHydrationWarning>&copy; {year} copyright Medvision.ai</span>
          <div className="flex items-center gap-4">
            <Link href="/policies/terms" className="hover:text-[#00A870] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/policies/privacy" className="hover:text-[#00A870] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/policies/hipaa" className="hover:text-[#00A870] transition-colors">
              HIPAA Standards
            </Link>
          </div>
        </div>

        {/* Giant Watermark Typography */}
        <div className="pt-8 select-none pointer-events-none text-center overflow-hidden">
          <span className="text-[14vw] font-black leading-none tracking-tighter text-white/[0.045] uppercase block">
            MEDVISION
          </span>
        </div>
      </div>
    </footer>
  );
}
