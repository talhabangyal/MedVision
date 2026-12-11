"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Tag } from "lucide-react";

const articles = [
  {
    title: "Sub-Second Multi-Planar CT Reformatting via WebGL Shaders",
    excerpt:
      "Benchmarking GPU-accelerated volumetric rendering across dense 1,000+ slice thoracic CT series in modern clinical browsers.",
    category: "Diagnostic Radiology",
    date: "November 2026",
    imageUrl:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600&h=400",
  },
  {
    title: "Deep Neural Volumetric Segmentation in Glioblastoma Trials",
    excerpt:
      "Analyzing automated tumor kinetic metrics and inter-observer concordance rates in multi-center neuro-oncology cohorts.",
    category: "Clinical Oncology",
    date: "November 2026",
    imageUrl:
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=600&h=400",
  },
  {
    title: "HIPAA Safe Harbor De-identification for Cloud PACS Archives",
    excerpt:
      "Automated sanitization of 18 direct Protected Health Information tags across DICOM metadata arrays and pixel headers.",
    category: "Health Informatics",
    date: "November 2026",
    imageUrl:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=600&h=400",
  },
];

export function ResearchGrid() {
  return (
    <section id="research" className="py-16 sm:py-24 mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div data-aos="fade-up" className="text-center space-y-3 mb-12 sm:mb-16">
        <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          <span>✳</span>
          <span>Latest Publications</span>
          <span>✳</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#373435]">
          Diagnostic Research &amp;{" "}
          <span className="text-[#009966]">Clinical Insights</span>
        </h2>

        {/* Decorative Squiggle */}
        <div className="flex justify-center">
          <svg
            className="w-36 h-4 text-[#ED3237]"
            viewBox="0 0 140 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 12C24 4 36 18 56 10C76 2 88 18 108 10C120 4 130 16 136 12"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Grid of 3 Apple Liquid Glass Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {articles.map((item, idx) => (
          <article
            key={idx}
            data-aos="fade-up"
            data-aos-delay={idx * 100}
            className="liquid-glass-card group rounded-[32px] overflow-hidden flex flex-col justify-between hover:-translate-y-1.5"
          >
            <div>
              {/* Image Frame */}
              <div className="p-2.5 pb-0">
                <div className="relative aspect-[16/10] w-full rounded-[24px] overflow-hidden bg-slate-100">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#009966]/10 border border-[#009966]/20 font-bold text-[#009966]">
                    <Tag className="w-3 h-3" />
                    <span>{item.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                    <Calendar className="w-3 h-3" />
                    <span>{item.date}</span>
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#373435] leading-snug group-hover:text-[#009966] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {item.excerpt}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link
                href="/auth/signup"
                className="liquid-glass-dark group/btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-white hover:brightness-110 transition-all active:scale-95"
              >
                <span>Read Study</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#00A870] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
