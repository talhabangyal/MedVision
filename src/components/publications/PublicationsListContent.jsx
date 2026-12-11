"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Calendar, Tag, Clock } from "lucide-react";
import { HomeNavbar, secondaryNavLinks } from "@/components/home/HomeNavbar";
import { HomeFooter } from "@/components/home/HomeFooter";
import { LiquidMeshBackdrop } from "@/components/ui";
import { publicationsData } from "./publicationsData";

export function PublicationsListContent() {
  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] flex flex-col justify-between selection:bg-[#009966]/20 selection:text-[#009966]">
      <LiquidMeshBackdrop />
      <HomeNavbar links={secondaryNavLinks} />

      <main className="relative z-10 w-full pt-28 sm:pt-36 pb-20 space-y-12 sm:space-y-16">
        {/* Header */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#009966]">
              <span>✳</span>
              <span>MedVision Publications</span>
              <span>✳</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#373435]">
              Diagnostic Research &amp;{" "}
              <span className="text-[#009966]">Clinical Insights</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Peer-reviewed studies, engineering benchmarks, and clinical whitepapers on AI-powered
              X-ray explanation, 3D volumetric rendering, and HIPAA-compliant PACS workflows.
            </p>
          </div>
        </section>

        {/* Publications Grid */}
        <section className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {publicationsData.map((item, idx) => (
              <article
                key={item.slug}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="liquid-glass-card group rounded-[32px] overflow-hidden flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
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

                    <h2 className="text-lg font-bold text-[#373435] leading-snug group-hover:text-[#009966] transition-colors">
                      {item.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between">
                  <Link
                    href={`/publications/${item.slug}`}
                    className="liquid-glass-dark group/btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold text-white hover:brightness-110 transition-all active:scale-95"
                  >
                    <span>Read Publication</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#00A870] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </Link>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span>{item.readTime}</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <HomeFooter />
    </div>
  );
}
