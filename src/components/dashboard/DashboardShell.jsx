"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { LiquidMeshBackdrop } from "@/components/ui";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardTopbar } from "./DashboardTopbar";

const shellUsers = {
  patient: {
    name: "Sarah Jenkins",
    handle: "@sarah_jenkins",
    roleLabel: "Verified Patient • #MED-8921",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
  },
  doctor: {
    name: "Dr. Elena Vance",
    handle: "@dr_elena_vance",
    roleLabel: "Chief of Neuroradiology • Mass General",
    avatarUrl:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200",
  },
  admin: {
    name: "Marcus Thorne",
    handle: "@marcus_thorne",
    roleLabel: "Enterprise Admin & HIPAA Officer",
    avatarUrl:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200",
  },
};

export function DashboardShell({ role = "patient", children }) {
  const router = useRouter();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const user = shellUsers[role] || shellUsers.patient;

  return (
    <div className="relative min-h-screen w-full bg-[#F2F6F4] font-sans antialiased text-[#373435] selection:bg-[#009966]/20 selection:text-[#009966]">
      <LiquidMeshBackdrop />

      <div className="relative z-10 flex min-h-screen w-full">
        <DashboardSidebar
          role={role}
          items={[{ id: "dashboard", label: "Dashboard", icon: LayoutGrid }]}
          activeId=""
          onSelect={() => router.push(`/${role}/dashboard`)}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <DashboardTopbar
            role={role}
            user={user}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search..."
            notifications={[]}
            onOpenMobileMenu={() => setMobileSidebarOpen(true)}
          />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
