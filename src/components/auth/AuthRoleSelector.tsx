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
    <div className="apple-liquid-recessed w-full flex items-center justify-center p-1.5 rounded-full gap-1">
      {options.map((option) => {
        const isSelected = selectedRole === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`relative overflow-hidden flex-1 min-w-0 py-2 px-2.5 sm:px-3.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-250 cursor-pointer text-center truncate select-none ${
              isSelected
                ? "bg-gradient-to-b from-white/92 to-white/68 backdrop-blur-xl text-[#007A52] border border-white/95 shadow-[0_6px_18px_-4px_rgba(0,153,102,0.24),_inset_0_1.5px_1.5px_rgba(255,255,255,1),_inset_0_-2px_5px_rgba(0,153,102,0.12)] scale-[1.01]"
                : "text-slate-600 hover:text-[#373435] hover:bg-white/35 border border-transparent active:scale-[0.98]"
            }`}
          >
            {isSelected && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/65 to-transparent"
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
