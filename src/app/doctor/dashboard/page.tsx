"use client";

import React from "react";
import {
  Activity,
  Cpu,
  FileText,
  Laptop,
  CheckCircle2,
  Stethoscope,
  Brain,
  Layers,
  Sparkles,
  Clock,
} from "lucide-react";
import { BentoDashboardView, BentoDashboardProps } from "@/components/dashboard";

export default function DoctorDashboardPage() {
  const doctorData: BentoDashboardProps = {
    currentRole: "doctor",
    welcomeName: "Dr. Elena Vance",
    userRoleTitle: "Chief of Neuroradiology • Mass General",
    userBadge: "$1,200",
    userAvatar:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800",
    ratioBar: [
      { label: "Emergency", pct: "15%", bgClass: "bg-[#ED3237]" },
      { label: "In Review", pct: "15%", bgClass: "bg-[#252324]" },
      { label: "Pre-Read", pct: "60%", bgClass: "bg-[#009966]" },
      { label: "Verified", pct: "10%", bgClass: "bg-[#00A870]" },
    ],
    statCounters: [
      { count: "78", label: "Studies Read", icon: Activity },
      { count: "56", label: "Pre-Segmented", icon: Cpu },
      { count: "203", label: "Signed Reports", icon: FileText },
    ],
    accordionItems: [
      {
        id: "devices",
        title: "Primary Reading Station",
        activeCard: {
          title: "Barco Coronis Fusion 12MP",
          subtitle: "Calibrated Grayscale DICOM Display • Station #4",
          icon: Laptop,
        },
      },
      { id: "tumor", title: "Multidisciplinary Tumor Boards" },
      { id: "fellows", title: "Radiology Fellow Rotations" },
      { id: "guidelines", title: "Fleischner & BI-RADS Protocols" },
    ],
    progressCard: {
      title: "Diagnostic Throughput",
      bigMetric: "6.1 h",
      subMetric: "Work time this week",
      tooltip: "5h 23m",
      bars: [
        { day: "S", heightPct: 20 },
        { day: "M", heightPct: 75 },
        { day: "T", heightPct: 60 },
        { day: "W", heightPct: 50 },
        { day: "T", heightPct: 85 },
        { day: "F", heightPct: 95, active: true },
        { day: "S", heightPct: 30 },
      ],
    },
    timeTracker: {
      title: "Time tracker",
      initialSeconds: 155, // 02:35
      label: "Work Time",
    },
    calendar: {
      monthYear: "September 2026",
      prevMonth: "August",
      nextMonth: "October",
      days: [
        { dayName: "Mon", dateNum: 22 },
        { dayName: "Tue", dateNum: 23 },
        { dayName: "Wed", dateNum: 24, isToday: true },
        { dayName: "Thu", dateNum: 25 },
        { dayName: "Fri", dateNum: 26 },
        { dayName: "Sat", dateNum: 27 },
      ],
      events: [
        {
          id: "e1",
          title: "Weekly Clinical Sync",
          subtitle: "Discuss tumor kinetics & 3D contours",
          timeSlot: "8:00 am",
          colSpan: "col-span-2",
          attendees: [
            "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
            "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200",
            "https://images.unsplash.com/photo-1594824813589-38b7e28b17a1?auto=format&fit=crop&q=80&w=200",
          ],
          bgClass: "bg-slate-900 text-white border-slate-700",
          textClass: "text-white",
        },
        {
          id: "e2",
          title: "Onboarding Session",
          subtitle: "Introduction for new neuro fellows",
          timeSlot: "10:00 am",
          colSpan: "col-span-1",
          attendees: [
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
          ],
          bgClass: "bg-white text-slate-800 border-slate-200",
          textClass: "text-slate-800",
        },
      ],
    },
    taskSection: {
      headerTitle: "Onboarding",
      percentage: 18,
      segments: [
        { pct: 30, colorClass: "bg-[#009966]" },
        { pct: 25, colorClass: "bg-[#252324]" },
        { pct: 45, colorClass: "bg-slate-200" },
      ],
      darkCardTitle: "Onboarding Task",
      initialTasks: [
        {
          id: "t1",
          title: "Clinical Interview",
          time: "Sep 13, 08:30",
          icon: Stethoscope,
          completed: true,
        },
        {
          id: "t2",
          title: "Team Meeting",
          time: "Sep 13, 10:30",
          icon: Brain,
          completed: true,
        },
        {
          id: "t3",
          title: "Project Update (DICOM SR)",
          time: "Sep 13, 13:00",
          icon: Layers,
          completed: false,
        },
        {
          id: "t4",
          title: "Discuss Q3 Diagnostic Goals",
          time: "Sep 13, 14:45",
          icon: Sparkles,
          completed: false,
        },
        {
          id: "t5",
          title: "HR Policy Review",
          time: "Sep 13, 16:30",
          icon: Clock,
          completed: false,
        },
      ],
    },
  };

  return <BentoDashboardView {...doctorData} />;
}
