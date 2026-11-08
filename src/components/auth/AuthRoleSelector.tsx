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
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 py-1 text-sm font-medium text-slate-700">
      {options.map((option) => {
        const isSelected = selectedRole === option.id;
        return (
          <label
            key={option.id}
            onClick={() => onChange(option.id)}
            className="flex items-center gap-1.5 sm:gap-2 cursor-pointer select-none group"
          >
            <div
              className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                isSelected
                  ? "border-[#1E4D38] bg-white ring-2 ring-[#1E4D38]/20"
                  : "border-slate-300 group-hover:border-slate-400 bg-white"
              }`}
            >
              {isSelected && (
                <div className="w-2 h-2 rounded-full bg-[#1E4D38]" />
              )}
            </div>
            <span
              className={`text-xs sm:text-[13px] ${
                isSelected ? "text-slate-900 font-semibold" : "text-slate-600"
              }`}
            >
              {option.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}
