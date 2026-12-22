"use client";

import React, { useState, useSyncExternalStore } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { CategoryBreakdown } from "@/components/CategoryBreakdown";
import { CoinBurst, PixelCharacter } from "@/components/ArcadeEffects";
import { useFinvise } from "@/components/FinviseProvider";
import { formatCurrency, getDaysUntil, getTodayIso } from "@/lib/format";
import type { Transaction } from "@/lib/types";

const emptySubscribe = () => () => {};
const HEALTH_SEGMENTS = Array.from({ length: 20 }, (_, index) => index);

function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDailyLimitStreak(
  transactions: Transaction[],
  dailyLimit: number,
  todayIso: string | null
): number | null {
  if (!todayIso || transactions.length === 0) return null;

  const firstEntryDate = transactions.reduce(
    (earliest, tx) => (tx.date < earliest ? tx.date : earliest),
    transactions[0].date
  );
  const spendingByDate = new Map<string, number>();

  for (const tx of transactions) {
    if (tx.type === "income") continue;
    spendingByDate.set(
      tx.date,
      (spendingByDate.get(tx.date) ?? 0) + tx.amount
    );
  }

  const [year, month, day] = todayIso.split("-").map(Number);
  const cursor = new Date(year, month - 1, day);
  let streak = 0;

  while (toIsoDate(cursor) >= firstEntryDate) {
    if ((spendingByDate.get(toIsoDate(cursor)) ?? 0) > dailyLimit) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export default function HomePage() {
  const {
    currentBalance,
    totalFunds,
    totalSpent,
    transactions,
    targetDate,
    setTargetDate,
    isLoading,
    error,
  } = useFinvise();
  const [effectPreviewId, setEffectPreviewId] = useState(0);
  const todayIso = useSyncExternalStore(
    emptySubscribe,
    getTodayIso,
    () => null
  );

  const daysLeft = todayIso ? getDaysUntil(targetDate) : null;
  const hasBalance = currentBalance !== null;
  const moneyLeft = Math.max(0, currentBalance ?? 0);
  const remainingPercent =
    totalFunds !== null && totalFunds > 0 && hasBalance
      ? Math.max(0, Math.min(100, (moneyLeft / totalFunds) * 100))
      : 0;
  const dailyLimit =
    hasBalance && daysLeft !== null && daysLeft > 0
      ? moneyLeft / daysLeft
      : 0;
  const streak = hasBalance
    ? getDailyLimitStreak(transactions, dailyLimit, todayIso)
    : null;
  const todaySpending = transactions.reduce(
    (sum, tx) =>
      tx.date === todayIso && tx.type !== "income" ? sum + tx.amount : sum,
    0
  );
  const isOverLimit =
    hasBalance && todayIso !== null && todaySpending > dailyLimit;
  const characterMood =
    !hasBalance
      ? "worried"
      : remainingPercent <= 10 || moneyLeft === 0
      ? "knocked-out"
      : remainingPercent <= 40
        ? "worried"
        : "happy";
  const moodLabel =
    !hasBalance
      ? "CHECK BALANCE DATA"
      : characterMood === "happy"
      ? "READY PLAYER"
      : characterMood === "worried"
        ? "WATCH YOUR HP"
        : "LOW HP";
  const segmentColor =
    remainingPercent > 50
      ? "#2de2e6"
      : remainingPercent > 20
        ? "#ffd319"
        : "#ff3cac";
  const filledSegments = Math.ceil(remainingPercent / 5);
  const shakeClass =
    effectPreviewId > 0
      ? effectPreviewId % 2 === 0
        ? "screen-shake-preview-b"
        : "screen-shake-preview-a"
      : isOverLimit
        ? "screen-shake"
        : "";

  if (isLoading && transactions.length === 0) {
    return (
      <div
        role="status"
        className="arcade-panel page-transition p-8 text-center text-lg text-[#2de2e6]"
      >
        SYNCING TRANSACTIONS...
      </div>
    );
  }

  return (
    <div
      className={`page-transition flex flex-col gap-7 sm:gap-9 ${shakeClass}`}
    >
      {error && (
        <p
          role="alert"
          className="border border-[#ff5964] bg-[#321323] px-3 py-2 text-lg text-[#ff8b91]"
        >
          {error}
        </p>
      )}
      {!isLoading && !hasBalance && (
        <p
          role="status"
          className="border border-[#ffd319] bg-[#302713] px-3 py-2 text-lg text-[#ffd319]"
        >
          NO TRANSACTION HAS A SAVED BALANCE YET
        </p>
      )}
      <section className="arcade-panel relative overflow-hidden border-[#ff3cac] p-4 sm:p-6">
        <div className="absolute -top-8 -right-7 h-28 w-28 border-[12px] border-[#2de2e6]/10" />
        <div className="relative flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="arcade-kicker text-[#2de2e6]">PLAYER 01 · STAGE 01</p>
            <h1 className="arcade-heading mt-3 text-sm leading-relaxed text-[#ffd319] sm:text-base">
              ARCADE WALLET
            </h1>
            <p
              className={`mt-3 text-lg ${
                isOverLimit ? "text-[#ff5964]" : "text-[#ff8bd0]"
              }`}
            >
              {moodLabel}
            </p>
          </div>
          <div className="relative grid h-24 w-24 shrink-0 place-items-center border-2 border-[#2de2e6] bg-[#0f0a1f] sm:h-32 sm:w-32">
            <PixelCharacter mood={characterMood} />
            {effectPreviewId > 0 && (
              <CoinBurst key={effectPreviewId} className="z-10" />
            )}
          </div>
        </div>

        <div className="relative mt-5 border-t border-[#554267] pt-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="arcade-kicker text-[#c5bddb]">MONEY HP</span>
            <span className="text-xl tabular-nums text-[#fff3ce]">
              {hasBalance ? formatCurrency(moneyLeft) : "—"}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Money left in current time window"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(remainingPercent)}
            className="grid grid-cols-10 gap-1.5 sm:grid-cols-20"
          >
            {HEALTH_SEGMENTS.map((segment) => {
              const isFilled = segment < filledSegments;
              return (
                <span
                  key={segment}
                  className={`health-segment h-4 border border-[#625773] sm:h-5 ${
                    isFilled ? "health-segment-filled" : "bg-[#17102b]"
                  }`}
                  style={
                    isFilled
                      ? ({
                          backgroundColor: segmentColor,
                          "--segment-delay": `${segment * 36}ms`,
                        } as React.CSSProperties)
                      : undefined
                  }
                />
              );
            })}
          </div>
          <p className="mt-2 text-base text-[#a99fbe]">
            {Math.round(remainingPercent)}% FUNDS REMAINING
          </p>
        </div>
      </section>

      <section className="arcade-panel border-[#ffd319] px-4 py-6 text-center sm:px-7 sm:py-8">
        <p className="arcade-kicker text-[#c5bddb]">DAILY POWER-UP</p>
        <h2
          aria-label={
            hasBalance
              ? `You can spend ${formatCurrency(dailyLimit)} today`
              : "Daily budget unavailable without a saved balance"
          }
          className="arcade-heading mt-4 text-[10px] leading-loose text-[#fff3ce] sm:text-xs"
        >
          YOU CAN SPEND
        </h2>
        <div className="arcade-number mt-3 text-2xl leading-relaxed text-[#2de2e6] sm:text-4xl">
          {hasBalance ? (
            <AnimatedNumber
              value={dailyLimit}
              formatter={formatCurrency}
              duration={1300}
            />
          ) : (
            "—"
          )}
        </div>
        <p className="arcade-heading mt-2 text-[10px] text-[#ffd319] sm:text-xs">
          TODAY
        </p>
        {isOverLimit && (
          <p className="mt-4 border border-[#ff5964] bg-[#321323] px-3 py-2 text-lg text-[#ff8b91]">
            DAMAGE TAKEN · TODAY&apos;S LIMIT PASSED
          </p>
        )}
      </section>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <section className="arcade-panel border-[#2de2e6] p-3.5 sm:p-5">
          <p className="arcade-kicker text-[#a99fbe]">TIME LEFT</p>
          <p className="arcade-number mt-3 text-2xl text-[#2de2e6] sm:text-3xl">
            {daysLeft ?? "—"}
          </p>
          <p className="mt-2 text-base text-[#a99fbe]">
            {daysLeft === 1 ? "DAY IN WINDOW" : "DAYS IN WINDOW"}
          </p>
        </section>

        <section className="arcade-panel border-[#ff3cac] p-3.5 sm:p-5">
          <p className="arcade-kicker text-[#a99fbe]">DAILY STREAK</p>
          <div className="mt-3 flex items-center gap-2">
            <svg
              viewBox="0 0 16 16"
              shapeRendering="crispEdges"
              aria-hidden="true"
              className="flame-flicker h-6 w-6 shrink-0 sm:h-8 sm:w-8"
            >
              <path
                d="M7 0h2v3h2v2h2v3h2v4h-2v2H3v-2H1v-4h2V5h2V2h2z"
                fill="#ff3cac"
              />
              <path
                d="M7 7h2v2h2v3H5V9h2z"
                fill="#ffd319"
              />
            </svg>
            <p className="arcade-number text-2xl text-[#ff3cac] sm:text-3xl">
              {streak ?? "—"}
            </p>
          </div>
          <p className="mt-2 text-base text-[#a99fbe]">DAYS UNDER LIMIT</p>
        </section>
      </div>

      <label className="arcade-panel flex flex-col gap-2 border-[#625773] p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <span className="arcade-kicker text-[#c5bddb]">WINDOW END DATE</span>
        <input
          type="date"
          value={targetDate}
          min={todayIso ?? undefined}
          onChange={(event) => setTargetDate(event.target.value)}
          className="w-full border-2 border-[#625773] bg-[#0f0a1f] px-3 py-2 text-lg text-[#fff3ce] outline-none focus:border-[#2de2e6] sm:w-auto"
        />
      </label>

      <CategoryBreakdown
        transactions={transactions}
        totalSpent={totalSpent}
      />

      <button
        type="button"
        onClick={() => setEffectPreviewId((current) => current + 1)}
        className="arcade-button mx-auto border-2 border-[#ffd319] bg-[#302713] px-5 py-3 font-pixel-heading text-[9px] text-[#ffd319] hover:bg-[#44361a] sm:text-[10px]"
      >
        TEST COIN + SHAKE FX
      </button>
    </div>
  );
}
