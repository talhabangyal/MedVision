"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Settings,
  Bell,
  User,
  ChevronDown,
  ShieldCheck,
  Stethoscope,
  Menu,
  X,
} from "lucide-react";

interface DashboardHeaderProps {
  currentRole: "patient" | "doctor" | "admin";
  userName: string;
  userSubtitle: string;
  avatarUrl: string;
}

export function DashboardHeader({
  currentRole,
  userName,
  userSubtitle,
  avatarUrl,
}: DashboardHeaderProps) {
  const pathname = usePathname();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const roleNavigation = [
    { title: "Dashboard", href: `/${currentRole}/dashboard` },
    {
      title: currentRole === "patient" ? "My Reports" : currentRole === "doctor" ? "DICOM Studies" : "PACS Nodes",
      href: "#",
    },
    {
      title: currentRole === "patient" ? "My Doctors" : currentRole === "doctor" ? "Patients" : "Clinicians",
      href: "#",
    },
    {
      title: currentRole === "patient" ? "Scans" : currentRole === "doctor" ? "3D Viewer" : "Clusters",
      href: "#",
    },
    { title: "Calendar", href: "#" },
    { title: "Policies", href: "/policies" },
  ];

  return (
    <header className="sticky top-4 sm:top-6 inset-x-0 z-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      {/* Floating Liquid Glass Pill Navbar matching Reference Image */}
      <div className="backdrop-blur-[40px] bg-white/85 border border-white/90 shadow-[0_10px_35px_-5px_rgba(0,40,25,0.06),_inset_0_1px_2px_rgba(255,255,255,0.95)] rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all">
        {/* Left Side: Transparent Floating Logo */}
        <div className="flex items-center gap-3">
          <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
            <Image
              src="/logo/logo.svg"
              alt="MedVision AI Logo"
              width={145}
              height={34}
              priority
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </Link>

          {/* Role Badge Indicator */}
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#009966]/10 text-[#009966] border border-[#009966]/20">
            {currentRole === "patient" && <User className="w-3 h-3" />}
            {currentRole === "doctor" && <Stethoscope className="w-3 h-3" />}
            {currentRole === "admin" && <ShieldCheck className="w-3 h-3" />}
            <span>{currentRole} Portal</span>
          </span>
        </div>

        {/* Center: Navigation Pill Tabs (matching Crextio reference layout) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {roleNavigation.map((item, idx) => {
            const isActive = idx === 0;
            return (
              <Link
                key={item.title}
                href={item.href}
                className={`text-xs font-semibold px-4 py-2 rounded-full transition-all duration-150 ${
                  isActive
                    ? "bg-[#252324] text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] font-bold"
                    : "text-slate-600 hover:text-[#009966] hover:bg-slate-100/70"
                }`}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Right Side: Settings, Notifications & Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Settings Pill */}
          <button
            type="button"
            className="h-9 w-9 rounded-full flex items-center justify-center bg-slate-100/70 hover:bg-slate-200/80 text-slate-700 transition-colors cursor-pointer"
            aria-label="Platform Settings"
          >
            <Settings className="w-4 h-4 text-slate-600" />
          </button>

          {/* Notifications Pill with unread badge */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="h-9 w-9 rounded-full flex items-center justify-center bg-slate-100/70 hover:bg-slate-200/80 text-slate-700 transition-colors relative cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4 text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ED3237] ring-2 ring-white" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-3xl bg-white/95 backdrop-blur-2xl border border-white/90 shadow-2xl p-4 space-y-3 z-50 animate-in fade-in-50 duration-150">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-bold text-[#373435]">Clinical Alerts</span>
                  <span className="text-[10px] font-bold text-[#009966]">3 New</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200/60">
                    <p className="font-bold text-[#009966]">Report Ready to View</p>
                    <p className="text-slate-600 text-[11px]">Brain MRI with contrast completed &amp; explained.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/60">
                    <p className="font-bold text-[#373435]">PACS Sync Verified</p>
                    <p className="text-slate-600 text-[11px]">DICOM series relayed from St. Jude Medical.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Capsule with Dropdown (strictly contains Profile and Setting) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center gap-2 p-1 sm:pr-3 rounded-full bg-white/80 hover:bg-white border border-slate-200/70 shadow-2xs transition-all cursor-pointer"
            >
              <div className="relative w-8 h-8 rounded-full overflow-hidden bg-slate-200">
                <Image
                  src={avatarUrl}
                  alt={userName}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-[#373435] leading-tight flex items-center gap-1">
                  <span>{userName}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </div>
                <div className="text-[10px] text-slate-500 leading-none">{userSubtitle}</div>
              </div>
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-3xl bg-white/95 backdrop-blur-2xl border border-white/90 shadow-2xl p-2.5 space-y-1 z-50 animate-in fade-in-50 duration-150">
                <div className="px-3 py-2 border-b border-slate-100">
                  <p className="text-xs font-bold text-[#373435]">{userName}</p>
                  <p className="text-[11px] text-slate-500 capitalize">{currentRole} Account</p>
                </div>

                <div className="pt-1 space-y-0.5 text-xs font-semibold text-slate-700">
                  <Link
                    href="#"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100/80 transition-colors"
                  >
                    <User className="w-4 h-4 text-[#009966]" />
                    <span>Profile</span>
                  </Link>

                  <Link
                    href="#"
                    onClick={() => setProfileDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100/80 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-[#009966]" />
                    <span>Setting</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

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

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 p-4 rounded-3xl bg-white/95 backdrop-blur-2xl border border-white/90 shadow-xl space-y-3 animate-in fade-in-50 duration-150">
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            {roleNavigation.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-slate-700 hover:text-[#009966] hover:bg-slate-100/80 transition-colors"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
