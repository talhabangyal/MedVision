"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, ArrowUpRight } from "lucide-react";

const reviews = [
  {
    name: "Dr. Sarah Mitchell, MD",
    role: "Chief of Neuroradiology, Johns Hopkins Hospital",
    avatar:
      "https://images.unsplash.com/photo-1594824813501-48358488e0f6?auto=format&fit=crop&q=80&w=140&h=140",
    text: "MedVision transformed our reading room throughput. Automated 3D brain tumor segmentation cut our multi-planar reformatting time from 25 minutes down to 30 seconds with phenomenal volumetric accuracy.",
    rating: 4.9,
  },
  {
    name: "Prof. Marcus Thorne",
    role: "Head of Computational Pathology, Oxford Medical Science",
    avatar:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=140&h=140",
    text: "The volumetric rendering and automated tumor segmentation features in MedVision accelerated our clinical trials significantly. Onboarding our entire research lab took just minutes.",
    rating: 4.9,
  },
  {
    name: "Dr. Jonathan Hayes, CISSP",
    role: "Chief Medical Information Officer, Boston Health",
    avatar:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=140&h=140",
    text: "Ensuring HIPAA-compliant security while allowing rapid emergency access is critical in healthcare imaging. MedVision's authentication protects patient diagnostic archives seamlessly.",
    rating: 4.9,
  },
  {
    name: "Dr. Elena Vance, MD, PhD",
    role: "Director of Neuroradiology, Cambridge Clinical Imaging",
    avatar:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=140&h=140",
    text: "Transforming clinical imaging workflows! MedVision makes segmenting complex 3D MRI, CT, and histological scans effortless. Instant diagnostic precision and seamless multi-center collaboration.",
    rating: 4.9,
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-24 mx-auto px-4 sm:px-6 lg:px-8">
      {/* Master Apple Liquid Glass Shell */}
      <div data-aos="fade-up" className="liquid-glass-shell relative rounded-[36px] sm:rounded-[48px] p-6 sm:p-12 lg:p-16">
        {/* Top Specular Edge Reflection */}
        <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Heading & Value Proposition */}
          <div data-aos="fade-right" className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <span>✳</span>
                <span>Success Stories</span>
                <span>✳</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#373435] leading-tight">
                Real Results From <span className="text-[#009966]">Leading Clinicians</span>
              </h2>

              {/* Decorative Squiggle */}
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

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Our clinical decision support platform combines deep neural network inference and
              diagnostic data telemetry, empowering radiologists and research fellows with
              uncompromising accuracy.
            </p>

            <div className="pt-2">
              <Link
                href="/auth/signup"
                className="liquid-btn-emerald group inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>Read All Clinical Case Studies</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column: Stack of Liquid Glass Testimonial Cards */}
          <div className="lg:col-span-7 space-y-4">
            {reviews.map((rev, idx) => (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="liquid-glass-card p-5 sm:p-6 rounded-3xl hover:-translate-y-0.5 space-y-3"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-0.5 rounded-full bg-white/80 border border-white shadow-sm shrink-0">
                      <Image
                        src={rev.avatar}
                        alt={rev.name}
                        width={44}
                        height={44}
                        unoptimized
                        className="w-11 h-11 rounded-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#373435]">{rev.name}</h3>
                      <p className="text-xs text-slate-500 font-medium">{rev.role}</p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-slate-700">Excellent</span>
                    <div className="flex items-center gap-0.5 text-amber-500 justify-end">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                      ))}
                      <span className="text-[11px] font-bold text-[#373435] ml-1">
                        {rev.rating}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="relative pl-6">
                  {/* Decorative Crimson Quote Mark */}
                  <span className="absolute left-0 top-0 text-[#ED3237] font-serif text-3xl leading-none select-none">
                    “
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {rev.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
