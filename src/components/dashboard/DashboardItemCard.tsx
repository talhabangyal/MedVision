"use client";

import React from "react";
import { ArrowUpRight, AlertTriangle } from "lucide-react";
import { WorkspaceItem } from "./types";

interface DashboardItemCardProps {
  item: WorkspaceItem;
  index: number;
  onInspect: (item: WorkspaceItem) => void;
}

const iconToneStyles: Record<WorkspaceItem["iconTone"], string> = {
  emerald: "bg-[#009966]/12 text-[#009966] border-[#009966]/20",
  amber: "bg-amber-500/12 text-amber-600 border-amber-500/20",
  crimson: "bg-[#ED3237]/12 text-[#ED3237] border-[#ED3237]/20",
  indigo: "bg-indigo-500/12 text-indigo-600 border-indigo-500/20",
  teal: "bg-[#00A870]/12 text-[#007A52] border-[#00A870]/20",
  slate: "bg-slate-500/12 text-[#373435] border-slate-400/25",
};

const progressFillStyles: Record<WorkspaceItem["progressTone"], string> = {
  emerald: "bg-gradient-to-r from-[#00A870] to-[#009966]",
  amber: "bg-gradient-to-r from-amber-300 to-amber-400",
  crimson: "bg-gradient-to-r from-[#ED3237]/85 to-[#ED3237]",
};

export function DashboardItemCard({ item, index, onInspect }: DashboardItemCardProps) {
  const Icon = item.icon;

  const statusMeta =
    item.status === "active"
      ? { label: "Active", dotClass: "bg-[#009966]" }
      : item.status === "paused"
      ? { label: "Paused", dotClass: "bg-amber-400" }
      : { label: "Completed", dotClass: "bg-slate-400" };

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min(index * 50, 250)}
      onClick={() => onInspect(item)}
      className="group rounded-[24px] bg-[#F5F7F6]/90 hover:bg-white/95 border border-white/95 shadow-[0_6px_20px_-8px_rgba(0,40,25,0.06),_inset_0_1px_1.5px_rgba(255,255,255,1)] hover:shadow-[0_14px_32px_-10px_rgba(0,60,38,0.10),_inset_0_1.5px_2px_rgba(255,255,255,1)] p-5 flex flex-col justify-between space-y-5 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
    >
      {/* Top Row: Thumbnail Emblem + Title/Subtitle + Status Pill & Optional Alert */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200/60 shadow-2xs flex items-center justify-center shrink-0">
            <span
              className={`w-8 h-8 rounded-xl border flex items-center justify-center ${
                iconToneStyles[item.iconTone]
              }`}
            >
              <Icon className="w-4 h-4" />
            </span>
          </div>

          <div className="min-w-0">
            <h3 className="text-[15px] font-bold text-[#373435] leading-snug truncate group-hover:text-[#009966] transition-colors">
              {item.title}
            </h3>
            <p className="text-xs text-slate-400 font-medium truncate mt-0.5">
              {item.subtitle}
            </p>
          </div>
        </div>

        {/* Status Pill + Optional Circular Crimson Alert Icon (matching reference image) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200/60 shadow-2xs text-[11px] font-semibold text-[#373435]">
            <span className={`w-1.5 h-1.5 rounded-full ${statusMeta.dotClass}`} />
            <span>{statusMeta.label}</span>
          </span>

          {item.hasWarningAlert && (
            <span
              title={item.warningTooltip || "Clinical attention required"}
              className="w-7 h-7 rounded-full bg-[#ED3237]/85 text-white flex items-center justify-center shadow-2xs"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
      </div>

      {/* Middle Row: Metric Pair + Diagonal-Hatched Progress Track */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-[#373435]">{item.leftMetric}</span>
          <span className="font-medium text-slate-400">{item.rightMetric}</span>
        </div>

        <div
          className="relative h-3 w-full rounded-full overflow-hidden bg-slate-200/45"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(148, 163, 184, 0.24) 0px, rgba(148, 163, 184, 0.24) 2px, transparent 2px, transparent 6px)",
          }}
        >
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              progressFillStyles[item.progressTone]
            }`}
            style={{ width: `${Math.max(8, Math.min(100, item.progressPct))}%` }}
          />
        </div>
      </div>

      {/* Bottom Row: 2-Column Metadata + Circular Arrow Button */}
      <div className="pt-1 flex items-end justify-between gap-3">
        <div className="grid grid-cols-2 gap-4 flex-1 min-w-0">
          <div className="space-y-0.5 min-w-0">
            <span className="block text-[11px] text-slate-400 font-medium truncate">
              {item.metaCol1Label}
            </span>
            <span className="block text-xs font-bold text-[#373435] truncate">
              {item.metaCol1Value}
            </span>
          </div>

          <div className="space-y-0.5 min-w-0">
            <span className="block text-[11px] text-slate-400 font-medium truncate">
              {item.metaCol2Label}
            </span>
            <span className="block text-xs font-bold text-[#373435] truncate">
              {item.metaCol2Value}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onInspect(item);
          }}
          className="w-9 h-9 rounded-full bg-white border border-slate-200/70 shadow-2xs flex items-center justify-center text-slate-600 group-hover:bg-[#009966] group-hover:text-white group-hover:border-[#009966] transition-all shrink-0 cursor-pointer"
          aria-label={`Open ${item.title}`}
        >
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
