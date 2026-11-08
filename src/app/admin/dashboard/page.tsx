"use client";

import React from "react";
import {
  Building2,
  Stethoscope,
  Database,
  Server,
  Key,
  ShieldCheck,
  Zap,
  Lock,
  FileCheck,
} from "lucide-react";
import { BentoDashboardView, BentoDashboardProps } from "@/components/dashboard";

export default function AdminDashboardPage() {
  const adminData: BentoDashboardProps = {
    currentRole: "admin",
    welcomeName: "Marcus Thorne",
    userRoleTitle: "System Admin & HIPAA Compliance Officer",
    userBadge: "Enterprise Admin",
    userAvatar:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=800",
    ratioBar: [
      { label: "PACS Ingest", pct: "20%", bgClass: "bg-[#252324]" },
      { label: "AI Inference", pct: "55%", bgClass: "bg-[#009966]" },
      { label: "Vault Encrypt", pct: "15%", bgClass: "bg-[#00A870]" },
      { label: "Idle Capacity", pct: "10%", bgClass: "bg-slate-400" },
    ],
    statCounters: [
      { count: "42", label: "Hospital Nodes", icon: Building2 },
      { count: "128", label: "Clinicians", icon: Stethoscope },
      { count: "1.8K", label: "Daily Studies", icon: Database },
    ],
    accordionItems: [
      {
        id: "devices",
        title: "Active PACS Ingestion Relay",
        activeCard: {
          title: "Epic Radiant DICOM Relay #01",
          subtitle: "Port 104 • WADO-RS Secure • Mass General Gateway",
          icon: Server,
        },
      },
      { id: "audit", title: "Automated HIPAA Audit Logs" },
      { id: "clusters", title: "Vercel Fluid Compute Clusters" },
      { id: "keys", title: "SSL Keys & Encryption Rotation" },
    ],
    progressCard: {
      title: "System Uptime",
      bigMetric: "99.98%",
      subMetric: "Fluid compute SLA",
      tooltip: "Zero incidents",
      bars: [
        { day: "S", heightPct: 90 },
        { day: "M", heightPct: 95 },
        { day: "T", heightPct: 88 },
        { day: "W", heightPct: 92 },
        { day: "T", heightPct: 96 },
        { day: "F", heightPct: 100, active: true },
        { day: "S", heightPct: 94 },
      ],
    },
    timeTracker: {
      title: "System Uptime",
      initialSeconds: 310, // 05:10
      label: "Session Duration",
    },
    calendar: {
      monthYear: "November 2026",
      prevMonth: "October",
      nextMonth: "December",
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
          title: "HIPAA Security Audit Review",
          subtitle: "Annual Safe Harbor Certification Meeting",
          timeSlot: "8:00 am",
          colSpan: "col-span-2",
          attendees: [
            "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200",
            "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
          ],
          bgClass: "bg-slate-900 text-white border-slate-700",
          textClass: "text-white",
        },
        {
          id: "e2",
          title: "DICOM Relay Cluster Upgrade",
          subtitle: "Rollout of v3.0 WADO-RS caching layer",
          timeSlot: "10:00 am",
          colSpan: "col-span-1",
          attendees: [
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
          ],
          bgClass: "bg-white text-slate-800 border-slate-200",
          textClass: "text-slate-800",
        },
      ],
    },
    taskSection: {
      headerTitle: "Cluster Health",
      percentage: 60,
      segments: [
        { pct: 50, colorClass: "bg-[#009966]" },
        { pct: 30, colorClass: "bg-[#252324]" },
        { pct: 20, colorClass: "bg-slate-200" },
      ],
      darkCardTitle: "Admin System Tasks",
      initialTasks: [
        {
          id: "t1",
          title: "Verify Epic Radiant DICOM TLS Handshake",
          time: "Nov 22, 08:30",
          icon: Lock,
          completed: true,
        },
        {
          id: "t2",
          title: "Rotate AWS / Vercel KMS Encryption Keys",
          time: "Nov 22, 10:30",
          icon: Key,
          completed: true,
        },
        {
          id: "t3",
          title: "Approve New Radiologist Access for St. Jude",
          time: "Nov 23, 13:00",
          icon: ShieldCheck,
          completed: true,
        },
        {
          id: "t4",
          title: "Export Quarterly HIPAA BAA Audit Ledger",
          time: "Nov 23, 14:45",
          icon: FileCheck,
          completed: false,
        },
        {
          id: "t5",
          title: "Run Load Simulation on 3D Volumetric Mesh",
          time: "Nov 24, 16:30",
          icon: Zap,
          completed: false,
        },
      ],
    },
  };

  return <BentoDashboardView {...adminData} />;
}
