import React from "react";
import { PolicySidebar, PolicyMobileDropdown } from "@/components/policies";
import { HomeNavbar, secondaryNavLinks } from "@/components/home/HomeNavbar";
import { HomeFooter } from "@/components/home/HomeFooter";
import { LiquidMeshBackdrop } from "@/components/ui";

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
    <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] flex flex-col justify-between selection:bg-[#009966]/20 selection:text-[#007A52]">
      {/* Apple Liquid Ambient Mesh Background */}
      <LiquidMeshBackdrop />

      {/* Floating Navbar matching Main Index Header with custom links */}
      <HomeNavbar links={secondaryNavLinks} />

      {/* Content Container */}
      <main className="relative z-10 mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 sm:pb-24 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Desktop Left Sidebar */}
          <aside data-aos="fade-right" className="hidden md:block md:col-span-4 lg:col-span-3">
            <div className="sticky top-28 liquid-glass-shell rounded-[28px] p-4.5 relative overflow-hidden">
              <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
              <PolicySidebar />
            </div>
          </aside>

          {/* Right Main Content Card - Apple Liquid Glass Document Shell */}
          <div className="md:col-span-8 lg:col-span-9">
            {/* Mobile View Dropdown */}
            <PolicyMobileDropdown />

            <div data-aos="fade-up" data-aos-delay="80" className="liquid-glass-shell relative rounded-[28px] sm:rounded-[36px] p-6 sm:p-10 lg:p-12 overflow-hidden">
              <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
              {children}
            </div>
          </div>
        </div>
      </main>

      {/* Master High-Contrast Liquid Glass Footer */}
      <HomeFooter />
    </div>
  );
}
