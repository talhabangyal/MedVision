"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface HomeNavbarProps {
  onBookDemo?: () => void;
}

export function HomeNavbar({ onBookDemo }: HomeNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { title: "Home", href: "/" },
    { title: "About Us", href: "/about" },
    { title: "Solutions", href: "#solutions" },
    { title: "Reviews", href: "#reviews" },
    { title: "Pricing", href: "#pricing" },
    { title: "Policies", href: "/policies" },
    { title: "FAQ", href: "/faq" },
    { title: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-4 sm:top-6 inset-x-0 z-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Floating Liquid Glass Pill Navbar */}
      <div className="backdrop-blur-[35px] bg-white/80 border border-white/90 shadow-[0_10px_35px_-5px_rgba(0,40,25,0.06),_inset_0_1px_2px_rgba(255,255,255,0.95)] rounded-full px-5 sm:px-6 py-2.5 flex items-center justify-between transition-all">
        {/* Transparent Floating Logo (Never wrapped in background box) */}
        <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
          <Image
            src="/logo/logo.svg"
            alt="MedVision AI Logo"
            width={150}
            height={36}
            priority
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((item) =>
            item.action ? (
              <button
                key={item.title}
                type="button"
                onClick={item.action}
                className="px-3 py-1.5 rounded-full text-xs font-bold text-[#009966] hover:bg-[#009966]/10 transition-all duration-150 cursor-pointer"
              >
                {item.title}
              </button>
            ) : (
              <Link
                key={item.title}
                href={item.href!}
                className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-[#009966] hover:bg-slate-100/60 transition-all duration-150"
              >
                {item.title}
              </Link>
            )
          )}
        </div>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/auth/login"
            className="relative group overflow-hidden inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-[#00A870] via-[#009966] to-[#007A52] hover:from-[#00B87A] hover:to-[#008559] shadow-[0_6px_20px_-3px_rgba(0,153,102,0.45),_inset_0_1px_1px_rgba(255,255,255,0.4)] active:scale-95 transition-all cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-1">
              <span>Launch Platform</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent rounded-t-full pointer-events-none" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden h-9 w-9 flex items-center justify-center rounded-full bg-slate-100/70 hover:bg-slate-200/80 text-slate-700 transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4 text-[#009966]" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-4 rounded-3xl bg-white/95 backdrop-blur-2xl border border-white/90 shadow-xl space-y-1 animate-in fade-in-50 duration-150">
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((item) =>
              item.action ? (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    item.action!();
                  }}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#009966] bg-[#009966]/10 hover:bg-[#009966]/20 transition-colors text-left cursor-pointer"
                >
                  {item.title}
                </button>
              ) : (
                <Link
                  key={item.title}
                  href={item.href!}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#009966] hover:bg-slate-100/80 transition-colors"
                >
                  {item.title}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
