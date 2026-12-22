"use client";

import React, { useState } from "react";
import { AnimatedNumber } from "./AnimatedNumber";
import { FishOne, FishTwo } from "./OceanCreatures";
import { formatCurrency } from "@/lib/format";

interface BalanceCardProps {
  currentBalance: number;
  startingBalance: number;
  totalSpent: number;
}

const PORTHOLE_BUBBLES = [
  { left: "16%", size: 8, duration: "5.8s", delay: "0s" },
  { left: "29%", size: 5, duration: "7.1s", delay: "1.6s" },
  { left: "48%", size: 6, duration: "6.4s", delay: "0.9s" },
  { left: "67%", size: 9, duration: "6.8s", delay: "2.3s" },
  { left: "82%", size: 5, duration: "5.5s", delay: "3.1s" },
];

const RIVET_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function BalanceCard({
  currentBalance,
  startingBalance,
  totalSpent,
}: BalanceCardProps) {
  const [dartOne, setDartOne] = useState(0);
  const [dartTwo, setDartTwo] = useState(0);

  const remainingPct = Math.max(
    0,
    Math.min(100, Math.round((currentBalance / startingBalance) * 100))
  );

  // Water level directly mirrors how much of the last received money is left
  // Keep a small visual floor (12%) when balance > 0 so waves & fish stay visible
  const visualWaterPct =
    currentBalance <= 0 ? 6 : Math.max(18, Math.min(92, remainingPct));

  return (
    <section
      aria-label="Current balance porthole"
      className="flex flex-col items-center justify-center py-2 sm:py-4"
    >
      {/* Outer riveted porthole frame */}
      <div className="porthole-frame relative flex aspect-square w-[min(90vw,360px)] items-center justify-center rounded-full p-4 sm:w-[400px] sm:p-5">
        {/* Decorative rivets around the rim */}
        {RIVET_ANGLES.map((angle) => (
          <span
            key={angle}
            aria-hidden="true"
            className="absolute h-2.5 w-2.5 rounded-full border border-foam/35 bg-ocean shadow-[inset_0_1px_1px_rgba(230,247,255,0.45),0_1px_2px_rgba(6,20,46,0.9)]"
            style={{
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(-1 * min(41.5vw, 171px)))`,
            }}
          />
        ))}

        {/* Round inner glass window */}
        <div className="porthole-glass relative h-full w-full overflow-hidden rounded-full">
          {/* Top-left curved glass reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-6 z-30 h-20 w-36 -rotate-24 rounded-full bg-gradient-to-b from-foam/22 to-transparent blur-[2px]"
          />

          {/* Rising water fill (smooth transition drops when money is spent) */}
          <div
            className="absolute inset-x-0 bottom-0 transition-[height] duration-1000 ease-out"
            style={{ height: `${visualWaterPct}%` }}
          >
            {/* Back curved wave seamlessly filling down to the bottom */}
            <div
              aria-hidden="true"
              className="animate-wave-slow pointer-events-none absolute inset-x-0 -top-6 bottom-0 w-[200%]"
            >
              <svg
                viewBox="0 0 1200 320"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient id="portholeBackWave" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(79, 209, 197, 0.36)" />
                    <stop offset="45%" stopColor="rgba(14, 58, 102, 0.65)" />
                    <stop offset="100%" stopColor="rgba(6, 20, 46, 0.92)" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,26 C150,4 300,48 450,26 C600,4 750,48 900,26 C1050,4 1150,38 1200,26 L1200,320 L0,320 Z"
                  fill="url(#portholeBackWave)"
                />
              </svg>
            </div>

            {/* Front curved wave seamlessly filling down to the bottom */}
            <div
              aria-hidden="true"
              className="animate-wave-fast pointer-events-none absolute inset-x-0 -top-3 bottom-0 w-[200%]"
            >
              <svg
                viewBox="0 0 1200 320"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <defs>
                  <linearGradient id="portholeFrontWave" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(79, 209, 197, 0.42)" />
                    <stop offset="32%" stopColor="rgba(14, 58, 102, 0.88)" />
                    <stop offset="100%" stopColor="rgba(6, 20, 46, 0.98)" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,28 C120,52 280,6 420,28 C560,50 720,8 880,28 C1020,48 1120,14 1200,28 L1200,320 L0,320 Z"
                  fill="url(#portholeFrontWave)"
                />
                <path
                  d="M0,28 C120,52 280,6 420,28 C560,50 720,8 880,28 C1020,48 1120,14 1200,28"
                  stroke="rgba(230, 247, 255, 0.34)"
                  strokeWidth="3"
                  fill="none"
                />
              </svg>
            </div>

            {/* Rising bubbles inside the porthole water */}
            {PORTHOLE_BUBBLES.map((b, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="animate-porthole-bubble pointer-events-none absolute bottom-3 z-10 rounded-full border border-foam/50 bg-foam/18"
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

            {/* Fish 1 — tappable so it darts! */}
            <button
              type="button"
              onClick={() => setDartOne((c) => c + 1)}
              aria-label="Tap fish to make it dart"
              title="Tap me!"
              className="animate-fish-patrol-a absolute bottom-14 z-20 w-14 cursor-pointer rounded-full p-1 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-foam/70 sm:bottom-16 sm:w-16"
            >
              <span
                key={dartOne}
                className={`block ${dartOne > 0 ? "animate-fish-dart" : ""}`}
              >
                <FishOne className="h-auto w-full drop-shadow-[0_3px_10px_rgba(79,209,197,0.45)]" />
              </span>
            </button>

            {/* Fish 2 — tappable so it darts! */}
            <button
              type="button"
              onClick={() => setDartTwo((c) => c + 1)}
              aria-label="Tap little fish to make it dart"
              title="Tap me!"
              className="animate-fish-patrol-b absolute bottom-5 z-20 w-11 cursor-pointer rounded-full p-1 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-foam/70 sm:bottom-6 sm:w-12"
            >
              <span
                key={dartTwo}
                className={`block ${dartTwo > 0 ? "animate-fish-dart" : ""}`}
              >
                <FishTwo className="h-auto w-full drop-shadow-[0_2px_8px_rgba(230,247,255,0.4)]" />
              </span>
            </button>
          </div>

          {/* Floating Balance centered in the porthole */}
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
            <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-foam/20 bg-deep-navy/45 px-3 py-0.5 text-[11px] font-semibold tracking-[0.12em] text-foam/85 uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
              {remainingPct}% of last inflow
            </span>

            <AnimatedNumber
              value={currentBalance}
              formatter={formatCurrency}
              className="font-display text-4xl font-semibold tracking-tight text-foam tabular-nums drop-shadow-[0_4px_18px_rgba(6,20,46,0.92)] sm:text-5xl"
            />

            <span className="mt-1.5 text-xs font-medium text-foam/80 drop-shadow-[0_2px_8px_rgba(6,20,46,0.9)]">
              left from {formatCurrency(startingBalance)}
            </span>

            <span className="mt-3 rounded-full border border-coral/35 bg-deep-navy/60 px-3 py-1 text-xs font-semibold text-coral backdrop-blur-sm">
              Spent{" "}
              <AnimatedNumber
                value={totalSpent}
                formatter={formatCurrency}
                className="font-display tabular-nums"
              />
            </span>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-foam/60">
        Tap a fish to make it dart · Water drops as you spend
      </p>
    </section>
  );
}
