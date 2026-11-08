import React from "react";
import { PolicyDocument } from "@/components/policies";

export const metadata = {
  title: "Cookies Policy — MedVision AI",
  description:
    "Information on how MedVision AI utilizes cookies, local storage, and session tokens to deliver secure clinical imaging workflows.",
};

export default function CookiesPolicyPage() {
  return (
    <PolicyDocument
      title="Cookies Policy"
      category="Privacy and Data Protection"
      effectiveDate="November 2026"
      leadParagraph={
        <p>
          This Cookies Policy explains how MedVision AI (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
          &ldquo;us&rdquo;) employs cookies, browser storage, and related session technologies
          when you access our medical imaging web platform. We adhere to a strict clinical-first
          philosophy: we use cookies exclusively to guarantee security, maintain active diagnostic
          sessions, and remember workstation viewport configurations. We never deploy commercial
          advertising trackers or cross-site behavioral cookies.
        </p>
      }
      sections={[
        {
          id: "what-are-cookies",
          number: "1.",
          title: "What Are Cookies in Clinical Software?",
          content: (
            <p>
              Cookies are compact text files stored on your workstation or diagnostic display terminal
              by your web browser. In medical analysis applications, cookies and local cache storage
              allow our platform to authenticate your physician credentials across secure encrypted
              sessions and cache volumetric 3D slices without requiring redundant re-downloads from
              the institutional PACS archive.
            </p>
          ),
        },
        {
          id: "categories",
          number: "2.",
          title: "Categories of Cookies We Use",
          content: (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#373435]">
                    A. Strictly Essential Authentication Cookies
                  </h3>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#009966]/15 text-[#009966]">
                    Mandatory
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  These cookies are vital for HIPAA compliance and account security. They verify
                  your identity, store encrypted JWT tokens, enforce automatic timeout on inactive
                  clinical workstations, and protect against Cross-Site Request Forgery (CSRF).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#373435]">
                    B. DICOM Workstation &amp; Viewport Cache
                  </h3>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    Functional
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Stores your customized viewport parameters, including Hounsfield Unit (HU) window
                  levels, multi-planar reconstruction (MPR) orientation presets, and high-DPI
                  monitor calibration settings.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/70 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#373435]">
                    C. Operational Telemetry &amp; Performance
                  </h3>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    Performance
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Measures client-side WebGL / WebGPU frame rates, serverless latency across Vercel
                  Fluid Compute nodes, and shader memory consumption to alert engineering of memory
                  leaks in large 3D datasets.
                </p>
              </div>
            </div>
          ),
        },
        {
          id: "no-advertising",
          number: "3.",
          title: "Zero Third-Party Advertising Policy",
          content: (
            <div className="p-4 rounded-2xl bg-[#009966]/10 border border-[#009966]/20 text-xs text-slate-700 space-y-1">
              <span className="font-bold text-[#009966]">Clinical Integrity Guarantee:</span>
              <p>
                MedVision AI does not partner with ad networks, data brokers, or retargeting
                services. Your clinical browsing patterns, scan volumes, and diagnostic annotations
                are never tracked or shared for marketing purposes.
              </p>
            </div>
          ),
        },
        {
          id: "managing",
          number: "4.",
          title: "Managing Cookie Preferences",
          content: (
            <p>
              You can configure your browser to reject non-essential cookies. However, please note
              that disabling essential authentication cookies will prevent you from signing in to
              MedVision AI, and disabling viewport storage will reset your windowing presets upon
              every page reload.
            </p>
          ),
        },
        {
          id: "contact",
          number: "5.",
          title: "Questions Regarding Cookies",
          content: (
            <p>
              If you have inquiries regarding our cookie policies or data telemetry, please reach
              out to our compliance team at <strong>privacy@medvision.ai</strong>.
            </p>
          ),
        },
      ]}
    />
  );
}
