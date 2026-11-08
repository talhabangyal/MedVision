"use client";

import React from "react";

export interface RoleOption {
  id: string;
  label: string;
}

interface AuthRoleSelectorProps {
  options?: RoleOption[];
  selectedRole: string;
  onChange: (roleId: string) => void;
}

export function AuthRoleSelector({
  options = [
    { id: "radiologist", label: "As a Clinician / Radiologist" },
    { id: "researcher", label: "As a Medical Researcher" },
  ],
  selectedRole,
  onChange,
}: AuthRoleSelectorProps) {
  return (
    <div className="flex items-center justify-center gap-6 py-1 text-sm font-medium text-slate-700">
      {options.map((option) => {
        const isSelected = selectedRole === option.id;
        return (
          <label
            key={option.id}
            onClick={() => onChange(option.id)}
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <div
              className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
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
              className={`text-xs sm:text-sm ${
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
