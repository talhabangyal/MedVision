"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, Mail, ShieldCheck, User, Building2 } from "lucide-react";
import { LiquidMeshBackdrop } from "@/components/ui";

const roleDefaults = {
  patient: {
    name: "Sarah Jenkins",
    handle: "@sarah_jenkins",
    email: "sarah.jenkins@medvision.ai",
    roleLabel: "Verified Patient • #MED-8921",
    organization: "Personal Health Vault",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
  },
  doctor: {
    name: "Dr. Elena Vance",
    handle: "@dr_elena_vance",
    email: "elena.vance@massgeneral.org",
    roleLabel: "Chief of Neuroradiology • Mass General",
    organization: "Massachusetts General Hospital",
    avatarUrl:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
  },
  admin: {
    name: "Marcus Thorne",
    handle: "@marcus_thorne",
    email: "m.thorne@medvision.ai",
    roleLabel: "Enterprise Admin & HIPAA Officer",
    organization: "MedVision Cloud Infrastructure",
    avatarUrl:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200",
  },
};

export function DashboardProfileView({ role = "patient" }) {
  const defaults = roleDefaults[role] || roleDefaults.patient;
  const [name, setName] = useState(defaults.name);
  const [email, setEmail] = useState(defaults.email);
  const [organization, setOrganization] = useState(defaults.organization);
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

        <div className="liquid-glass-shell rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-slate-200/70 pb-6">
            <Image
              src={defaults.avatarUrl}
              alt={name}
              width={72}
              height={72}
              unoptimized
              className="w-18 h-18 rounded-full object-cover border-2 border-[#009966] shadow-sm"
            />
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#009966]/10 border border-[#009966]/20 text-[11px] font-bold text-[#009966] uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{role} Profile</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">{name}</h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">{defaults.roleLabel}</p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#373435] px-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#373435] px-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#373435] px-1">Organization / Vault</label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="liquid-glass-input w-full pl-10 pr-4 py-3 rounded-2xl text-xs sm:text-sm text-[#373435]"
                />
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button
                type="submit"
                className="liquid-btn-emerald px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span className="relative z-10">Save Profile</span>
              </button>
              {saved && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#009966]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Profile updated</span>
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
