import React from "react";
import { PolicySidebar, PolicyMobileDropdown } from "@/components/policies";
import { HomeNavbar, HomeFooter, secondaryNavLinks } from "@/components/home";

export const metadata = {
  title: "Legal Notes & Clinical Policies — MedVision AI",
  description:
    "Review MedVision AI's Privacy Policy, Terms of Service, HIPAA Compliance, Cookies Policy, and Terms of Clinical Use.",
};

export default function PoliciesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F3] font-sans antialiased text-[#373435] flex flex-col justify-between">
      {/* Light Apple-style Liquid Ambient Mesh Background matching Design System */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute inset-0 bg-radial from-[#FFFFFF] via-[#F1F6F3] to-[#DFEBE4]" />
        <div className="absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-[#009966]/12 blur-[130px] mix-blend-multiply" />
        <div className="absolute top-1/3 -right-28 w-[580px] h-[580px] rounded-full bg-[#009966]/10 blur-[140px] mix-blend-multiply" />
        <div className="absolute -bottom-40 left-1/3 w-[520px] h-[520px] rounded-full bg-[#ED3237]/8 blur-[130px] mix-blend-multiply" />
        <div
          className="absolute inset-0 opacity-[0.02] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(rgba(0,0,0,0.8) 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Floating Navbar matching Main Index Header with custom links */}
      <HomeNavbar links={secondaryNavLinks} />

      {/* Content Container */}
      <main className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 sm:pb-24 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Desktop Left Sidebar matching reference image */}
          <aside className="hidden md:block md:col-span-4 lg:col-span-3">
            <div className="sticky top-28 backdrop-blur-[35px] bg-white/[0.65] border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.02),_inset_0_1px_1px_rgba(255,255,255,0.9)] rounded-[24px] p-4.5">
              <PolicySidebar />
            </div>
          </aside>

          {/* Right Main Content Card - Apple Liquid Glass Document Shell */}
          <div className="md:col-span-8 lg:col-span-9">
            {/* Mobile View Dropdown showing all categories and links from the desktopview sidebar */}
            <PolicyMobileDropdown />

            <div className="backdrop-blur-[45px] bg-white/[0.82] border border-white/90 shadow-[0_20px_60px_-15px_rgba(0,40,25,0.06),_0_10px_25px_-5px_rgba(0,0,0,0.02),_inset_0_1px_2px_rgba(255,255,255,1)] rounded-[28px] sm:rounded-[36px] p-6 sm:p-10 lg:p-12">
              {children}
            </div>
          </div>
        </div>
      </main>

      {/* Master High-Contrast Footer matching Main Index */}
      <HomeFooter />
    </div>
  );
}
