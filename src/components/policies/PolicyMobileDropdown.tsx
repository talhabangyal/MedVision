"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, FileText, Check } from "lucide-react";
import { policyCategories, getPolicyByPath } from "./policyNavData";

export function PolicyMobileDropdown() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentPolicy = getPolicyByPath(pathname) || {
    id: "unknown",
    title: "Select Policy",
    category: "Legal & Clinical Policies",
    href: "/policies",
    description: "",
    lastUpdated: "",
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="md:hidden relative w-full mb-6 z-30">
      {/* Dropdown Meta Indicator */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-1.5 px-1">
        <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
          Policy Navigation
        </span>
        <span className="text-[#009966] font-medium text-[11px]">
          {isOpen ? "Tap to close" : "Select from menu"}
        </span>
      </div>

      {/* Main Liquid Glass Dropdown Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="liquid-btn-glass w-full text-[#373435] text-sm font-semibold rounded-2xl py-3 px-4 flex items-center justify-between cursor-pointer"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#009966]/12 text-[#009966] flex items-center justify-center shrink-0 border border-[#009966]/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]">
            <FileText className="w-4 h-4" />
          </div>
          <div className="text-left truncate">
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
              {currentPolicy.category}
            </p>
            <p className="text-sm font-bold text-[#373435] truncate">
              {currentPolicy.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-slate-400 pl-2 shrink-0">
          <ChevronDown
            className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#009966]" : ""
            }`}
          />
        </div>
      </button>

      {/* Dropdown Menu Panel */}
      {isOpen && (
        <div className="liquid-glass-shell absolute inset-x-0 top-full mt-2 rounded-2xl p-3 space-y-4 max-h-[70vh] overflow-y-auto animate-glass-fade-up">
          {policyCategories.map((category) => (
            <div key={category.title} className="space-y-1">
              <h4 className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#373435]/70">
                {category.title}
              </h4>

              <div className="space-y-0.5">
                {category.items.map((item) => {
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-all duration-150 ${
                        isActive
                          ? "bg-[#009966]/12 text-[#007A52] font-bold border border-[#009966]/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]"
                          : "text-slate-700 hover:text-slate-900 hover:bg-white/70 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <FileText
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-[#009966]" : "text-slate-400"
                          }`}
                          strokeWidth={isActive ? 2 : 1.75}
                        />
                        <span className="truncate">{item.title}</span>
                      </div>

                      {isActive && (
                        <Check className="w-4 h-4 text-[#009966] shrink-0" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
