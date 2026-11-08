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
        <div className="flex items-center justify-between text-xs font-semibold">
          <label className="text-slate-800">
            {label} {required && <span className="text-emerald-700">*</span>}
          </label>
          {rightLink && (
            <a
              href={rightLink.href}
              className="text-emerald-800 hover:text-emerald-950 font-medium hover:underline transition-colors"
            >
              {rightLink.text}
            </a>
          )}
        </div>

        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-4 text-slate-400 pointer-events-none flex items-center justify-center">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            type={resolvedType}
            className={`w-full bg-white text-slate-900 text-sm rounded-full py-3.5 border ${
              error ? "border-rose-400 ring-1 ring-rose-300" : "border-slate-200/90"
            } ${leftIcon ? "pl-11" : "pl-5"} ${
              isPassword ? "pr-12" : "pr-5"
            } placeholder:text-slate-400 focus:outline-none focus:border-[#1E4D38] focus:ring-2 focus:ring-[#1E4D38]/15 transition-all shadow-xs ${className}`}
            {...props}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 text-slate-400 hover:text-slate-600 transition-colors p-1"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          )}
        </div>

        {error && <p className="text-xs text-rose-600 pl-3">{error}</p>}
      </div>
    );
  }
);

AuthInput.displayName = "AuthInput";
