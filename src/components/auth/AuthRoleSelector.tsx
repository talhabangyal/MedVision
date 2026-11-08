"use client";

import React from "react";

export interface RoleOption {
  id: string;
  label: string;
}

export const DEFAULT_AUTH_ROLES: RoleOption[] = [
  { id: "admin", label: "Admin" },
  { id: "patient", label: "Patient" },
  { id: "medical_officer", label: "Medical Officer" },
];

interface AuthRoleSelectorProps {
  options?: RoleOption[];
  selectedRole: string;
  onChange: (roleId: string) => void;
}

export function AuthRoleSelector({
  options = DEFAULT_AUTH_ROLES,
  selectedRole,
  onChange,
}: AuthRoleSelectorProps) {
  return (
    <div className="w-full flex items-center justify-center p-1 rounded-full bg-slate-900/[0.05] border border-white/70 backdrop-blur-md shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] gap-1">
      {options.map((option) => {
        const isSelected = selectedRole === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`flex-1 min-w-0 py-2 px-2.5 sm:px-3.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer text-center truncate select-none ${
              isSelected
                ? "bg-white/95 text-[#009966] shadow-[0_4px_12px_rgba(0,153,102,0.12),_inset_0_1px_1px_rgba(255,255,255,1)] border border-white/80"
                : "text-slate-600 hover:text-[#373435] hover:bg-white/40"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
