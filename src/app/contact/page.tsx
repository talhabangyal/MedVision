import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Mail, MapPin, Phone, Building2, ShieldAlert } from "lucide-react";

export const metadata = {
  title: "Contact Us — MedVision AI",
  description:
    "Connect with MedVision AI clinical specialists, institutional deployment architects, or our HIPAA compliance officer.",
};

export default function ContactPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F3] font-sans text-[#373435]">
      {/* Light Apple Liquid Glass Ambient Mesh */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-radial from-[#FFFFFF] via-[#F1F6F3] to-[#DFEBE4]" />
        <div className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-[#009966]/12 blur-[130px] mix-blend-multiply" />
        <div className="absolute top-1/3 -right-28 w-[580px] h-[580px] rounded-full bg-[#009966]/10 blur-[140px] mix-blend-multiply" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-[30px] bg-white/80 border-b border-white/80 shadow-[0_2px_15px_rgba(0,0,0,0.02)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center transition-opacity hover:opacity-90">
            <Image
              src="/logo/logo.svg"
              alt="MedVision AI Logo"
              width={160}
              height={40}
              priority
              className="h-8 w-auto object-contain"
            />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/policies"
              className="text-xs font-semibold text-slate-600 hover:text-[#009966] transition-colors"
            >
              Policies
            </Link>
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 bg-white/75 hover:bg-white/95 border border-white/80 shadow-xs hover:text-[#009966] transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#009966]" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="backdrop-blur-[45px] bg-white/[0.82] border border-white/90 shadow-[0_20px_60px_-15px_rgba(0,40,25,0.06),_0_10px_25px_-5px_rgba(0,0,0,0.02),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[32px] sm:rounded-[40px] p-6 sm:p-12 space-y-10">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#009966]/10 text-[#009966] text-xs font-semibold">
              <Mail className="w-3.5 h-3.5" />
              <span>Get in Touch</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#373435]">
              Contact MedVision AI
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Have questions regarding hospital PACS integration, custom neural network pipelines,
              or executing a HIPAA Business Associate Agreement? Our clinical engineering team is
              ready to assist.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl bg-white/70 border border-slate-200/80 space-y-2">
              <Building2 className="w-5 h-5 text-[#009966]" />
              <h3 className="text-base font-bold text-[#373435]">Institutional Partnerships</h3>
              <p className="text-xs text-slate-600">Enterprise hospital licensing and PACS archive relays.</p>
              <p className="text-xs font-semibold text-[#009966] pt-1">partnerships@medvision.ai</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/70 border border-slate-200/80 space-y-2">
              <ShieldAlert className="w-5 h-5 text-[#ED3237]" />
              <h3 className="text-base font-bold text-[#373435]">HIPAA &amp; Privacy Office</h3>
              <p className="text-xs text-slate-600">Direct inquiries to our Data Protection Officer and legal counsel.</p>
              <p className="text-xs font-semibold text-[#009966] pt-1">privacy@medvision.ai</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/70 border border-slate-200/80 space-y-2">
              <Phone className="w-5 h-5 text-[#009966]" />
              <h3 className="text-base font-bold text-[#373435]">Clinical Support Line</h3>
              <p className="text-xs text-slate-600">24/7 emergency workstation routing and support.</p>
              <p className="text-xs font-semibold text-[#373435] pt-1">+1 (800) 555-MEDV (6338)</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/70 border border-slate-200/80 space-y-2">
              <MapPin className="w-5 h-5 text-[#009966]" />
              <h3 className="text-base font-bold text-[#373435]">Clinical Headquarters</h3>
              <p className="text-xs text-slate-600">MedVision AI Inc.</p>
              <p className="text-xs text-slate-600">400 Technology Square, Cambridge, MA 02139</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
