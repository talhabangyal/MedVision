"use client";

import React, { useState } from "react";
import { X, Plus, CheckCircle2, AlertTriangle, Activity } from "lucide-react";
import { CardStatus, ClinicalDashboardProps, WorkspaceItem } from "./types";

interface AddModalProps {
  isOpen: boolean;
  onClose: () => void;
  meta: ClinicalDashboardProps["addModalMeta"];
  onAdd: (item: WorkspaceItem) => void;
}

export function DashboardAddModal({ isOpen, onClose, meta, onAdd }: AddModalProps) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [col1, setCol1] = useState("");
  const [col2, setCol2] = useState("");
  const [leftMetric, setLeftMetric] = useState("");
  const [rightMetric, setRightMetric] = useState("");
  const [status, setStatus] = useState<CardStatus>("active");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newItem: WorkspaceItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || meta.subtitlePlaceholder,
      status,
      iconTone: "emerald",
      icon: Activity,
      leftMetric: leftMetric.trim() || meta.leftMetricPlaceholder,
      rightMetric: rightMetric.trim() || meta.rightMetricPlaceholder,
      progressPct: status === "completed" ? 100 : status === "paused" ? 45 : 72,
      progressTone: status === "paused" ? "amber" : "emerald",
      metaCol1Label: meta.col1Label,
      metaCol1Value: col1.trim() || meta.col1Placeholder,
      metaCol2Label: meta.col2Label,
      metaCol2Value: col2.trim() || meta.col2Placeholder,
      notes: "Created via clinical workspace quick-entry.",
    };

    onAdd(newItem);
    setTitle("");
    setSubtitle("");
    setCol1("");
    setCol2("");
    setLeftMetric("");
    setRightMetric("");
    setStatus("active");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#101815]/40 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="liquid-glass-shell relative z-10 w-full max-w-lg rounded-[32px] p-6 sm:p-8 space-y-5 animate-glass-fade-up">
        <div className="flex items-center justify-between border-b border-slate-200/70 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-2xl bg-[#009966]/12 border border-[#009966]/20 text-[#009966] flex items-center justify-center">
              <Plus className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#373435]">{meta.heading}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="liquid-btn-glass h-8 w-8 rounded-full flex items-center justify-center text-slate-500 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="font-bold text-[#373435] px-1">
                {meta.titleLabel} <span className="text-[#ED3237]">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={meta.titlePlaceholder}
                className="liquid-glass-input w-full rounded-full px-4 py-2.5 text-xs text-[#373435]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#373435] px-1">{meta.subtitleLabel}</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder={meta.subtitlePlaceholder}
                className="liquid-glass-input w-full rounded-full px-4 py-2.5 text-xs text-[#373435]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="font-bold text-[#373435] px-1">{meta.col1Label}</label>
              <input
                type="text"
                value={col1}
                onChange={(e) => setCol1(e.target.value)}
                placeholder={meta.col1Placeholder}
                className="liquid-glass-input w-full rounded-full px-4 py-2.5 text-xs text-[#373435]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#373435] px-1">{meta.col2Label}</label>
              <input
                type="text"
                value={col2}
                onChange={(e) => setCol2(e.target.value)}
                placeholder={meta.col2Placeholder}
                className="liquid-glass-input w-full rounded-full px-4 py-2.5 text-xs text-[#373435]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="font-bold text-[#373435] px-1">Primary Telemetry</label>
              <input
                type="text"
                value={leftMetric}
                onChange={(e) => setLeftMetric(e.target.value)}
                placeholder={meta.leftMetricPlaceholder}
                className="liquid-glass-input w-full rounded-full px-4 py-2.5 text-xs text-[#373435]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-[#373435] px-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as CardStatus)}
                className="liquid-glass-input w-full rounded-full px-4 py-2.5 text-xs text-[#373435] cursor-pointer"
              >
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="liquid-btn-glass px-5 py-2.5 rounded-full text-xs font-semibold text-slate-600 cursor-pointer"
            >
              <span className="relative z-10">Cancel</span>
            </button>
            <button
              type="submit"
              className="liquid-btn-emerald px-6 py-2.5 rounded-full text-xs font-bold cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Save Entry</span>
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface DetailModalProps {
  item: WorkspaceItem | null;
  onClose: () => void;
  onUpdateStatus: (id: string, nextStatus: CardStatus) => void;
}

export function DashboardDetailModal({
  item,
  onClose,
  onUpdateStatus,
}: DetailModalProps) {
  if (!item) return null;
  const Icon = item.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#101815]/40 backdrop-blur-md"
        onClick={onClose}
      />

      <div className="liquid-glass-shell relative z-10 w-full max-w-md rounded-[32px] p-6 sm:p-7 space-y-5 animate-glass-fade-up">
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#009966]/12 border border-[#009966]/20 text-[#009966] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#373435]">{item.title}</h3>
              <p className="text-xs text-slate-500">{item.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="liquid-btn-glass h-8 w-8 rounded-full flex items-center justify-center text-slate-500 cursor-pointer"
            aria-label="Close details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {item.hasWarningAlert && (
          <div className="p-3 rounded-2xl bg-rose-500/10 border border-[#ED3237]/30 text-xs text-[#ED3237] font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{item.warningTooltip || "Clinical verification recommended prior to release."}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-white/80 border border-white space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {item.metaCol1Label}
            </span>
            <p className="font-bold text-[#373435]">{item.metaCol1Value}</p>
          </div>
          <div className="p-3 rounded-2xl bg-white/80 border border-white space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {item.metaCol2Label}
            </span>
            <p className="font-bold text-[#373435]">{item.metaCol2Value}</p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white/80 border border-white space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#373435]">{item.leftMetric}</span>
            <span className="text-slate-500">{item.rightMetric}</span>
          </div>
          {item.notes && <p className="text-slate-600 leading-relaxed">{item.notes}</p>}
        </div>

        {/* Interactive Status Switcher */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
            Update Workflow Status
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(["active", "paused", "completed"] as const).map((st) => {
              const selected = item.status === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => onUpdateStatus(item.id, st)}
                  className={`py-2 rounded-full text-xs font-semibold capitalize transition-all cursor-pointer ${
                    selected
                      ? "liquid-btn-emerald"
                      : "liquid-btn-glass text-slate-600 hover:text-[#373435]"
                  }`}
                >
                  <span className="relative z-10">{st}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
