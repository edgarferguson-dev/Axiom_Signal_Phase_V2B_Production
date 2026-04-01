"use client";

type LogoProps = {
  size?: number;
  variant?: "light" | "dark";
};

export function Logo({ size = 32, variant = "light" }: LogoProps) {
  const accentColor = "#4DA3FF";
  const strokeColor = variant === "light" ? "#ffffff" : "#0F141B";

  return (
    <div style={{ width: size, height: size }} className="relative shrink-0">
      <div
        className="absolute inset-0 rounded-full opacity-25 blur-md"
        style={{ background: `radial-gradient(circle, ${accentColor}, #1C2430)` }}
      />
      <svg
        viewBox="0 0 24 24"
        className="relative z-10 h-full w-full"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Signal tower shape */}
        <path
          d="M12 20V10"
          stroke={strokeColor}
          strokeWidth={2}
        />
        <path
          d="M5 20L12 4L19 20"
          stroke={strokeColor}
          strokeWidth={1.75}
          opacity={0.5}
        />
        {/* Accent crossbar */}
        <path
          d="M8.5 14h7"
          stroke={accentColor}
          strokeWidth={2.5}
        />
        {/* Accent dot at apex */}
        <circle cx="12" cy="4" r="1.25" fill={accentColor} />
      </svg>
    </div>
  );
}
