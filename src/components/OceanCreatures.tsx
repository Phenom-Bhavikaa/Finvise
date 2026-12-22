import React from "react";
import type { Category } from "@/lib/types";

export function FishOne({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 30" fill="none" className={className} aria-hidden="true">
      {/* Tail fin */}
      <g className="animate-fish-tail">
        <path
          d="M15 15 L3 6.5 C6.2 12 6.2 18 3 23.5 L15 15 Z"
          fill="#4FD1C5"
          fillOpacity="0.9"
        />
        <path
          d="M12.5 15 L5.5 9.8 M12.5 15 L5.5 20.2"
          stroke="#E6F7FF"
          strokeOpacity="0.5"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </g>
      {/* Dorsal fin */}
      <path
        d="M23 7.8 C27 2.2 35.5 2.4 38.5 8.5"
        fill="#4FD1C5"
        fillOpacity="0.45"
        stroke="#E6F7FF"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Lower fin */}
      <path
        d="M25 22.2 C27.5 26 32.5 26.2 34.5 22.4"
        fill="#4FD1C5"
        fillOpacity="0.42"
      />
      {/* Body */}
      <ellipse cx="32" cy="15" rx="16.5" ry="8.8" fill="url(#fishOneGrad)" />
      {/* Stripes */}
      <path
        d="M26 7.4 C28.2 12 28.2 18 26 22.6"
        stroke="#E6F7FF"
        strokeOpacity="0.55"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M32.5 6.8 C34.2 12 34.2 18 32.5 23.2"
        stroke="#0E3A66"
        strokeOpacity="0.32"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Belly shimmer */}
      <path
        d="M22 18.8 C28.5 22 37.5 21.8 43.2 18.2"
        stroke="#E6F7FF"
        strokeOpacity="0.5"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Side pectoral fin */}
      <path
        d="M31 15.8 C28 17.5 27.5 19.6 29.5 20.6 C31.8 20 33.4 18.2 34 16"
        fill="#E6F7FF"
        fillOpacity="0.4"
      />
      {/* Eye */}
      <circle cx="41.5" cy="13" r="2.2" fill="#06142E" />
      <circle cx="42.2" cy="12.2" r="0.7" fill="#E6F7FF" />
      {/* Smile */}
      <path
        d="M46.2 16.5 C45 17.4 43.6 17.4 42.6 16.8"
        stroke="#06142E"
        strokeOpacity="0.55"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="fishOneGrad" x1="16" y1="6" x2="49" y2="23" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0E3A66" />
          <stop offset="0.48" stopColor="#4FD1C5" />
          <stop offset="1" stopColor="#E6F7FF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FishTwo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 46 24" fill="none" className={className} aria-hidden="true">
      {/* Tail */}
      <g className="animate-fish-tail">
        <path
          d="M12.5 12 L2.5 5.8 C5 9.8 5 14.2 2.5 18.2 L12.5 12 Z"
          fill="#E6F7FF"
          fillOpacity="0.78"
        />
      </g>
      {/* Top fin */}
      <path
        d="M21 5.6 C24.5 1.8 30.2 2.2 32.2 6.2"
        fill="#E6F7FF"
        fillOpacity="0.32"
        stroke="#4FD1C5"
        strokeOpacity="0.75"
        strokeWidth="1.1"
      />
      {/* Body */}
      <path
        d="M11 12 C16 5.2 28 3.6 38.5 11.4 C39.6 12 39.6 12.6 38.5 13.2 C28 20.6 16 18.8 11 12 Z"
        fill="url(#fishTwoGrad)"
      />
      {/* Delicate scales arc */}
      <path
        d="M21 9.4 C22.8 11 22.8 13.2 21 14.8 M25.5 8.8 C27.4 10.8 27.4 13.2 25.5 15.2"
        stroke="#06142E"
        strokeOpacity="0.22"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Side fin */}
      <path
        d="M27.5 12.8 C24.8 14.4 24.4 16 26.2 16.8 C28.1 16.2 29.4 14.6 29.8 13"
        fill="#4FD1C5"
        fillOpacity="0.55"
      />
      {/* Eye */}
      <circle cx="33.5" cy="10.7" r="1.7" fill="#06142E" />
      <circle cx="34" cy="10.1" r="0.55" fill="#E6F7FF" />
      <defs>
        <linearGradient id="fishTwoGrad" x1="11" y1="6" x2="39" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4FD1C5" />
          <stop offset="0.55" stopColor="#E6F7FF" />
          <stop offset="1" stopColor="#4FD1C5" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CrabSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 64" fill="none" className={className} aria-hidden="true">
      {/* Jointed legs left */}
      <path
        d="M24 38 L13 36 L6 43 M25 43 L14 44 L8 52 M28 47 L19 51 L15 58"
        stroke="#E6F7FF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.88"
      />
      {/* Jointed legs right */}
      <path
        d="M60 38 L71 36 L78 43 M59 43 L70 44 L76 52 M56 47 L65 51 L69 58"
        stroke="#E6F7FF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.88"
      />
      {/* Left arm + pincer */}
      <path d="M27 32 C19 28 16 22 18 16" stroke="#E6F7FF" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M17 17 C10 15 9 8 15 6 C14 10 17 11 19 8 C23 11 22 17 17 17 Z"
        fill="#4FD1C5"
        stroke="#E6F7FF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Right arm + pincer */}
      <path d="M57 32 C65 28 68 22 66 16" stroke="#E6F7FF" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M67 17 C74 15 75 8 69 6 C70 10 67 11 65 8 C61 11 62 17 67 17 Z"
        fill="#4FD1C5"
        stroke="#E6F7FF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Eye stalks */}
      <path d="M35 28 L33 19 M49 28 L51 19" stroke="#E6F7FF" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="33" cy="18" r="3.4" fill="#E6F7FF" />
      <circle cx="33.5" cy="18" r="1.5" fill="#06142E" />
      <circle cx="51" cy="18" r="3.4" fill="#E6F7FF" />
      <circle cx="50.5" cy="18" r="1.5" fill="#06142E" />
      {/* Scalloped carapace shell */}
      <ellipse cx="42" cy="39" rx="20" ry="13.5" fill="url(#crabShellGrad)" stroke="#E6F7FF" strokeWidth="1.6" />
      <path
        d="M28 34 C34 29 50 29 56 34"
        stroke="#E6F7FF"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M36 42 C39 45 45 45 48 42"
        stroke="#06142E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Subtle dots */}
      <circle cx="31" cy="39" r="1.4" fill="#E6F7FF" fillOpacity="0.5" />
      <circle cx="53" cy="39" r="1.4" fill="#E6F7FF" fillOpacity="0.5" />
      <defs>
        <linearGradient id="crabShellGrad" x1="22" y1="26" x2="62" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6F7FF" />
          <stop offset="0.42" stopColor="#4FD1C5" />
          <stop offset="1" stopColor="#0E3A66" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function OctopusSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 72" fill="none" className={className} aria-hidden="true">
      {/* Curly tentacles */}
      <path
        d="M26 42 C18 44 10 50 12 58 C13 62 18 62 19 58"
        stroke="#4FD1C5"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M33 46 C28 53 23 61 28 65 C31 67 34 64 33 61"
        stroke="#E6F7FF"
        strokeOpacity="0.9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M47 46 C52 53 57 61 52 65 C49 67 46 64 47 61"
        stroke="#E6F7FF"
        strokeOpacity="0.9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M54 42 C62 44 70 50 68 58 C67 62 62 62 61 58"
        stroke="#4FD1C5"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M40 47 C40 55 39 62 42 65 C44 67 47 64 45 61"
        stroke="#4FD1C5"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      {/* Head / mantle */}
      <path
        d="M20 33 C20 15 30 8 40 8 C50 8 60 15 60 33 C60 42 52 47 40 47 C28 47 20 42 20 33 Z"
        fill="url(#octoGrad)"
        stroke="#E6F7FF"
        strokeWidth="1.6"
      />
      {/* Head sheen & freckles */}
      <ellipse cx="32" cy="19" rx="5.5" ry="3" transform="rotate(-24 32 19)" fill="#E6F7FF" fillOpacity="0.38" />
      <circle cx="49" cy="18" r="2.1" fill="#E6F7FF" fillOpacity="0.3" />
      <circle cx="52" cy="24" r="1.4" fill="#E6F7FF" fillOpacity="0.28" />
      {/* Eyes */}
      <circle cx="32.5" cy="33" r="3.4" fill="#06142E" />
      <circle cx="33.5" cy="31.8" r="1.1" fill="#E6F7FF" />
      <circle cx="47.5" cy="33" r="3.4" fill="#06142E" />
      <circle cx="48.5" cy="31.8" r="1.1" fill="#E6F7FF" />
      {/* Gentle smile */}
      <path
        d="M36.5 38.5 C38.5 40.5 41.5 40.5 43.5 38.5"
        stroke="#06142E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Little suction dots */}
      <circle cx="15" cy="54" r="1" fill="#06142E" fillOpacity="0.45" />
      <circle cx="65" cy="54" r="1" fill="#06142E" fillOpacity="0.45" />
      <defs>
        <linearGradient id="octoGrad" x1="22" y1="10" x2="58" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6F7FF" />
          <stop offset="0.46" stopColor="#4FD1C5" />
          <stop offset="1" stopColor="#0E3A66" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function TurtleSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 64" fill="none" className={className} aria-hidden="true">
      {/* Rear flippers */}
      <ellipse cx="26" cy="50" rx="7.5" ry="4" transform="rotate(-36 26 50)" fill="#4FD1C5" fillOpacity="0.72" />
      <ellipse cx="52" cy="50" rx="7.5" ry="4" transform="rotate(36 52 50)" fill="#4FD1C5" fillOpacity="0.72" />
      {/* Front flippers */}
      <path
        d="M27 29 C16 25 8 18 11 13 C15 11 24 19 30 25"
        fill="#4FD1C5"
        stroke="#E6F7FF"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M52 29 C63 25 71 18 68 13 C64 11 55 19 49 25"
        fill="#4FD1C5"
        stroke="#E6F7FF"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Head pointing gently upward */}
      <path
        d="M34 19 C33 10 36 6 39.5 6 C43 6 46 10 45 19"
        fill="#E6F7FF"
        stroke="#4FD1C5"
        strokeWidth="1.4"
      />
      <circle cx="37.2" cy="11.2" r="1.2" fill="#06142E" />
      <circle cx="41.8" cy="11.2" r="1.2" fill="#06142E" />
      {/* Carapace shell */}
      <ellipse cx="39.5" cy="36" rx="17" ry="19.5" fill="url(#turtleShellGrad)" stroke="#E6F7FF" strokeWidth="1.8" />
      {/* Hexagonal shell scutes */}
      <path
        d="M39.5 23 L46 27.5 L46 36 L39.5 40.5 L33 36 L33 27.5 Z"
        stroke="#E6F7FF"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        fill="rgba(6, 20, 46, 0.25)"
      />
      <path
        d="M39.5 16.5 V23 M33 27.5 L24 28 M46 27.5 L55 28 M33 36 L24 41 M46 36 L55 41 M39.5 40.5 V55"
        stroke="#E6F7FF"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <defs>
        <linearGradient id="turtleShellGrad" x1="22" y1="18" x2="57" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4FD1C5" />
          <stop offset="0.58" stopColor="#0E3A66" />
          <stop offset="1" stopColor="#06142E" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SeahorseSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 76" fill="none" className={className} aria-hidden="true">
      {/* Dorsal fin */}
      <path
        d="M23 30 C16 28 14 35 16 40 C19 41 22 39 24 38"
        fill="#E6F7FF"
        fillOpacity="0.42"
        stroke="#4FD1C5"
        strokeWidth="1.2"
      />
      {/* Head + crown + snout + curved body + curled tail */}
      <path
        d="M28 16 C28 10 34 7 39 9 C42 10 43 13 43 15 L52 17 C53.5 17.4 53.5 20.6 52 21 L42 22 C41 26 42 32 41 37 C39.5 44 33 48 30 55 C28 60 30 65 34.5 66 C38 66.8 41 64 40.5 60.5 C40 58 37.2 57.5 36.2 59.5"
        fill="url(#seahorseGrad)"
        stroke="#E6F7FF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Outer spine curve to complete belly silhouette */}
      <path
        d="M28 16 C23 20 22 28 24 35 C25 40 24 46 23 52 C21.5 60 25 69 33 70 C40 71 45 66 44.5 59.5"
        stroke="#E6F7FF"
        strokeOpacity="0.7"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Crown crest */}
      <path
        d="M31 10 L33 6 L36 9 L39 5 L41 10"
        stroke="#4FD1C5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Belly ridges */}
      <path
        d="M27 31 H39 M27 37 H39 M26 43 H36 M26 49 H32"
        stroke="#06142E"
        strokeOpacity="0.32"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Eye */}
      <circle cx="38.2" cy="15.5" r="2.2" fill="#06142E" />
      <circle cx="38.9" cy="14.9" r="0.7" fill="#E6F7FF" />
      <defs>
        <linearGradient id="seahorseGrad" x1="23" y1="8" x2="48" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6F7FF" />
          <stop offset="0.52" stopColor="#4FD1C5" />
          <stop offset="1" stopColor="#0E3A66" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ShellSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 78 66" fill="none" className={className} aria-hidden="true">
      {/* Main scalloped fan */}
      <path
        d="M39 54 C24 54 10 42 10 27 C10 19 16 14 22 15 C24 10 31 9 35 12 C37 8 41 8 43 12 C47 9 54 10 56 15 C62 14 68 19 68 27 C68 42 54 54 39 54 Z"
        fill="url(#shellGrad)"
        stroke="#E6F7FF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Radiating ridges */}
      <path
        d="M39 51 L21 17 M39 51 L30 13 M39 51 V11 M39 51 L48 13 M39 51 L57 17"
        stroke="#06142E"
        strokeOpacity="0.28"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Highlight streaks */}
      <path
        d="M39 48 L26 20 M39 48 L39 14 M39 48 L52 20"
        stroke="#E6F7FF"
        strokeOpacity="0.45"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Hinge base */}
      <path
        d="M27 53 C31 59 47 59 51 53"
        fill="#0E3A66"
        stroke="#E6F7FF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Tiny nestled pearl */}
      <circle cx="39" cy="48" r="4.2" fill="#E6F7FF" />
      <circle cx="37.6" cy="46.6" r="1.2" fill="#4FD1C5" fillOpacity="0.45" />
      <defs>
        <linearGradient id="shellGrad" x1="14" y1="10" x2="64" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6F7FF" />
          <stop offset="0.52" stopColor="#4FD1C5" />
          <stop offset="1" stopColor="#0E3A66" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function LighthouseSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 128" fill="none" className={className} aria-hidden="true">
      {/* Sweeping aqua light beam */}
      <g className="animate-lighthouse-beam" style={{ transformOrigin: "44px 36px" }}>
        <polygon points="44,30 120,4 120,66 44,42" fill="url(#beamGrad)" />
      </g>

      {/* Soft lantern halo */}
      <circle cx="44" cy="36" r="16" fill="#4FD1C5" fillOpacity="0.18" />

      {/* Distant little foam waves */}
      <path
        d="M6 108 C18 103 30 113 42 108 C54 103 66 113 78 108"
        stroke="#4FD1C5"
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Rocky island base */}
      <path
        d="M12 114 C16 98 30 92 44 92 C58 92 72 98 76 114 Z"
        fill="#06142E"
        stroke="#E6F7FF"
        strokeOpacity="0.24"
        strokeWidth="1.5"
      />
      <path
        d="M20 107 C28 101 40 99 54 103"
        stroke="#E6F7FF"
        strokeOpacity="0.16"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Tower body */}
      <path
        d="M32 95 L37 44 H51 L56 95 Z"
        fill="url(#towerGrad)"
        stroke="#E6F7FF"
        strokeOpacity="0.7"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Ocean stripes on lighthouse */}
      <path d="M35.5 60 H52.5 L53.4 70 H34.6 Z" fill="#0E3A66" fillOpacity="0.88" />
      <path d="M33.6 80 H54.4 L55.4 90 H32.6 Z" fill="#0E3A66" fillOpacity="0.88" />

      {/* Little arched door & window */}
      <path d="M41 95 V88 C41 85.5 47 85.5 47 88 V95" fill="#06142E" />
      <rect x="41.5" y="64" width="5" height="7" rx="2.5" fill="#4FD1C5" fillOpacity="0.8" />

      {/* Gallery balcony */}
      <rect x="33" y="42" width="22" height="3.5" rx="1.5" fill="#E6F7FF" />
      <path d="M35 42 V38 H53 V42" stroke="#E6F7FF" strokeOpacity="0.65" strokeWidth="1.2" />

      {/* Lantern room */}
      <rect x="38" y="30" width="12" height="12" rx="2" fill="#E6F7FF" />
      <rect x="40" y="32" width="8" height="8" rx="1.5" fill="#4FD1C5" />

      {/* Roof dome */}
      <path
        d="M35 30 C35 23 40 20 44 20 C48 20 53 23 53 30 Z"
        fill="#0E3A66"
        stroke="#E6F7FF"
        strokeOpacity="0.7"
        strokeWidth="1.4"
      />
      <circle cx="44" cy="18.5" r="2.2" fill="#E6F7FF" />

      <defs>
        <linearGradient id="beamGrad" x1="44" y1="36" x2="120" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6F7FF" stopOpacity="0.72" />
          <stop offset="35%" stopColor="#4FD1C5" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#4FD1C5" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="towerGrad" x1="34" y1="44" x2="54" y2="95" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E6F7FF" />
          <stop offset="1" stopColor="#BFDDF0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CategoryCreature({
  category,
  className = "",
}: {
  category: Category;
  className?: string;
}) {
  switch (category) {
    case "Snacking":
      return <CrabSvg className={className} />;
    case "Meals":
      return <OctopusSvg className={className} />;
    case "Outing":
      return <TurtleSvg className={className} />;
    case "Personal care":
      return <SeahorseSvg className={className} />;
    case "Other":
      return <ShellSvg className={className} />;
  }
}

