"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowLeft, Menu, X, Home, Info, Mail, HelpCircle } from "lucide-react";

export function PolicyHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mainNavLinks = [
    { title: "Home", href: "/", icon: Home },
    { title: "About Us", href: "/pages/about", icon: Info },
    { title: "Contact", href: "/pages/contact", icon: Mail },
    { title: "FAQ", href: "/pages/faq", icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Header Bar with Apple Liquid Glass Frosting */}
      <div className="w-full liquid-glass-pill rounded-none border-x-0 border-t-0 transition-all">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Side: Mobile Menu Button & Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden liquid-btn-glass h-10 w-10 flex items-center justify-center rounded-xl text-slate-700 hover:text-slate-900 cursor-pointer"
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

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {mainNavLinks.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-[#009966]/12 text-[#007A52] border border-[#009966]/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]"
                      : "text-slate-600 hover:text-[#009966] hover:bg-white/75 border border-transparent"
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* Right Side: Back to Sign In Action Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="liquid-btn-glass inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 hover:text-[#009966]"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#009966]" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden liquid-glass-shell rounded-none border-x-0 px-4 py-4 animate-glass-fade-up">
          <div className="grid grid-cols-2 gap-2.5">
            {mainNavLinks.map((link) => {
              const IconComponent = link.icon;
              return (
                <Link
                  key={link.title}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="liquid-glass-card flex items-center gap-2.5 px-3.5 py-3 rounded-2xl text-xs font-bold text-slate-700 hover:text-[#009966]"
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
