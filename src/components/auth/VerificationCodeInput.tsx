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
      const next = [...chars];
      next[index] = "";
      onChange(next.join(""));
      return;
    }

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

    const nextFocusIndex = Math.min(trimmed.length, length - 1);
    inputRefs.current[nextFocusIndex]?.focus();
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between gap-2 sm:gap-2.5">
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
              className={`apple-liquid-input w-11 h-14 sm:w-12 sm:h-16 text-center font-mono text-xl sm:text-2xl font-bold rounded-2xl transition-all duration-200 outline-none ${
                error
                  ? "!border-[#ED3237] !ring-2 !ring-[#ED3237]/20 text-[#ED3237] !bg-rose-50/65"
                  : isFilled
                  ? "!border-[#009966]/70 text-[#373435] !bg-white/85 ring-2 ring-[#009966]/20 shadow-[0_8px_22px_-4px_rgba(0,153,102,0.22),_inset_0_1.5px_2px_rgba(255,255,255,1),_inset_0_-2px_5px_rgba(0,153,102,0.14)] -translate-y-0.5"
                  : "text-slate-800"
              } disabled:opacity-50`}
            />
          );
        })}
      </div>
      {error && <p className="text-xs text-[#ED3237] text-center font-medium">{error}</p>}
    </div>
  );
}
