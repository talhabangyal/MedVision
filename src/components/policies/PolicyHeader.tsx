"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Menu, X, Home, Info, Mail, HelpCircle } from "lucide-react";

export function PolicyHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mainNavLinks = [
    { title: "Home", href: "/", icon: Home },
    { title: "About Us", href: "/about", icon: Info },
    { title: "Contact", href: "/contact", icon: Mail },
    { title: "FAQ", href: "/faq", icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Header Bar with Liquid Glass Specular Frosting */}
      <div className="w-full backdrop-blur-[30px] bg-white/85 border-b border-white/80 shadow-[0_2px_15px_rgba(0,0,0,0.02)] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Side: Mobile Menu Button & Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden h-10 w-10 flex items-center justify-center rounded-xl bg-white/70 hover:bg-white text-slate-700 hover:text-slate-900 border border-white/80 shadow-2xs transition-all cursor-pointer active:scale-95"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#009966]" />
              ) : (
                <Menu className="w-5 h-5 text-slate-700" />
              )}
            </button>

            {/* Floating Transparent Vector Logo (Strict AGENTS.md rule: NEVER wrapped in a container box) */}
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

          {/* Center: Desktop Navigation Links (Home, About Us, Contact, FAQ) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {mainNavLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-600 hover:text-[#009966] hover:bg-white/70 transition-all duration-150"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Right Side: Back to Sign In Action Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 bg-white/75 hover:bg-white/95 border border-white/80 shadow-xs hover:text-[#009966] transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#009966]" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown Menu: Strictly showing Home, About Us, Contact, FAQ */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/80 bg-white/95 backdrop-blur-2xl shadow-xl px-4 py-4 animate-in fade-in-50 duration-150">
          <div className="grid grid-cols-2 gap-2.5">
            {mainNavLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <Link
                  key={link.title}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3.5 py-3 rounded-2xl bg-[#F2F6F3]/75 hover:bg-[#F2F6F3] border border-white/90 text-xs font-bold text-slate-700 hover:text-[#009966] transition-all shadow-2xs"
                >
                  <IconComponent className="w-4 h-4 text-[#009966]" />
                  <span>{link.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
