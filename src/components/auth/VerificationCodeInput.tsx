"use client";

import React, { useRef } from "react";

interface VerificationCodeInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

export function VerificationCodeInput({
  length = 6,
  value,
  onChange,
  error,
  disabled = false,
}: VerificationCodeInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Split value into array of characters of length 6
  const chars = Array.from({ length }, (_, i) => value[i] || "");

  const handleInputChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    // Allow digits and letters (alphanumeric)
    const filtered = rawVal.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

    if (!filtered) {
      // User deleted character
      const next = [...chars];
      next[index] = "";
      onChange(next.join(""));
      return;
    }

    // Take the last character entered
    const char = filtered[filtered.length - 1];
    const next = [...chars];
    next[index] = char;
    const combined = next.join("");
    onChange(combined);

    // Auto advance focus to the next input box
    if (index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (!chars[index] && index > 0) {
        // If current box is empty, move back and clear previous
        const next = [...chars];
        next[index - 1] = "";
        onChange(next.join(""));
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    if (!pasted) return;

    const trimmed = pasted.slice(0, length);
    onChange(trimmed);

    // Focus on the next empty index or last
    const nextFocusIndex = Math.min(trimmed.length, length - 1);
    inputRefs.current[nextFocusIndex]?.focus();
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        {Array.from({ length }).map((_, index) => {
          const isFilled = Boolean(chars[index]);
          return (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="text"
              autoCapitalize="characters"
              autoComplete="one-time-code"
              maxLength={2}
              value={chars[index]}
              disabled={disabled}
              onChange={(e) => handleInputChange(index, e)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              className={`w-11 h-14 sm:w-12 sm:h-16 text-center font-mono text-xl sm:text-2xl font-bold rounded-2xl bg-white border shadow-2xs transition-all outline-none ${
                error
                  ? "border-rose-400 ring-2 ring-rose-200 text-rose-700"
                  : isFilled
                  ? "border-[#1E4D38] text-slate-900 bg-white ring-1 ring-[#1E4D38]/20"
                  : "border-slate-200 text-slate-800 hover:border-slate-300"
              } focus:border-[#1E4D38] focus:ring-2 focus:ring-[#1E4D38]/20 disabled:opacity-50`}
            />
          );
        })}
      </div>
      {error && <p className="text-xs text-rose-600 text-center">{error}</p>}
    </div>
  );
}
