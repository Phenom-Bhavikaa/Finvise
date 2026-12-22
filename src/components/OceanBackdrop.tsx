import React from "react";

const AMBIENT_BUBBLES = [
  { left: "6%", size: 9, duration: "19s", delay: "0s" },
  { left: "18%", size: 5, duration: "15s", delay: "2.5s" },
  { left: "31%", size: 12, duration: "24s", delay: "5s" },
  { left: "48%", size: 6, duration: "17s", delay: "1.2s" },
  { left: "64%", size: 10, duration: "22s", delay: "4s" },
  { left: "79%", size: 6, duration: "16s", delay: "6.5s" },
  { left: "92%", size: 8, duration: "20s", delay: "3.2s" },
];

export function OceanBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "radial-gradient(120% 70% at 50% 0%, rgba(79, 209, 197, 0.14) 0%, rgba(14, 58, 102, 0.38) 42%, rgba(6, 20, 46, 0) 78%), linear-gradient(180deg, #0b2d52 0%, #082040 48%, #06142e 100%)",
      }}
    >
      {/* Quiet rising bubbles */}
      {AMBIENT_BUBBLES.map((b, i) => (
        <span
          key={i}
          className="animate-bubble absolute -bottom-8 rounded-full border border-foam/30 bg-aqua/10"
          style={
            {
              left: b.left,
              width: `${b.size}px`,
              height: `${b.size}px`,
              "--bubble-duration": b.duration,
              "--bubble-delay": b.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Subtle deep-sea ridge silhouette */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-28 w-full opacity-35 sm:h-40"
      >
        <path
          fill="#06142E"
          d="M0,104 C220,148 440,56 720,102 C1000,148 1220,62 1440,94 L1440,160 L0,160 Z"
        />
      </svg>
    </div>
  );
}
