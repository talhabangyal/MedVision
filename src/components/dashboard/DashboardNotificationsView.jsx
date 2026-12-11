"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bell, CheckCheck, Clock } from "lucide-react";
import { LiquidMeshBackdrop } from "@/components/ui";

const initialNotificationsByRole = {
  patient: [
    {
      id: "p1",
      title: "Chest X-Ray AI Explanation Ready",
      message: "Your plain-English summary for study #XR-4021 is ready to review.",
      time: "12 mins ago",
      unread: true,
    },
    {
      id: "p2",
      title: "Doctor Appointment Confirmed",
      message: "Consultation with Dr. Elena Vance is scheduled for tomorrow at 10:30 AM.",
      time: "2 hours ago",
      unread: true,
    },
    {
      id: "p3",
      title: "HIPAA Vault Synced",
      message: "Your archived DICOM studies have been backed up.",
      time: "Yesterday",
      unread: false,
    },
  ],
  doctor: [
    {
      id: "d1",
      title: "STAT Brain MRI Queued",
      message: "New glioblastoma follow-up study #MR-9482 awaiting radiologist sign-off.",
      time: "5 mins ago",
      unread: true,
    },
    {
      id: "d2",
      title: "Patient Consultation Booked",
      message: "Sarah Jenkins booked a 1-on-1 X-ray review session.",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: "d3",
      title: "Dice Concordance Report",
      message: "Weekly 3D segmentation accuracy averaged 98.4%.",
      time: "Yesterday",
      unread: false,
    },
  ],
  admin: [
    {
      id: "a1",
      title: "PACS WADO-RS Relay Healthy",
      message: "All 42 hospital PACS nodes passed automated latency checks.",
      time: "10 mins ago",
      unread: true,
    },
    {
      id: "a2",
      title: "KMS Key Rotation Complete",
      message: "Zero-trust HIPAA encryption keys rotated on schedule.",
      time: "3 hours ago",
      unread: false,
    },
  ],
};

export function DashboardNotificationsView({ role = "patient" }) {
  const [items, setItems] = useState(
    initialNotificationsByRole[role] || initialNotificationsByRole.patient
  );
  const [filter, setFilter] = useState("all");

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const toggleRead = (id) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n))
    );
  };

  const visible =
    filter === "unread" ? items.filter((n) => n.unread) : items;

  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] p-4 sm:p-8">
      <LiquidMeshBackdrop />

      <div className="relative z-10 max-w-4xl mx-auto space-y-6">
        <Link
          href={`/${role}/dashboard`}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#009966] hover:text-[#007A52] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard</span>
        </Link>

        <div className="liquid-glass-shell rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/70 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#009966]/10 border border-[#009966]/20 flex items-center justify-center text-[#009966]">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#373435]">
                  Notifications
                </h1>
                <p className="text-xs text-slate-500">
                  {items.filter((n) => n.unread).length} unread alerts
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  filter === "all"
                    ? "bg-[#009966] text-white"
                    : "bg-white/70 text-slate-600"
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setFilter("unread")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  filter === "unread"
                    ? "bg-[#009966] text-white"
                    : "bg-white/70 text-slate-600"
                }`}
              >
                Unread
              </button>
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/80 text-xs font-bold text-[#009966] hover:bg-white cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Mark all read</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {visible.length === 0 ? (
              <p className="text-center text-sm text-slate-500 py-8">
                No notifications to display.
              </p>
            ) : (
              visible.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleRead(item.id)}
                  className={`liquid-glass-card p-4 sm:p-5 rounded-2xl flex items-start justify-between gap-4 cursor-pointer transition-all ${
                    item.unread ? "border-[#009966]/35 bg-white/85" : "opacity-80"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {item.unread && (
                        <span className="w-2 h-2 rounded-full bg-[#ED3237]" />
                      )}
                      <h2 className="text-sm font-bold text-[#373435]">
                        {item.title}
                      </h2>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.message}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 shrink-0">
                    <Clock className="w-3 h-3" />
                    <span>{item.time}</span>
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
