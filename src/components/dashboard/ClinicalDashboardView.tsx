"use client";

import React, { useState, useMemo } from "react";
import { Plus, SearchX } from "lucide-react";
import { LiquidMeshBackdrop } from "@/components/ui";
import { CardStatus, ClinicalDashboardProps, WorkspaceItem } from "./types";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardTopbar } from "./DashboardTopbar";
import { DashboardStatCards } from "./DashboardStatCards";
import { DashboardItemCard } from "./DashboardItemCard";
import { DashboardAddModal, DashboardDetailModal } from "./DashboardModals";

type FilterTab = "all" | CardStatus;

export function ClinicalDashboardView(props: ClinicalDashboardProps) {
  const [activeSidebarId, setActiveSidebarId] = useState(props.defaultActiveSidebarId);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [items, setItems] = useState<WorkspaceItem[]>(props.initialItems);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [inspectedItem, setInspectedItem] = useState<WorkspaceItem | null>(null);

  const filterTabs: { id: FilterTab; label: string }[] = [
    { id: "all", label: "All" },
    { id: "active", label: "Active" },
    { id: "paused", label: "Paused" },
    { id: "completed", label: "Completed" },
  ];

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesTab = activeTab === "all" || item.status === activeTab;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.metaCol1Value.toLowerCase().includes(q) ||
        item.metaCol2Value.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [items, activeTab, searchQuery]);

  const handleAddItem = (newItem: WorkspaceItem) => {
    setItems((prev) => [newItem, ...prev]);
  };

  const handleUpdateStatus = (id: string, nextStatus: CardStatus) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id
          ? {
              ...it,
              status: nextStatus,
              progressPct: nextStatus === "completed" ? 100 : it.progressPct,
            }
          : it
      )
    );
    setInspectedItem((prev) => (prev && prev.id === id ? { ...prev, status: nextStatus } : prev));
  };

  return (
    <div className="relative min-h-screen w-full bg-[#F1F5F3] font-sans text-[#373435] selection:bg-[#009966]/20 selection:text-[#007A52]">
      {/* Pearl-Jade Ambient Liquid Mesh Canvas */}
      <LiquidMeshBackdrop variant="dashboard" />

      {/* Outer Shell Matching Reference Image Proportions */}
      <div className="relative z-10 mx-auto p-3 sm:p-5 flex gap-5 items-start">
        {/* Left Floating Sidebar */}
        <DashboardSidebar
          items={props.sidebarItems}
          activeId={activeSidebarId}
          onSelect={setActiveSidebarId}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        {/* Right Main Content Column */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Top Search & Profile Bar */}
          <DashboardTopbar
            role={props.role}
            user={props.user}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder={props.searchPlaceholder}
            notifications={props.notifications}
            onOpenMobileMenu={() => setMobileSidebarOpen(true)}
          />

          {/* 4 KPI Stat Cards Row */}
          <DashboardStatCards stats={props.stats} />

          {/* Main Tabbed Workspace Container + 3x2 Card Grid */}
          <main className="rounded-[28px] bg-white/84 backdrop-blur-xl border border-white/95 shadow-[0_14px_40px_-14px_rgba(0,40,25,0.06),_inset_0_1.5px_2px_rgba(255,255,255,1)] p-5 sm:p-6 space-y-6">
            {/* Filter Tabs Pill + Primary Dark "+ Add ..." CTA Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Segmented Filter Tabs Track */}
              <div
                role="tablist"
                aria-label="Filter items by status"
                className="inline-flex items-center p-1 rounded-full bg-[#F2F4F3] border border-slate-200/60 self-start"
              >
                {filterTabs.map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        selected
                          ? "bg-white text-[#373435] shadow-[0_2px_10px_rgba(0,0,0,0.06),_inset_0_1px_1px_rgba(255,255,255,1)]"
                          : "text-slate-500 hover:text-[#373435]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* High-Contrast Dark Capsule Primary Action Button (matching "+ Add Prescription" in reference) */}
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="liquid-glass-dark group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white hover:brightness-115 active:scale-[0.98] transition-all cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4 text-[#00A870] transition-transform duration-200 group-hover:rotate-90" />
                <span>{props.addActionLabel}</span>
              </button>
            </div>

            {/* 3-Column x 2-Row Clinical Card Grid */}
            {filteredItems.length === 0 ? (
              <div className="py-16 text-center space-y-3 rounded-3xl bg-[#F5F7F6]/80 border border-slate-200/60">
                <SearchX className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-sm font-bold text-[#373435]">No matching records found</p>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Try clearing your search query or switching the status tab above.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveTab("all");
                  }}
                  className="liquid-btn-glass px-4 py-2 rounded-full text-xs font-semibold text-[#009966] cursor-pointer"
                >
                  <span className="relative z-10">Reset filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredItems.map((item, idx) => (
                  <DashboardItemCard
                    key={item.id}
                    item={item}
                    index={idx}
                    onInspect={setInspectedItem}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Quick-Entry Modal */}
      <DashboardAddModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        meta={props.addModalMeta}
        onAdd={handleAddItem}
      />

      {/* Item Detail & Status Toggle Modal */}
      <DashboardDetailModal
        item={inspectedItem}
        onClose={() => setInspectedItem(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
