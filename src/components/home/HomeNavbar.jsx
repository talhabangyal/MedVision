"use client";
import React, { Suspense, useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
export const secondaryNavLinks = [
    { title: "Home", href: "/" },
    { title: "About", href: "/pages/about" },
    { title: "Publications", href: "/publications" },
    { title: "Policies", href: "/policies" },
    { title: "FAQ", href: "/pages/faq" },
    { title: "Contact", href: "/pages/contact" },
];
export const defaultHomeNavLinks = [
    { title: "Home", href: "/" },
    { title: "Solutions", href: "/#solutions" },
    { title: "Reviews", href: "/#reviews" },
    { title: "Pricing", href: "/#pricing" },
    { title: "Research", href: "/#research" },
];
function HomeNavbarInner({ links } = {}) {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("/");
    const scrolledRef = useRef(false);
    const activeSectionRef = useRef("/");
    const tickingRef = useRef(false);
    const navLinks = links || defaultHomeNavLinks;
    useEffect(() => {
        const updateScroll = () => {
            const nextScrolled = window.scrollY > 16;
            if (nextScrolled !== scrolledRef.current) {
                scrolledRef.current = nextScrolled;
                setScrolled(nextScrolled);
            }
            if (pathname === "/") {
                let nextSection = "/";
                if (window.scrollY >= 200) {
                    for (const item of navLinks) {
                        if (item.href.startsWith("/#")) {
                            const id = item.href.slice(2);
                            const el = document.getElementById(id);
                            if (el && el.getBoundingClientRect().top <= 160) {
                                nextSection = item.href;
                            }
                        }
                    }
                }
                if (nextSection !== activeSectionRef.current) {
                    activeSectionRef.current = nextSection;
                    setActiveSection(nextSection);
                }
            }
            tickingRef.current = false;
        };
        const handleScroll = () => {
            if (!tickingRef.current) {
                tickingRef.current = true;
                window.requestAnimationFrame(updateScroll);
            }
        };
        updateScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [pathname, navLinks]);
    const handleLinkClick = (e, href) => {
        setMobileMenuOpen(false);
        if (pathname !== "/")
            return;
        if (href === "/") {
            e.preventDefault();
            activeSectionRef.current = "/";
            setActiveSection("/");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        if (href.startsWith("/#")) {
            const id = href.slice(2);
            const el = document.getElementById(id);
            if (el) {
                e.preventDefault();
                activeSectionRef.current = href;
                setActiveSection(href);
                el.scrollIntoView({ behavior: "smooth" });
            }
        }
    };
    const isLinkActive = (href) => {
        if (pathname === "/") {
            if (href === "/")
                return activeSection === "/";
            if (href.startsWith("/#"))
                return activeSection === href;
        }
        if (href === "/")
            return pathname === "/";
        if (href.startsWith("/#"))
            return false;
        return pathname === href || pathname.startsWith(`${href}/`);
    };
    return (<nav className="fixed top-4 sm:top-5 inset-x-0 z-50 mx-auto px-4 sm:px-6 lg:px-8">
      {/* Floating Apple Liquid Glass Pill Navbar */}
      <div className={`liquid-glass-pill relative rounded-full px-5 sm:px-6 flex items-center justify-between transition-[padding,box-shadow] duration-200 ${scrolled
            ? "py-2 shadow-[0_16px_38px_-12px_rgba(0,40,25,0.13),_inset_0_1.5px_2px_rgba(255,255,255,1)]"
            : "py-2.5"}`}>
        {/* Top Hairline Specular Reflection */}
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"/>

        {/* Transparent Floating Logo (Never wrapped in background box) */}
        <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90 shrink-0">
          <Image src="/logo/logo.svg" alt="MedVision AI Logo" width={150} height={36} priority className="h-7 sm:h-8 w-auto object-contain"/>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
          {navLinks.map((item) => {
            const active = isLinkActive(item.href);
            return (<Link key={item.title} href={item.href} onClick={(e) => handleLinkClick(e, item.href)} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-150 ${active
                    ? "bg-[#009966]/12 text-[#007A52] border border-[#009966]/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]"
                    : "text-slate-600 hover:text-[#009966] hover:bg-white/65 border border-transparent"}`}>
                {item.title}
              </Link>);
        })}
        </div>

        {/* Right CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link href="/auth/login" className="liquid-btn-emerald group inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs font-bold cursor-pointer">
            <span className="relative z-10 flex items-center gap-1">
              <span>Launch Platform</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button type="button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden liquid-btn-glass h-9 w-9 flex items-center justify-center rounded-full text-slate-700 cursor-pointer" aria-label="Toggle navigation" aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <X className="w-4 h-4 text-[#009966]"/> : <Menu className="w-4 h-4"/>}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (<div className="lg:hidden mt-2.5 p-4 rounded-3xl liquid-glass-shell space-y-2 animate-glass-fade-up">
          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map((item) => {
                const active = isLinkActive(item.href);
                return (<Link key={item.title} href={item.href} onClick={() => setMobileMenuOpen(false)} className={`px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-colors ${active
                        ? "bg-[#009966]/12 text-[#007A52] border border-[#009966]/25"
                        : "text-slate-700 hover:text-[#009966] hover:bg-white/70 border border-transparent"}`}>
                  {item.title}
                </Link>);
            })}
          </div>
        </div>)}
    </nav>);
}

export function HomeNavbar({ links } = {}) {
    return (
        <Suspense fallback={<div className="h-16" />}>
            <HomeNavbarInner links={links} />
        </Suspense>
    );
}
