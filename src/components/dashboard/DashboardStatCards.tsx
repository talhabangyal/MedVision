"use client";

import React, { useState } from "react";
import { MoreHorizontal, ArrowUp } from "lucide-react";
import { DashboardStatItem } from "./types";

interface DashboardStatCardsProps {
  stats: DashboardStatItem[];
}

export function DashboardStatCards({ stats }: DashboardStatCardsProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  return (
    <section
      aria-label="Key Clinical Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        const menuOpen = openMenuId === stat.id;

        return (
          <div
            key={stat.id}
            data-aos="fade-up"
            data-aos-delay={idx * 60}
            className="relative rounded-[24px] bg-white/84 backdrop-blur-xl border border-white/95 shadow-[0_10px_28px_-10px_rgba(0,40,25,0.06),_inset_0_1.5px_2px_rgba(255,255,255,1)] p-5 flex flex-col justify-between min-h-[132px] transition-transform duration-200 hover:-translate-y-0.5"
          >
            {/* Top Row: Icon + Title & More Menu */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 min-w-0">
                <span className="w-5 h-5 rounded-full bg-slate-100/90 flex items-center justify-center text-slate-500 shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="truncate">{stat.label}</span>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenuId(menuOpen ? null : stat.id)}
                  className="h-7 w-7 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100/80 transition-colors cursor-pointer"
                  aria-label={`Options for ${stat.label}`}
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>

                {menuOpen && (
                  <div className="liquid-glass-shell absolute right-0 mt-1 w-36 rounded-xl p-1.5 text-[11px] font-semibold text-slate-600 z-30 animate-glass-fade-up">
                    <button
                      type="button"
                      onClick={() => setOpenMenuId(null)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-white/80 hover:text-[#009966] cursor-pointer"
                    >
                      Refresh telemetry
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenMenuId(null)}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-white/80 hover:text-[#373435] cursor-pointer"
                    >
                      Export CSV log
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Row: Prominent Value + Right Trend / Status Indicator */}
            <div className="flex items-baseline justify-between gap-3 pt-4">
              <div className="flex items-baseline tracking-tight text-[#252324]">
                <span className="text-3xl sm:text-[34px] font-bold leading-none">
                  {stat.value}
                </span>
                {stat.unit && (
                  <span className="text-xl sm:text-2xl font-normal text-slate-400 ml-0.5">
                    {stat.unit}
                  </span>
                )}
              </div>

              <div className="text-[11px] sm:text-xs font-medium text-slate-500 flex items-center gap-1 shrink-0">
                {stat.metaTone === "positive" && (
                  <span className="inline-flex items-center gap-0.5 font-bold text-[#009966]">
                    <ArrowUp className="w-3 h-3 stroke-[2.5]" />
                    <span>{stat.metaHighlight}</span>
                  </span>
                )}

                {stat.metaTone === "neutral" && stat.metaHighlight && (
                  <span className="font-bold text-[#373435]">{stat.metaHighlight}</span>
                )}

                {(stat.metaTone === "warning" || stat.metaTone === "critical") && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      stat.metaTone === "critical" ? "bg-[#ED3237]" : "bg-amber-400"
                    }`}
                  />
                )}

                <span>{stat.metaText}</span>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
