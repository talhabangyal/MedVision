"use client";

import { useSyncExternalStore } from "react";

function subscribeToYearChange(onStoreChange: () => void) {
  const now = new Date();
  const nextYear = new Date(now.getFullYear() + 1, 0, 1);
  const timeoutId = setTimeout(onStoreChange, nextYear.getTime() - now.getTime());

  return () => clearTimeout(timeoutId);
}

function getCurrentYear() {
  return new Date().getFullYear();
}

function getServerYear() {
  return "";
}

export function useCurrentYear() {
  return useSyncExternalStore<number | string>(
    subscribeToYearChange,
    getCurrentYear,
    getServerYear,
  );
}
