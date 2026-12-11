"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Tag, Clock, User } from "lucide-react";
import { HomeNavbar, secondaryNavLinks } from "@/components/home/HomeNavbar";
import { HomeFooter } from "@/components/home/HomeFooter";
import { LiquidMeshBackdrop } from "@/components/ui";
import { publicationsData } from "./publicationsData";

export function PublicationDetailContent({ slug }) {
  const publication = publicationsData.find((p) => p.slug === slug);

  if (!publication) {
    return (
      <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] flex flex-col justify-between">
        <LiquidMeshBackdrop />
        <HomeNavbar links={secondaryNavLinks} />
        <main className="relative z-10 w-full pt-36 pb-20 px-4 text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#373435]">
            Publication Not Found
          </h1>
          <Link
            href="/publications"
            className="liquid-btn-emerald inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Publications</span>
          </Link>
        </main>
        <HomeFooter />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] flex flex-col justify-between selection:bg-[#009966]/20 selection:text-[#009966]">
      <LiquidMeshBackdrop />
      <HomeNavbar links={secondaryNavLinks} />

      <main className="relative z-10 w-full pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8">
        <article className="max-w-4xl mx-auto liquid-glass-shell rounded-[36px] sm:rounded-[44px] p-7 sm:p-12 space-y-8">
          <Link
            href="/publications"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#009966] hover:text-[#007A52] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Publications</span>
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#009966]/10 border border-[#009966]/20 font-bold text-[#009966]">
                <Tag className="w-3 h-3" />
                <span>{publication.category}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-medium">
                <Calendar className="w-3.5 h-3.5" />
                <span>{publication.date}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>{publication.readTime}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#373435] leading-tight">
              {publication.title}
            </h1>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600">
              <User className="w-4 h-4 text-[#009966]" />
              <span>{publication.author}</span>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full rounded-[28px] overflow-hidden bg-slate-100 border border-white/80">
            <Image
              src={publication.imageUrl}
              alt={publication.title}
              fill
              sizes="(max-width: 768px) 95vw, 800px"
              className="object-cover"
            />
          </div>

          <p className="text-sm sm:text-base font-medium text-slate-700 leading-relaxed border-l-4 border-[#009966] pl-4">
            {publication.excerpt}
          </p>

          <div className="space-y-6 pt-2">
            {publication.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2">
                <h2 className="text-lg sm:text-xl font-bold text-[#373435]">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </article>
      </main>

      <HomeFooter />
    </div>
  );
}
