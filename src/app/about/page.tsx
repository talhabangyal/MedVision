import React from "react";
import { CheckCircle2, ShieldCheck, Activity, Cpu } from "lucide-react";
import { HomeNavbar, HomeFooter, secondaryNavLinks } from "@/components/home";

export const metadata = {
  title: "About Us — MedVision AI",
  description:
    "Learn about MedVision AI's mission to revolutionize medical imaging analysis, 3D DICOM volumetric reconstruction, and clinical decision support.",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F3] font-sans text-[#373435] flex flex-col justify-between">
      {/* Light Apple Liquid Glass Ambient Mesh */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-radial from-[#FFFFFF] via-[#F1F6F3] to-[#DFEBE4]" />
        <div className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-[#009966]/12 blur-[130px] mix-blend-multiply" />
        <div className="absolute top-1/3 -right-28 w-[580px] h-[580px] rounded-full bg-[#009966]/10 blur-[140px] mix-blend-multiply" />
        <div className="absolute -bottom-40 left-1/3 w-[520px] h-[520px] rounded-full bg-[#ED3237]/8 blur-[130px] mix-blend-multiply" />
      </div>

      {/* Floating Navbar matching Main Index Header with custom links */}
      <HomeNavbar links={secondaryNavLinks} />

      {/* Content */}
      <main className="relative z-10 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 sm:pb-24 flex-1">
        <div className="backdrop-blur-[45px] bg-white/[0.82] border border-white/90 shadow-[0_20px_60px_-15px_rgba(0,40,25,0.06),_0_10px_25px_-5px_rgba(0,0,0,0.02),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[32px] sm:rounded-[40px] p-6 sm:p-12 space-y-10">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#009966]/10 text-[#009966] text-xs font-semibold">
              <Activity className="w-3.5 h-3.5" />
              <span>Clinical Imaging AI Platform</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#373435]">
              Empowering Diagnostic Radiologists with Precision Intelligence
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
              MedVision AI bridges clinical diagnostic radiology and serverless artificial intelligence,
              providing clinicians with instant 3D volumetric reconstruction, organ segmentation, and
              tumor tracking within a secure HIPAA-compliant environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="p-6 rounded-3xl bg-white/70 border border-slate-200/80 space-y-2.5">
              <Cpu className="w-6 h-6 text-[#009966]" />
              <h3 className="text-base font-bold text-[#373435]">Fluid AI Inference</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Serverless Python FastAPI microservices run deep learning segmentation pipelines with sub-second response times.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-white/70 border border-slate-200/80 space-y-2.5">
              <ShieldCheck className="w-6 h-6 text-[#009966]" />
              <h3 className="text-base font-bold text-[#373435]">HIPAA &amp; DICOM v3.0</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Zero-trust end-to-end cryptographic isolation and automated Safe Harbor de-identification for clinical studies.
              </p>
            </div>
            <div className="p-6 rounded-3xl bg-white/70 border border-slate-200/80 space-y-2.5">
              <CheckCircle2 className="w-6 h-6 text-[#009966]" />
              <h3 className="text-base font-bold text-[#373435]">Physician Oversight</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Designed strictly as a Class II Decision Support system requiring licensed clinician sign-off on all diagnostic outputs.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Master High-Contrast Footer matching Main Index */}
      <HomeFooter />
    </div>
  );
}
