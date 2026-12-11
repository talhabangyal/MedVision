import React from "react";

interface LiquidMeshBackdropProps {
  variant?: "default" | "auth" | "dashboard";
}

export function LiquidMeshBackdrop({ variant = "default" }: LiquidMeshBackdropProps) {
  if (variant === "auth") {
    return (
      <div
        className="fixed inset-0 pointer-events-none overflow-hidden z-0"
        style={{ contain: "strict" }}
        aria-hidden="true"
      >
        {/* Vivid multi-stop chromatic mesh for true Apple Liquid Glass optical refraction */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(520px circle at 16% 18%, rgba(0, 168, 112, 0.30) 0%, rgba(0, 153, 102, 0.10) 45%, transparent 72%),
              radial-gradient(480px circle at 84% 20%, rgba(0, 153, 102, 0.26) 0%, transparent 70%),
              radial-gradient(460px circle at 76% 82%, rgba(237, 50, 55, 0.20) 0%, transparent 68%),
              radial-gradient(520px circle at 24% 86%, rgba(0, 184, 122, 0.22) 0%, transparent 70%),
              radial-gradient(380px circle at 52% 48%, rgba(255, 255, 255, 0.85) 0%, transparent 65%),
              linear-gradient(135deg, #E4F2EC 0%, #F4F8F6 48%, #DFECE6 100%)
            `,
          }}
        />
      </div>
    );
  }

  const emeraldAlpha = variant === "dashboard" ? "0.10" : "0.11";
  const crimsonAlpha = "0.055";

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      style={{ contain: "strict" }}
      aria-hidden="true"
    >
      {/* Single GPU-composited multi-radial gradient layer (zero Gaussian filter / zero blend-mode readback) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(620px circle at 8% 6%, rgba(0, 153, 102, ${emeraldAlpha}) 0%, transparent 70%),
            radial-gradient(640px circle at 92% 28%, rgba(0, 168, 112, 0.09) 0%, transparent 70%),
            radial-gradient(560px circle at 28% 72%, rgba(237, 50, 55, ${crimsonAlpha}) 0%, transparent 70%),
            radial-gradient(600px circle at 76% 94%, rgba(0, 168, 112, 0.08) 0%, transparent 70%),
            radial-gradient(120% 100% at 50% 0%, #FFFFFF 0%, #F2F6F4 48%, #DCEBE3 100%)
          `,
        }}
      />
    </div>
  );
}
