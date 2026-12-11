"use client";

import React from "react";

interface SocialAuthButtonsProps {
  onGoogleClick?: () => void;
  onAppleClick?: () => void;
  rolePrefix?: string;
}

export function SocialAuthButtons({
  onGoogleClick,
  onAppleClick,
  rolePrefix = "Sign in",
}: SocialAuthButtonsProps) {
  return (
    <div className="w-full space-y-2.5">
      {/* Google Apple-Liquid-Glass Lens Button */}
      <button
        type="button"
        onClick={onGoogleClick}
        className="liquid-btn-glass w-full text-[#373435] text-sm font-semibold py-3 px-5 rounded-full flex items-center justify-center gap-3 cursor-pointer"
      >
        <span className="relative z-10 flex items-center justify-center gap-3">
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>{rolePrefix} with Google</span>
        </span>
      </button>

      {/* Apple SSO Liquid-Glass Lens Button */}
      <button
        type="button"
        onClick={onAppleClick}
        className="liquid-btn-glass w-full text-[#373435] text-sm font-semibold py-3 px-5 rounded-full flex items-center justify-center gap-3 cursor-pointer"
      >
        <span className="relative z-10 flex items-center justify-center gap-3">
          <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
          </svg>
          <span>{rolePrefix} with Apple</span>
        </span>
      </button>

      {/* Refracting Liquid Glass OR Divider */}
      <div className="relative py-2 flex items-center justify-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
        <span className="apple-liquid-card relative px-3.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-600">
          OR
        </span>
      </div>
    </div>
  );
}
