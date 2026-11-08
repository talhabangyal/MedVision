"use client";

import React from "react";
import { Building2, ShieldCheck, Cross } from "lucide-react";

const hospitals = [
  { name: "Johns Hopkins Medicine", location: "Baltimore, MD" },
  { name: "Mayo Clinic Network", location: "Rochester, MN" },
  { name: "Harvard Medical Faculty", location: "Boston, MA" },
  { name: "Cambridge Imaging Sciences", location: "Cambridge, UK" },
  { name: "Stanford Health Care", location: "Stanford, CA" },
  { name: "Charité Medical Center", location: "Berlin, DE" },
  { name: "Oxford Clinical Diagnostics", location: "Oxford, UK" },
];

export function HospitalTicker() {
  return (
    <section className="py-12 border-y border-slate-200/60 bg-white/40 backdrop-blur-md overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-slate-400">
          Trusted By Leading Hospitals &amp; Research Centers
        </p>

        {/* Logo Ticker Grid */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16 opacity-75 hover:opacity-100 transition-opacity">
          {hospitals.map((hospital) => (
            <div
              key={hospital.name}
              className="flex items-center gap-2 text-slate-700 hover:text-[#009966] transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-slate-200/60 flex items-center justify-center text-slate-600">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="text-sm font-extrabold tracking-tight font-serif">
                {hospital.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
