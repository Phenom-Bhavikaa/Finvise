"use client";

import React from "react";
import { BalanceCard } from "@/components/BalanceCard";
import { CategoryBreakdown } from "@/components/CategoryBreakdown";
import { DailySpendCard } from "@/components/DailySpendCard";
import { useFinvise } from "@/components/FinviseProvider";
import { formatLastUpdated } from "@/lib/format";

export default function HomePage() {
  const {
    startingBalance,
    currentBalance,
    totalSpent,
    transactions,
    targetDate,
    lastUpdated,
    setTargetDate,
  } = useFinvise();

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      {/* Greeting + Last updated status */}
      <div className="flex flex-col gap-1.5 px-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-foam sm:text-3xl">
            Look into your tide
          </h1>
          <p className="text-sm text-foam/70">
            Calm, clear, and gently flowing.
          </p>
        </div>

        <p
          className="inline-flex w-fit items-center gap-2 rounded-full border border-foam/16 bg-deep-navy/45 px-3 py-1 text-xs text-foam/80 backdrop-blur-sm"
          aria-live="polite"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_8px_rgba(79,209,197,0.9)]" />
          Last updated {formatLastUpdated(lastUpdated)}
        </p>
      </div>

      {/* Hero: Round glass porthole */}
      <BalanceCard
        currentBalance={currentBalance}
        startingBalance={startingBalance}
        totalSpent={totalSpent}
      />

      {/* Lighthouse daily spend card */}
      <DailySpendCard
        currentBalance={currentBalance}
        targetDate={targetDate}
        onTargetDateChange={setTargetDate}
      />

      {/* Category glass jars with custom ocean creatures */}
      <CategoryBreakdown
        transactions={transactions}
        totalSpent={totalSpent}
      />
    </div>
  );
}
