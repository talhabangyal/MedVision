import React from "react";

export type DashboardRole = "patient" | "doctor" | "admin";

export type CardStatus = "active" | "paused" | "completed";

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
}

export interface DashboardStatItem {
  id: string;
  label: string;
  icon: React.ElementType;
  value: string;
  unit?: string;
  metaText: string;
  metaHighlight?: string;
  metaTone?: "positive" | "neutral" | "warning" | "critical";
}

export interface WorkspaceItem {
  id: string;
  title: string;
  subtitle: string;
  status: CardStatus;
  hasWarningAlert?: boolean;
  warningTooltip?: string;
  iconTone: "emerald" | "amber" | "crimson" | "indigo" | "teal" | "slate";
  icon: React.ElementType;
  leftMetric: string;
  rightMetric: string;
  progressPct: number;
  progressTone: "emerald" | "amber" | "crimson";
  metaCol1Label: string;
  metaCol1Value: string;
  metaCol2Label: string;
  metaCol2Value: string;
  notes?: string;
}

export interface NotificationAlertItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread?: boolean;
}

export interface ClinicalDashboardProps {
  role: DashboardRole;
  user: {
    name: string;
    handle: string;
    roleLabel: string;
    avatarUrl: string;
  };
  searchPlaceholder: string;
  sidebarItems: SidebarNavItem[];
  defaultActiveSidebarId: string;
  stats: DashboardStatItem[];
  addActionLabel: string;
  addModalMeta: {
    heading: string;
    titleLabel: string;
    titlePlaceholder: string;
    subtitleLabel: string;
    subtitlePlaceholder: string;
    col1Label: string;
    col1Placeholder: string;
    col2Label: string;
    col2Placeholder: string;
    leftMetricPlaceholder: string;
    rightMetricPlaceholder: string;
  };
  notifications: NotificationAlertItem[];
  initialItems: WorkspaceItem[];
}
