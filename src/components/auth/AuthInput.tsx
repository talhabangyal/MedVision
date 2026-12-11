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
        <div className="flex items-center justify-between text-xs font-semibold px-1.5">
          <label className="text-[#373435]">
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
            <div className="absolute inset-y-0 left-4 flex items-center justify-center pointer-events-none text-slate-700 group-focus-within:text-[#009966] transition-colors z-10">
              {leftIcon}
            </div>
          )}

          {/* Apple Liquid Glass Convex Capsule Input */}
          <input
            ref={ref}
            type={resolvedType}
            className={`apple-liquid-input w-full text-[#373435] text-sm rounded-full py-3.5 ${
              error
                ? "!border-[#ED3237] !ring-2 !ring-[#ED3237]/20 !bg-rose-50/65"
                : ""
            } ${leftIcon ? "pl-11" : "pl-5"} ${
              isPassword ? "pr-12" : "pr-5"
            } placeholder:text-slate-500/80 ${className}`}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-2.5 my-auto h-8 w-8 flex items-center justify-center text-slate-500 hover:text-[#009966] transition-all rounded-full hover:bg-white/65 border border-transparent hover:border-white/80 cursor-pointer z-10"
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
