"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Play,
  Pause,
  Clock,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Circle,
  MoreVertical,
  Laptop,
  Check,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { DashboardHeader } from "./DashboardHeader";

export interface BentoDashboardProps {
  currentRole: "patient" | "doctor" | "admin";
  welcomeName: string;
  userRoleTitle: string;
  userAvatar: string;
  userBadge: string;
  ratioBar: {
    label: string;
    pct: string;
    bgClass: string;
    textClass?: string;
  }[];
  statCounters: {
    count: string | number;
    label: string;
    icon: React.ElementType;
  }[];
  accordionItems: {
    id: string;
    title: string;
    activeCard?: {
      title: string;
      subtitle: string;
      image?: string;
      icon?: React.ElementType;
    };
  }[];
  progressCard: {
    title: string;
    bigMetric: string;
    subMetric: string;
    tooltip: string;
    bars: { day: string; heightPct: number; active?: boolean }[];
  };
  timeTracker: {
    title: string;
    initialSeconds: number; // e.g. 155 for 02:35
    label: string;
  };
  calendar: {
    monthYear: string;
    prevMonth: string;
    nextMonth: string;
    days: { dayName: string; dateNum: number; isToday?: boolean }[];
    events: {
      id: string;
      title: string;
      subtitle: string;
      timeSlot: string; // "8:00 am", "9:00 am", "10:00 am", "11:00 am"
      colSpan: string;
      attendees: string[];
      bgClass: string;
      textClass: string;
    }[];
  };
  taskSection: {
    headerTitle: string;
    percentage: number;
    segments: { pct: number; colorClass: string }[];
    darkCardTitle: string;
    initialTasks: {
      id: string;
      title: string;
      time: string;
      icon: React.ElementType;
      completed: boolean;
    }[];
  };
}

export function BentoDashboardView(props: BentoDashboardProps) {
  // Accordion state
  const [openAccordionId, setOpenAccordionId] = useState<string>("devices");

  // Time Tracker state
  const [seconds, setSeconds] = useState(props.timeTracker.initialSeconds);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Task list state
  const [tasks, setTasks] = useState(props.taskSection.initialTasks);
  const completedCount = tasks.filter((t) => t.completed).length;

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <div className="relative min-h-screen w-full bg-[#F3F5F2] font-sans text-[#373435] selection:bg-[#009966]/20 selection:text-[#009966] pb-16">
      {/* Light Ambient Glass Canvas Backing */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-radial from-[#FFFFFF] via-[#F4F7F4] to-[#DFEBE4]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#009966]/8 blur-[140px] mix-blend-multiply" />
        <div className="absolute bottom-0 left-0 w-[550px] h-[550px] rounded-full bg-[#ED3237]/5 blur-[140px] mix-blend-multiply" />
      </div>

      {/* Top Floating Pill Header */}
      <DashboardHeader
        currentRole={props.currentRole}
        userName={props.welcomeName}
        userSubtitle={props.userRoleTitle}
        avatarUrl={props.userAvatar}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* ================= WELCOME & METRIC RATIO ROW ================= */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-2">
          {/* Left Title & Segmented Ratio Bar */}
          <div className="space-y-3.5 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#252324] tracking-tight">
              Welcome in, {props.welcomeName}
            </h1>

            {/* Segmented Ratio Pill Bar (matching reference layout) */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-3 text-xs font-semibold text-slate-500">
                {props.ratioBar.map((seg, idx) => (
                  <span key={`${seg.label}-${idx}`} className="min-w-[60px]">
                    {seg.label}
                  </span>
                ))}
              </div>

              {/* Segmented capsules container */}
              <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/70 border border-white/90 shadow-2xs backdrop-blur-md max-w-md">
                {props.ratioBar.map((seg, idx) => (
                  <div
                    key={`${seg.label}-${idx}`}
                    className={`h-9 px-3 rounded-full flex items-center justify-center text-xs font-bold transition-all ${seg.bgClass} ${
                      seg.textClass || "text-white"
                    }`}
                    style={{ flex: parseInt(seg.pct) || 1 }}
                  >
                    <span>{seg.pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Stat Numbers */}
          <div className="flex items-center gap-6 sm:gap-10 border-t lg:border-t-0 lg:border-l border-slate-200/80 pt-4 lg:pt-0 lg:pl-10">
            {props.statCounters.map((stat, idx) => {
              const IconComp = stat.icon;
              return (
                <div key={`${stat.label}-${idx}`} className="space-y-1 text-left">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#252324] tracking-tight">
                    {stat.count}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <IconComp className="w-3.5 h-3.5 text-[#009966]" />
                    <span>{stat.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= MAIN BENTO GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
          {/* ---------------- COLUMN 1: Profile & Expandable List (3 cols) ---------------- */}
          <div className="lg:col-span-3 space-y-6">
            {/* Profile Hero Card */}
            <div className="relative rounded-[32px] sm:rounded-[36px] overflow-hidden aspect-[4/5] bg-slate-900 border border-white shadow-xl group">
              <Image
                src={props.userAvatar}
                alt={props.welcomeName}
                fill
                priority
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Bottom Card Content */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between">
                <div className="text-white space-y-0.5">
                  <h3 className="text-lg font-bold leading-tight">{props.welcomeName}</h3>
                  <p className="text-xs text-slate-300 font-medium">{props.userRoleTitle}</p>
                </div>

                <div className="px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold shadow-xs">
                  {props.userBadge}
                </div>
              </div>
            </div>

            {/* Accordion Menu Card */}
            <div className="p-4 sm:p-5 rounded-[32px] bg-white/80 border border-white/90 shadow-sm backdrop-blur-md space-y-2">
              {props.accordionItems.map((item) => {
                const isOpen = openAccordionId === item.id;
                return (
                  <div key={item.id} className="border-b border-slate-100 last:border-0 pb-2 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenAccordionId(isOpen ? "" : item.id)}
                      className="w-full flex items-center justify-between py-2.5 text-xs font-bold text-slate-700 hover:text-[#009966] transition-colors cursor-pointer"
                    >
                      <span>{item.title}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </button>

                    {isOpen && item.activeCard && (
                      <div className="mt-1 p-3 rounded-2xl bg-white border border-slate-200/70 shadow-2xs flex items-center justify-between gap-3 animate-in fade-in-50 duration-150">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                            {item.activeCard.icon ? (
                              <item.activeCard.icon className="w-5 h-5 text-[#009966]" />
                            ) : (
                              <Laptop className="w-5 h-5 text-slate-700" />
                            )}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#373435]">{item.activeCard.title}</p>
                            <p className="text-[11px] text-slate-500">{item.activeCard.subtitle}</p>
                          </div>
                        </div>
                        <button type="button" className="text-slate-400 hover:text-slate-700 p-1">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ---------------- COLUMN 2 & 3: Middle Center Area (6 cols) ---------------- */}
          <div className="lg:col-span-6 space-y-6">
            {/* Top Row: Progress Bar Chart & Time Tracker Cards (Side-by-side) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Card A: Progress Bar Chart */}
              <div className="p-6 sm:p-7 rounded-[32px] sm:rounded-[36px] bg-white/80 border border-white/90 shadow-sm backdrop-blur-md flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-700">{props.progressCard.title}</h3>
                  <button type="button" className="text-slate-400 hover:text-slate-700">
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#252324] tracking-tight">
                    {props.progressCard.bigMetric}
                  </div>
                  <p className="text-xs text-slate-500 font-medium">{props.progressCard.subMetric}</p>
                </div>

                {/* Vertical Weekly Bar Chart with Active Tooltip */}
                <div className="relative pt-6">
                  {/* Tooltip bubble above active day */}
                  <div className="absolute top-0 right-10 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#009966] text-white text-[10px] font-bold shadow-xs whitespace-nowrap">
                    {props.progressCard.tooltip}
                  </div>

                  {/* Bars container */}
                  <div className="flex items-end justify-between gap-2 h-28 pt-2">
                    {props.progressCard.bars.map((bar, idx) => (
                      <div key={`${bar.day}-${idx}`} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <div
                          className={`w-2.5 rounded-full transition-all duration-300 ${
                            bar.active
                              ? "bg-[#009966] shadow-[0_0_12px_rgba(0,153,102,0.4)]"
                              : "bg-[#252324] hover:bg-slate-700"
                          }`}
                          style={{ height: `${bar.heightPct}%` }}
                        />
                        <span className="text-[11px] font-bold text-slate-500">{bar.day}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card B: Circular Time Tracker */}
              <div className="p-6 sm:p-7 rounded-[32px] sm:rounded-[36px] bg-white/80 border border-white/90 shadow-sm backdrop-blur-md flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-700">{props.timeTracker.title}</h3>
                  <button type="button" className="text-slate-400 hover:text-slate-700">
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Circular Gauge Dial */}
                <div className="relative flex items-center justify-center my-2">
                  <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
                    {/* Background track (dashed circular ticks) */}
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      stroke="#E2E8F0"
                      strokeWidth="6"
                      strokeDasharray="3 4"
                      fill="none"
                    />
                    {/* Emerald active progress arc */}
                    <circle
                      cx="60"
                      cy="60"
                      r="48"
                      stroke="#009966"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray="301.59"
                      strokeDashoffset={301.59 - (301.59 * (seconds % 3600)) / 3600}
                      fill="none"
                    />
                  </svg>

                  {/* Centered Dial Display */}
                  <div className="absolute text-center space-y-0.5">
                    <div className="text-2xl font-extrabold text-[#252324] font-mono tracking-tight">
                      {formatTimer(seconds)}
                    </div>
                    <p className="text-[10px] text-slate-500 font-semibold">{props.timeTracker.label}</p>
                  </div>
                </div>

                {/* Play / Pause / Reset Controls */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsRunning(!isRunning)}
                      className={`h-9 w-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                        isRunning
                          ? "bg-[#ED3237] text-white shadow-xs"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                      }`}
                      aria-label={isRunning ? "Pause Tracker" : "Start Tracker"}
                    >
                      {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSeconds(0)}
                      className="h-9 w-9 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all cursor-pointer"
                      aria-label="Reset Timer"
                    >
                      <Clock className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-[11px] font-bold text-[#009966]">
                    {isRunning ? "Live Recording" : "Paused"}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row: Calendar Schedule Timeline */}
            <div className="p-6 sm:p-7 rounded-[32px] sm:rounded-[36px] bg-white/80 border border-white/90 shadow-sm backdrop-blur-md space-y-5">
              {/* Calendar Month Header */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">{props.calendar.prevMonth}</span>
                <div className="flex items-center gap-2 font-bold text-sm text-[#252324]">
                  <CalendarIcon className="w-4 h-4 text-[#009966]" />
                  <span>{props.calendar.monthYear}</span>
                </div>
                <span className="text-xs font-bold text-slate-400">{props.calendar.nextMonth}</span>
              </div>

              {/* Day Columns Header */}
              <div className="grid grid-cols-6 gap-2 text-center border-b border-slate-100 pb-3">
                {props.calendar.days.map((d) => (
                  <div key={d.dateNum} className="space-y-0.5">
                    <span className="text-[10px] font-bold text-slate-400 block">{d.dayName}</span>
                    <span
                      className={`text-xs font-extrabold inline-block w-7 h-7 leading-7 rounded-full ${
                        d.isToday
                          ? "bg-[#252324] text-white shadow-xs"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {d.dateNum}
                    </span>
                  </div>
                ))}
              </div>

              {/* Timeline Hours & Event Chips */}
              <div className="space-y-3.5 text-xs text-slate-400">
                {["8:00 am", "9:00 am", "10:00 am", "11:00 am"].map((slot) => {
                  const matchedEvent = props.calendar.events.find((e) => e.timeSlot === slot);
                  return (
                    <div key={slot} className="flex items-center gap-4 relative min-h-[44px]">
                      <span className="w-16 text-[11px] font-medium shrink-0">{slot}</span>
                      <div className="flex-1 h-px bg-slate-100 relative">
                        {matchedEvent && (
                          <div
                            className={`absolute -top-5 left-4 right-2 sm:right-12 p-3 rounded-2xl border shadow-sm flex items-center justify-between gap-3 ${matchedEvent.bgClass}`}
                          >
                            <div className="space-y-0.5">
                              <p className={`text-xs font-bold leading-tight ${matchedEvent.textClass}`}>
                                {matchedEvent.title}
                              </p>
                              <p className="text-[10px] text-slate-500">{matchedEvent.subtitle}</p>
                            </div>

                            {/* Overlapping Attendee Avatars */}
                            <div className="flex -space-x-2 shrink-0">
                              {matchedEvent.attendees.map((avatar, idx) => (
                                <div
                                  key={idx}
                                  className="relative w-6 h-6 rounded-full overflow-hidden border-2 border-white"
                                >
                                  <Image src={avatar} alt="Attendee" fill className="object-cover" />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ---------------- COLUMN 4: Right Tasks & Progress (3 cols) ---------------- */}
          <div className="lg:col-span-3 space-y-6">
            {/* Top Task Progress Card */}
            <div className="p-6 rounded-[32px] bg-white/80 border border-white/90 shadow-sm backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">{props.taskSection.headerTitle}</span>
                <span className="text-xl font-extrabold text-[#252324]">
                  {props.taskSection.percentage}%
                </span>
              </div>

              {/* Segmented bar */}
              <div className="flex items-center gap-1.5 h-3 rounded-full bg-slate-100 overflow-hidden p-0.5">
                {props.taskSection.segments.map((seg, idx) => (
                  <div
                    key={idx}
                    className={`h-full rounded-full ${seg.colorClass}`}
                    style={{ width: `${seg.pct}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Floating High-Contrast Dark Card (matching reference layout) */}
            <div className="rounded-[32px] bg-[#252324] text-white p-6 sm:p-7 shadow-2xl space-y-6 border border-white/10 relative overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-sm font-bold text-white">{props.taskSection.darkCardTitle}</h3>
                <span className="text-xl font-extrabold text-[#00A870]">
                  {completedCount}/{tasks.length}
                </span>
              </div>

              {/* Checklist Items */}
              <div className="space-y-3.5">
                {tasks.map((task) => {
                  const IconComponent = task.icon;
                  return (
                    <div
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className={`flex items-center justify-between p-3 rounded-2xl transition-all cursor-pointer ${
                        task.completed
                          ? "bg-white/5 hover:bg-white/10"
                          : "bg-white/10 hover:bg-white/15"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            task.completed ? "bg-[#009966]/20 text-[#00A870]" : "bg-white/10 text-white"
                          }`}
                        >
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div>
                          <p
                            className={`text-xs font-bold leading-tight ${
                              task.completed ? "line-through text-slate-400" : "text-white"
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="text-[10px] text-slate-400">{task.time}</p>
                        </div>
                      </div>

                      {/* Checkbox button */}
                      <button
                        type="button"
                        className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                          task.completed
                            ? "bg-[#009966] border-[#009966] text-white"
                            : "border-slate-500 hover:border-white"
                        }`}
                      >
                        {task.completed && <Check className="w-3 h-3 stroke-[3]" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
