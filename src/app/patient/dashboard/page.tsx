"use client";

import React from "react";
import {
  FileText,
  Stethoscope,
  ShieldCheck,
  Activity,
  Laptop,
  UploadCloud,
  FileCheck,
  Calendar,
  MessageSquare,
} from "lucide-react";
import { BentoDashboardView, BentoDashboardProps } from "@/components/dashboard";

export default function PatientDashboardPage() {
  const patientData: BentoDashboardProps = {
    currentRole: "patient",
    welcomeName: "Sarah Jenkins",
    userRoleTitle: "Patient • ID #MED-8921",
    userBadge: "Verified Patient",
    userAvatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    ratioBar: [
      { label: "Scans", pct: "15%", bgClass: "bg-[#252324]" },
      { label: "Explained", pct: "25%", bgClass: "bg-[#009966]" },
      { label: "Doctor Review", pct: "50%", bgClass: "bg-[#00A870]" },
      { label: "Follow-up", pct: "10%", bgClass: "bg-slate-400" },
    ],
    statCounters: [
      { count: "03", label: "Scans on File", icon: FileText },
      { count: "02", label: "Specialists", icon: Stethoscope },
      { count: "100%", label: "HIPAA Safe", icon: ShieldCheck },
    ],
    accordionItems: [
      {
        id: "devices",
        title: "Latest Diagnostic Study",
        activeCard: {
          title: "Brain MRI Scan (Contrast)",
          subtitle: "Reviewed by Dr. Elena Vance • 14mm Benign Finding",
          icon: Laptop,
        },
      },
      { id: "hospitals", title: "Connected Health Systems" },
      { id: "prescriptions", title: "Imaging Prep Instructions" },
      { id: "insurance", title: "Insurance & HIPAA Coverage" },
    ],
    progressCard: {
      title: "Health Adherence",
      bigMetric: "7.4 h",
      subMetric: "Fasting & imaging recovery index",
      tooltip: "Completed 6h",
      bars: [
        { day: "S", heightPct: 35 },
        { day: "M", heightPct: 60 },
        { day: "T", heightPct: 45 },
        { day: "W", heightPct: 80 },
        { day: "T", heightPct: 55 },
        { day: "F", heightPct: 95, active: true },
        { day: "S", heightPct: 40 },
      ],
    },
    timeTracker: {
      title: "Pre-Scan Countdown",
      initialSeconds: 155, // 02:35
      label: "Fasting Timer",
    },
    calendar: {
      monthYear: "November 2026",
      prevMonth: "October",
      nextMonth: "December",
      days: [
        { dayName: "Mon", dateNum: 10 },
        { dayName: "Tue", dateNum: 11 },
        { dayName: "Wed", dateNum: 12, isToday: true },
        { dayName: "Thu", dateNum: 13 },
        { dayName: "Fri", dateNum: 14 },
        { dayName: "Sat", dateNum: 15 },
      ],
      events: [
        {
          id: "e1",
          title: "Brain MRI Report Consultation",
          subtitle: "Dr. Elena Vance • Reviewing Plain-Language Findings",
          timeSlot: "8:00 am",
          colSpan: "col-span-2",
          attendees: [
            "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
          ],
          bgClass: "bg-slate-900 text-white border-slate-700",
          textClass: "text-white",
        },
        {
          id: "e2",
          title: "Follow-up Scan Preparation",
          subtitle: "Massachusetts General • St. Jude Relay",
          timeSlot: "10:00 am",
          colSpan: "col-span-1",
          attendees: [
            "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200",
          ],
          bgClass: "bg-white text-slate-800 border-slate-200",
          textClass: "text-slate-800",
        },
      ],
    },
    taskSection: {
      headerTitle: "Patient Care Checklist",
      percentage: 40,
      segments: [
        { pct: 40, colorClass: "bg-[#009966]" },
        { pct: 30, colorClass: "bg-[#252324]" },
        { pct: 30, colorClass: "bg-slate-200" },
      ],
      darkCardTitle: "Patient Tasks",
      initialTasks: [
        {
          id: "t1",
          title: "Upload Past CD DICOM Archive",
          time: "Nov 10, 08:30 AM",
          icon: UploadCloud,
          completed: true,
        },
        {
          id: "t2",
          title: "Complete Pre-Contrast IV Questionnaire",
          time: "Nov 11, 10:30 AM",
          icon: FileCheck,
          completed: true,
        },
        {
          id: "t3",
          title: "Read Plain-Language Brain MRI Report",
          time: "Nov 12, 01:00 PM",
          icon: FileText,
          completed: false,
        },
        {
          id: "t4",
          title: "Prepare 3 Questions for Dr. Elena Vance",
          time: "Nov 12, 02:45 PM",
          icon: MessageSquare,
          completed: false,
        },
        {
          id: "t5",
          title: "Confirm 6-Month Routine Follow-Up",
          time: "Nov 13, 04:30 PM",
          icon: Calendar,
          completed: false,
        },
      ],
    },
  };

  return <BentoDashboardView {...patientData} />;
}
