"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Settings,
  Link2,
  LifeBuoy,
  LogOut,
  X,
} from "lucide-react";
import { SidebarNavItem } from "./types";

interface DashboardSidebarProps {
  items: SidebarNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function DashboardSidebar({
  items,
  activeId,
  onSelect,
  mobileOpen,
  onCloseMobile,
}: DashboardSidebarProps) {
  const bottomLinks = [
    { id: "settings", label: "Settings", icon: Settings, href: "#" },
    { id: "policies", label: "Policies & HIPAA", icon: Link2, href: "/policies" },
    { id: "support", label: "Support", icon: LifeBuoy, href: "/pages/contact" },
    { id: "logout", label: "Log out", icon: LogOut, href: "/auth/login" },
  ];

  const renderSidebarContent = () => (
    <div className="flex flex-col justify-between h-full py-6 px-4 select-none">
      {/* Top Group: Brand Logo + Main Navigation */}
      <div className="space-y-7">
        {/* Strict AGENTS.md Rule: Transparent Floating Logo (NEVER wrapped in a container box) */}
        <div className="px-3 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center transition-opacity hover:opacity-90"
          >
            <Image
              src="/logo/logo.svg"
              alt="MedVision AI Logo"
              width={148}
              height={36}
              priority
              className="h-7 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden h-8 w-8 rounded-full flex items-center justify-center text-slate-500 hover:text-[#373435] hover:bg-slate-100/80 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Navigation Items */}
        <nav className="space-y-1" aria-label="Dashboard Primary Navigation">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-full text-[13px] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-white text-[#373435] font-semibold shadow-[0_6px_18px_-6px_rgba(0,40,25,0.10),_inset_0_1.5px_1.5px_rgba(255,255,255,1)] border border-white"
                    : "text-slate-500 hover:text-[#373435] hover:bg-white/55 font-medium border border-transparent"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#252324] text-white"
                        : "text-slate-400"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>

                {item.badge !== undefined && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[#009966]/12 text-[#007A52]"
                        : "bg-slate-200/70 text-slate-600"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Utility Links */}
      <div className="pt-6 border-t border-slate-200/60 space-y-1">
        {bottomLinks.map((item) => {
          const Icon = item.icon;
          if (item.href === "#") {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] transition-all cursor-pointer ${
                  activeId === item.id
                    ? "bg-white text-[#373435] font-semibold shadow-xs border border-white"
                    : "text-slate-500 hover:text-[#373435] hover:bg-white/55 font-medium"
                }`}
              >
                <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.id}
              href={item.href}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] font-medium text-slate-500 hover:text-[#373435] hover:bg-white/55 transition-all"
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  item.id === "logout" ? "text-[#ED3237]/80" : "text-slate-400"
                }`}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Floating Glass Sidebar */}
      <aside className="hidden lg:block w-[244px] shrink-0">
        <div className="sticky top-5 h-[calc(100vh-2.5rem)] min-h-[680px] rounded-[28px] bg-white/78 backdrop-blur-xl border border-white/95 shadow-[0_12px_36px_-12px_rgba(0,40,25,0.06),_inset_0_1.5px_2px_rgba(255,255,255,1)]">
          {renderSidebarContent()}
        </div>
      </aside>

      {/* Mobile / Tablet Slide-Over Sidebar Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-[#101815]/35 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-[268px] max-w-[82vw] h-full bg-white/92 backdrop-blur-2xl border-r border-white shadow-2xl animate-glass-fade-up">
            {renderSidebarContent()}
          </div>
        </div>
      )}
    </>
  );
}
