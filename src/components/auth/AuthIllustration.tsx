"use client";

import React from "react";

export function MedicalAuthIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto flex items-end justify-center select-none pointer-events-none">
      <svg
        viewBox="0 0 540 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-sm"
      >
        {/* Soft background glow accents */}
        <circle cx="280" cy="220" r="160" fill="#E8F1EC" fillOpacity="0.4" />
        <circle cx="420" cy="180" r="100" fill="#FDF0E6" fillOpacity="0.5" />

        {/* Hospital Center Tower / Laboratory (Main architectural element) */}
        <path
          d="M 190 420 L 190 120 L 290 80 L 290 420 Z"
          fill="#FAFBF7"
          stroke="#373435"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Tower roof angled accent */}
        <path
          d="M 290 80 L 325 105 L 325 420 L 290 420 Z"
          fill="#E8F0EA"
          stroke="#373435"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Vertical Medical Sensor Windows */}
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={`win-center-${i}`}>
            <rect
              x="215"
              y={140 + i * 32}
              width="8"
              height="20"
              rx="3"
              fill="#D4E4DC"
              stroke="#373435"
              strokeWidth="2"
            />
            <rect
              x="240"
              y={140 + i * 32}
              width="8"
              height="20"
              rx="3"
              fill="#D4E4DC"
              stroke="#373435"
              strokeWidth="2"
            />
            <rect
              x="265"
              y={140 + i * 32}
              width="8"
              height="20"
              rx="3"
              fill="#D4E4DC"
              stroke="#373435"
              strokeWidth="2"
            />
          </g>
        ))}

        {/* Tall Diagnostic Radiology Pavilion (Right building) */}
        <path
          d="M 330 420 L 330 70 L 415 110 L 415 420 Z"
          fill="#FFFBF5"
          stroke="#373435"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <path
          d="M 415 110 L 450 135 L 450 420 L 415 420 Z"
          fill="#FDEFE7"
          stroke="#373435"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Vertical Imaging data streaks (matches yellow/salmon bands in reference) */}
        <path
          d="M 355 125 L 372 133 L 372 400 L 355 400 Z"
          fill="#FBE4D2"
          stroke="#373435"
          strokeWidth="2"
        />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect
            key={`win-right-${i}`}
            x="385"
            y={150 + i * 28}
            width="10"
            height="16"
            rx="2"
            fill="#CFE6DE"
            stroke="#373435"
            strokeWidth="2"
          />
        ))}

        {/* Modern Medical Imaging Center Wing (Left building) */}
        <path
          d="M 90 420 L 90 220 L 180 170 L 180 420 Z"
          fill="#F3F8F5"
          stroke="#373435"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Diagonal Louver pattern on the left building (matches reference image diagonal lines) */}
        {Array.from({ length: 7 }).map((_, i) => (
          <line
            key={`louver-${i}`}
            x1="105"
            y1={240 + i * 22}
            x2="165"
            y2={210 + i * 22}
            stroke="#373435"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}

        {/* Forward Research Lab Building with Coral / Peach Facade (matches bottom salmon roof) */}
        <path
          d="M 270 420 L 270 295 L 330 265 L 330 420 Z"
          fill="#FAD4C0"
          stroke="#373435"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Horizontal slatted blinds on coral block */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line
            key={`coral-slat-${i}`}
            x1="282"
            y1={305 + i * 16}
            x2="318"
            y2={290 + i * 16}
            stroke="#373435"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}

        {/* Far Left MRI Scanning Bay */}
        <path
          d="M 25 420 L 25 270 L 85 240 L 85 420 Z"
          fill="#E3EFF7"
          stroke="#373435"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {Array.from({ length: 5 }).map((_, i) => (
          <line
            key={`far-left-${i}`}
            x1="38"
            y1={290 + i * 22}
            x2="72"
            y2={270 + i * 22}
            stroke="#373435"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}

        {/* Far Right Diagnostic Block */}
        <path
          d="M 455 420 L 455 190 L 515 220 L 515 420 Z"
          fill="#EAF2ED"
          stroke="#373435"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Medical Imaging Cross / Scan Nodes floating gently */}
        <g transform="translate(140, 90)">
          <circle cx="20" cy="20" r="16" fill="#ED3237" />
          <path
            d="M 20 12 L 20 28 M 12 20 L 28 20"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Stylized Rounded Foliage / Clinic Greenery (identical aesthetic to reference trees) */}
        <g>
          {/* Left Tree */}
          <path
            d="M 125 420 L 125 365"
            stroke="#373435"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx="125"
            cy="345"
            r="26"
            fill="#FFFFFF"
            stroke="#373435"
            strokeWidth="3"
          />
          <path
            d="M 125 330 L 125 360 M 115 340 L 125 348 L 135 340"
            stroke="#373435"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Right Trees */}
          <path
            d="M 460 420 L 460 350"
            stroke="#373435"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx="460"
            cy="330"
            r="30"
            fill="#FFFFFF"
            stroke="#373435"
            strokeWidth="3"
          />
          <path
            d="M 460 312 L 460 348 M 450 324 L 460 334 L 470 324"
            stroke="#373435"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Small Bush */}
          <circle
            cx="505"
            cy="365"
            r="22"
            fill="#FFFFFF"
            stroke="#373435"
            strokeWidth="3"
          />
          <path
            d="M 505 352 L 505 378 M 497 360 L 505 368 L 513 360"
            stroke="#373435"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Base ground line */}
        <line
          x1="10"
          y1="418"
          x2="530"
          y2="418"
          stroke="#373435"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
