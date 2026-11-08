"use client";

import React from "react";

interface AuthButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
}

export function AuthButton({
  children,
  isLoading = false,
  className = "",
  disabled,
  ...props
}: AuthButtonProps) {
  return (
    <button
      disabled={isLoading || disabled}
      className={`relative group w-full bg-gradient-to-b from-[#00A870] via-[#009966] to-[#007A52] hover:from-[#00B87A] hover:to-[#008559] text-white text-sm font-semibold py-3.5 px-6 rounded-full border border-white/20 shadow-[0_12px_24px_-6px_rgba(0,153,102,0.45),_inset_0_1px_1px_rgba(255,255,255,0.45)] hover:shadow-[0_16px_32px_-4px_rgba(0,153,102,0.55),_inset_0_1px_2px_rgba(255,255,255,0.55)] active:scale-[0.985] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed overflow-hidden ${className}`}
      {...props}
    >
      {/* Glossy top specular reflection band */}
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none rounded-t-full" />

      {isLoading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span className="relative z-10">Processing...</span>
        </>
      ) : (
        <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-xs">
          {children}
        </span>
      )}
    </button>
  );
}
