"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, Calendar, Printer, Share2, Check } from "lucide-react";

interface PolicySection {
  id: string;
  number?: string;
  title: string;
  content: React.ReactNode;
}

interface PolicyDocumentProps {
  title: string;
  category: string;
  leadParagraph: React.ReactNode;
  sections: PolicySection[];
  effectiveDate?: string;
}

export function PolicyDocument({
  title,
  category,
  leadParagraph,
  sections,
  effectiveDate = "November 2026",
}: PolicyDocumentProps) {
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState<number | string>("");

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className="space-y-8 text-[#373435]">
      {/* Breadcrumb matching reference image: Legal Notes > [Page Title] */}
      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
        <Link href="/policies" className="hover:text-[#009966] transition-colors">
          Legal Notes
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#373435] font-semibold">{title}</span>
      </div>

      {/* Main Document Header */}
      <div className="space-y-4 border-b border-slate-200/70 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#373435]">
            {title}
          </h1>

          {/* Quick Action Pill Buttons */}
          <div className="flex items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-slate-600 bg-white/70 hover:bg-white hover:text-[#009966] border border-white/80 shadow-2xs transition-colors cursor-pointer"
              title="Print document"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-slate-600 bg-white/70 hover:bg-white hover:text-[#009966] border border-white/80 shadow-2xs transition-colors cursor-pointer"
              title="Copy URL link"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#009966]" />
                  <span className="text-[#009966]">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Metadata badge */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100/80 text-slate-600 font-medium">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Effective Date: {effectiveDate}</span>
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#009966]/10 text-[#009966] font-semibold">
            {category}
          </span>
        </div>

        {/* Lead Paragraph */}
        <div className="text-base text-slate-600 leading-relaxed pt-2">
          {leadParagraph}
        </div>
      </div>

      {/* Numbered Sections matching reference image */}
      <div className="space-y-10">
        {sections.map((sec, idx) => (
          <section key={sec.id || idx} id={sec.id} className="space-y-3.5 scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#373435]">
              {sec.number ? `${sec.number} ` : `${idx + 1}. `}
              {sec.title}
            </h2>
            <div className="text-sm sm:text-base text-slate-600 leading-relaxed space-y-3">
              {sec.content}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom Medical Compliance & Security Statement */}
      <div className="mt-12 pt-6 border-t border-slate-200/80 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span suppressHydrationWarning>&copy; {year} copyright Medvision.ai</span>
        <div className="flex items-center gap-4">
          <Link href="/policies/privacy" className="hover:text-[#009966] hover:underline">
            Privacy
          </Link>
          <Link href="/policies/terms" className="hover:text-[#009966] hover:underline">
            Terms
          </Link>
          <Link href="/policies/hipaa" className="hover:text-[#009966] hover:underline">
            HIPAA
          </Link>
        </div>
      </div>
    </article>
  );
}
