"use client";

import React, { useSyncExternalStore } from "react";
import { AnimatedNumber } from "./AnimatedNumber";
import { LighthouseSvg } from "./OceanCreatures";
import {
  formatCurrency,
  formatFullDate,
  getDaysUntil,
  getTodayIso,
} from "@/lib/format";

interface DailySpendCardProps {
  currentBalance: number;
  targetDate: string;
  onTargetDateChange: (date: string) => void;
}

const emptySubscribe = () => () => {};

export function DailySpendCard({
  currentBalance,
  targetDate,
  onTargetDateChange,
}: DailySpendCardProps) {
  const todayIso = useSyncExternalStore(
    emptySubscribe,
    getTodayIso,
    () => null
  );

  const daysLeft = todayIso ? getDaysUntil(targetDate) : null;
  const safeBalance = Math.max(0, currentBalance);
  const perDay = daysLeft !== null && daysLeft > 0 ? safeBalance / daysLeft : 0;

  return (
    <section
      aria-label="Spend per day lighthouse guide"
      className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6"
    >
      {/* Subtle aqua horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 h-40 w-52 rounded-full bg-aqua/10 blur-3xl"
      />

      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Lighthouse illustration + heading */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="shrink-0">
            <LighthouseSvg className="h-24 w-24 sm:h-28 sm:w-28" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.12em] text-aqua uppercase">
              Daily beacon
            </span>
            <h2 className="font-display mt-0.5 text-xl font-semibold text-foam sm:text-2xl">
              Spend per day
            </h2>
            {daysLeft === null ? (
              <div className="mt-2 h-9 w-32 animate-pulse rounded-xl bg-foam/10" />
            ) : daysLeft > 0 ? (
              <div className="mt-1 flex items-baseline gap-2">
                <AnimatedNumber
                  value={perDay}
                  formatter={formatCurrency}
                  className="font-display text-3xl font-semibold tracking-tight text-foam tabular-nums sm:text-4xl"
                />
                <span className="text-sm text-foam/65">/ day</span>
              </div>
            ) : (
              <p className="mt-1 text-sm font-medium text-coral">
                Choose today or a future date.
              </p>
            )}
            <p className="mt-1 text-xs text-foam/65">
              {daysLeft !== null && daysLeft > 0
                ? `${daysLeft} ${daysLeft === 1 ? "day" : "days"} until ${formatFullDate(targetDate)}`
                : `Selected: ${formatFullDate(targetDate)}`}
            </p>
          </div>
        </div>

        {/* Date picker */}
        <label className="flex shrink-0 flex-col gap-1.5 sm:w-48">
          <span className="text-xs font-semibold text-foam/75">
            Guide me until
          </span>
          <input
            type="date"
            value={targetDate}
            min={todayIso ?? undefined}
            onChange={(e) => onTargetDateChange(e.target.value)}
            className="w-full rounded-2xl border border-foam/20 bg-deep-navy/65 px-3.5 py-2.5 text-sm font-medium text-foam outline-none transition focus:border-aqua/70 focus:ring-2 focus:ring-aqua/25"
          />
        </label>
      </div>
    </section>
  );
}
