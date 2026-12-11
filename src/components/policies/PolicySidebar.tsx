"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, ChevronRight } from "lucide-react";
import { policyCategories } from "./policyNavData";

interface PolicySidebarProps {
  onItemClick?: () => void;
  className?: string;
}

export function PolicySidebar({ onItemClick, className = "" }: PolicySidebarProps) {
  const pathname = usePathname();

  return (
    <nav className={`w-full space-y-6 ${className}`} aria-label="Legal Policies Navigation">
      {policyCategories.map((category) => (
        <div key={category.title} className="space-y-1.5">
          <h3 className="px-3 text-xs font-bold uppercase tracking-wider text-[#373435]/75">
            {category.title}
          </h3>

          <div className="space-y-1">
            {category.items.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onItemClick}
                  className={`group relative flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-[#009966]/12 text-[#007A52] font-semibold border border-[#009966]/25 shadow-[0_4px_14px_rgba(0,153,102,0.12),_inset_0_1px_1px_rgba(255,255,255,0.95)]"
                      : "text-slate-600 hover:text-[#373435] hover:bg-white/70 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        isActive
                          ? "text-[#009966]"
                          : "text-slate-400 group-hover:text-slate-600"
                      }`}
                      strokeWidth={isActive ? 2 : 1.75}
                    />
                    <span className="truncate">{item.title}</span>
                  </div>

                  {isActive && (
                    <ChevronRight className="w-3.5 h-3.5 text-[#009966] shrink-0" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
