"use client";

import React, { useState, forwardRef } from "react";
import { Eye, EyeOff } from "lucide-react";

export interface AuthInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
  leftIcon?: React.ReactNode;
  rightLink?: {
    text: string;
    href: string;
  };
  error?: string;
}

export const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  (
    {
      label,
      required = false,
      leftIcon,
      rightLink,
      type = "text",
      error,
      className = "",
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";
    const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

    return (
      <div className="w-full space-y-1.5 text-left">
        <div className="flex items-center justify-between text-xs font-semibold px-1">
          <label className="text-[#373435] drop-shadow-2xs">
            {label} {required && <span className="text-[#ED3237] font-bold">*</span>}
          </label>
          {rightLink && (
            <a
              href={rightLink.href}
              className="text-[#009966] hover:text-[#007A52] font-semibold hover:underline transition-colors"
            >
              {rightLink.text}
            </a>
          )}
        </div>

        <div className="relative flex items-center group">
          {leftIcon && (
            <div className="absolute inset-y-0 left-4 flex items-center justify-center pointer-events-none text-slate-400 group-focus-within:text-[#009966] transition-colors">
              {leftIcon}
            </div>
          )}

          {/* Apple Liquid Glass Input Pill */}
          <input
            ref={ref}
            type={resolvedType}
            className={`w-full bg-white/70 hover:bg-white/85 focus:bg-white/95 text-[#373435] text-sm rounded-full py-3.5 border backdrop-blur-md transition-all duration-200 ${
              error
                ? "border-[#ED3237] ring-2 ring-[#ED3237]/20 bg-rose-50/50"
                : "border-white/80 focus:border-[#009966]/60 focus:ring-4 focus:ring-[#009966]/15"
            } ${leftIcon ? "pl-11" : "pl-5"} ${
              isPassword ? "pr-12" : "pr-5"
            } placeholder:text-slate-400 shadow-[0_2px_10px_rgba(0,0,0,0.03),_inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_16px_rgba(0,153,102,0.1),_inset_0_1px_2px_rgba(255,255,255,1)] outline-none ${className}`}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-3.5 my-auto h-8 w-8 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors rounded-full hover:bg-slate-100/60"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-[18px] h-[18px]" strokeWidth={1.8} />
              ) : (
                <Eye className="w-[18px] h-[18px]" strokeWidth={1.8} />
              )}
            </button>
          )}
        </div>

        {error && <p className="text-xs text-[#ED3237] pl-3 font-medium">{error}</p>}
      </div>
    );
  }
);

AuthInput.displayName = "AuthInput";
