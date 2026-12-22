"use client";

import { useSyncExternalStore } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { BalanceOrb } from "@/components/BalanceOrb";
import { CategoryBreakdown } from "@/components/CategoryBreakdown";
import { useFinvise } from "@/components/FinviseProvider";
import { formatCurrency, formatLastUpdated, getDaysUntil, getTodayIso } from "@/lib/format";
import type { Transaction } from "@/lib/types";

const emptySubscribe = () => () => {};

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
    (earliest, transaction) =>
      transaction.date < earliest ? transaction.date : earliest,
    transactions[0].date
  );
  const spendingByDate = new Map<string, number>();

  for (const transaction of transactions) {
    if (transaction.type === "income") continue;
    spendingByDate.set(
      transaction.date,
      (spendingByDate.get(transaction.date) ?? 0) + transaction.amount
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
    totalSpent,
    transactions,
    targetDate,
    setTargetDate,
    lastUpdated,
    isLoading,
    error,
  } = useFinvise();
  const todayIso = useSyncExternalStore(
    emptySubscribe,
    getTodayIso,
    () => null
  );

  const daysLeft = todayIso ? getDaysUntil(targetDate) : null;
  const hasBalance = currentBalance !== null;
  const moneyLeft = Math.max(0, currentBalance ?? 0);
  const dailyLimit =
    hasBalance && daysLeft !== null && daysLeft > 0
      ? moneyLeft / daysLeft
      : 0;
  const streak = hasBalance
    ? getDailyLimitStreak(transactions, dailyLimit, todayIso)
    : null;
  const todaySpending = transactions.reduce(
    (sum, transaction) =>
      transaction.date === todayIso && transaction.type === "expense"
        ? sum + transaction.amount
        : sum,
    0
  );
  const isOverLimit =
    hasBalance && todayIso !== null && todaySpending > dailyLimit;

  if (isLoading && transactions.length === 0) {
    return (
      <div
        role="status"
        className="surface-card page-transition mx-auto mt-8 max-w-3xl rounded-[28px] px-6 py-10 text-center text-[#0a1f5c]"
      >
        Loading your transactions…
      </div>
    );
  }

  return (
    <div className="page-transition flex flex-col gap-10 sm:gap-14">
      {error && (
        <p
          role="alert"
          className="rounded-2xl border border-[#0047d6]/20 bg-white px-5 py-3 text-sm text-[#0a1f5c] shadow-sm"
        >
          {error}
        </p>
      )}

      <section className="main-card overflow-hidden p-5 sm:p-8 lg:p-12">
        <div className="hero-layout">
          <div className="hero-copy py-2 sm:py-6">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#0047d6]">
              Your spending window
            </p>
            <h1 className="hero-title">You can spend</h1>
            <div className="hero-amount mt-3">
              {hasBalance ? (
                <AnimatedNumber
                  value={dailyLimit}
                  formatter={formatCurrency}
                  duration={1200}
                />
              ) : (
                "—"
              )}
            </div>
            <p className="hero-today mt-1">today</p>
            <p className="hero-days mt-6 text-sm font-medium text-[#6d7280] sm:text-base">
              {daysLeft === null
                ? "— days left"
                : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left in this window`}
            </p>
            {isOverLimit && (
              <p className="mt-5 inline-flex rounded-full bg-[#0a1f5c]/[0.06] px-4 py-2 text-sm font-semibold text-[#0a1f5c]">
                Today’s spending is above your daily amount.
              </p>
            )}
            {!isLoading && !hasBalance && (
              <p className="mt-5 text-sm font-medium text-[#6d7280]">
                A saved income balance is needed to calculate your current balance.
              </p>
            )}
          </div>

          <div className="flex flex-col">
            <BalanceOrb balance={currentBalance} />
            <div className="grid grid-cols-2 gap-5 px-2 pb-2 sm:px-5">
              <div>
                <p className="metric-label">Spend per day</p>
                <p className="metric-value mt-1">
                  {hasBalance ? formatCurrency(dailyLimit) : "—"}
                </p>
              </div>
              <div>
                <p className="metric-label">Last updated</p>
                <p className="metric-value mt-1 text-sm">
                  {lastUpdated ? formatLastUpdated(lastUpdated) : "Not synced"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Spending window details" className="grid gap-4 sm:grid-cols-2">
        <div className="surface-card flex items-center justify-between gap-4 px-5 py-5 sm:px-7">
          <div>
            <p className="metric-label">Within daily amount</p>
            <p className="section-heading mt-1">
              {streak === null
                ? "—"
                : `${streak} ${streak === 1 ? "day" : "days"}`}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="grid h-11 w-11 place-items-center rounded-full bg-[#0047d6]/[0.08] text-lg font-semibold text-[#0047d6]"
          >
            {streak === null ? "–" : streak}
          </span>
        </div>

        <label className="surface-card flex flex-col justify-center gap-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <span className="metric-label">Window end date</span>
          <input
            type="date"
            value={targetDate}
            min={todayIso ?? undefined}
            onChange={(event) => setTargetDate(event.target.value)}
            className="field-control w-full px-3 py-2 text-sm sm:w-auto"
          />
        </label>
      </section>

      <CategoryBreakdown transactions={transactions} totalSpent={totalSpent} />
    </div>
  );
}
