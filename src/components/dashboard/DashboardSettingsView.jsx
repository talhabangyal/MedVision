"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Settings, Shield, Bell } from "lucide-react";
import { LiquidMeshBackdrop } from "@/components/ui";

export function DashboardSettingsView({ role = "patient" }) {
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [twoFactor, setTwoFactor] = useState(true);
  const [hipaaAudit, setHipaaAudit] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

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
          <div className="flex items-center gap-3 border-b border-slate-200/70 pb-5">
            <div className="w-10 h-10 rounded-2xl bg-[#009966]/10 border border-[#009966]/20 flex items-center justify-center text-[#009966]">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#373435] capitalize">
                {role} Settings
              </h1>
              <p className="text-xs text-slate-500">
                Manage security, notifications, and clinical preferences
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <label className="liquid-glass-card p-4 rounded-2xl flex items-center justify-between gap-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-[#009966]" />
                <div>
                  <p className="text-sm font-bold text-[#373435]">Email &amp; Clinical Alerts</p>
                  <p className="text-xs text-slate-500">Receive notifications for new reports and appointments</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
                className="accent-[#009966] w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="liquid-glass-card p-4 rounded-2xl flex items-center justify-between gap-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-[#009966]" />
                <div>
                  <p className="text-sm font-bold text-[#373435]">Two-Factor Authentication (2FA)</p>
                  <p className="text-xs text-slate-500">Require verification code on new device sign-in</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={twoFactor}
                onChange={(e) => setTwoFactor(e.target.checked)}
                className="accent-[#009966] w-4 h-4 cursor-pointer"
              />
            </label>

            <label className="liquid-glass-card p-4 rounded-2xl flex items-center justify-between gap-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-[#ED3237]" />
                <div>
                  <p className="text-sm font-bold text-[#373435]">HIPAA Safe Harbor Logging</p>
                  <p className="text-xs text-slate-500">Maintain encrypted access logs for all imaging sessions</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={hipaaAudit}
                onChange={(e) => setHipaaAudit(e.target.checked)}
                className="accent-[#009966] w-4 h-4 cursor-pointer"
              />
            </label>

            <div className="flex items-center gap-4 pt-2">
              <button
                type="submit"
                className="liquid-btn-emerald px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span className="relative z-10">Save Settings</span>
              </button>
              {saved && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#009966]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Settings saved</span>
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
