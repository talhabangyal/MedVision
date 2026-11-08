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
      {/* Google Liquid Glass Pill */}
      <button
        type="button"
        onClick={onGoogleClick}
        className="w-full bg-white/70 hover:bg-white/90 active:scale-[0.99] text-slate-800 text-sm font-medium py-3 px-5 rounded-full border border-white/80 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.03),_inset_0_1px_1px_rgba(255,255,255,0.95)] flex items-center justify-center gap-3 transition-all duration-200 cursor-pointer"
      >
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
        <span className="font-medium">{rolePrefix} with Google</span>
      </button>

      {/* Apple Liquid Glass Pill */}
      <button
        type="button"
        onClick={onAppleClick}
        className="w-full bg-white/70 hover:bg-white/90 active:scale-[0.99] text-slate-800 text-sm font-medium py-3 px-5 rounded-full border border-white/80 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.03),_inset_0_1px_1px_rgba(255,255,255,0.95)] flex items-center justify-center gap-3 transition-all duration-200 cursor-pointer"
      >
        <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 170 170">
          <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.67-7.81-11.96-14.31-7.08-10.74-12.8-23.87-17.15-39.38-4.35-15.52-6.52-29.47-6.52-41.86 0-14.43 3.65-26.4 10.96-35.91 7.31-9.51 16.48-14.36 27.5-14.57 4.9.11 10.23 1.34 16 3.71 5.76 2.37 9.5 3.62 11.22 3.77 2.12-.27 6.07-1.6 11.85-4 5.77-2.4 10.89-3.52 15.35-3.35 8.79.43 16.29 3.4 22.5 8.91 6.2 5.51 10.55 12.35 13.04 20.52-7.84 4.74-13.17 11.04-15.98 18.91-2.81 7.87-3.18 16.03-1.12 24.49 2.06 8.46 6.13 15.3 12.22 20.52 6.09 5.22 13.06 8.41 20.91 9.58-1.96 5.88-4.35 11.75-7.18 17.62zM119.22 31.84c0-7.72 2.76-15.02 8.27-21.9 5.51-6.88 12.44-11.45 20.79-13.71.65 1.52.98 3.15.98 4.89 0 7.72-2.82 15.08-8.47 22.09-5.65 7-12.63 11.53-20.94 13.57-.22-1.74-.63-3.39-.63-4.94z" />
        </svg>
        <span className="font-medium">{rolePrefix} with Apple</span>
      </button>

      {/* Refined Glass OR Divider */}
      <div className="relative py-2 flex items-center justify-center">
        <div className="w-full border-t border-slate-300/60" />
        <span className="absolute bg-white/70 backdrop-blur-md px-3 py-0.5 rounded-full border border-white/80 text-[10px] font-semibold uppercase tracking-wider text-slate-500 shadow-2xs">
          OR
        </span>
      </div>
    </div>
  );
}
