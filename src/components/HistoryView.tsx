"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { useMemo, useState } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { useFinvise } from "@/components/FinviseProvider";
import {
  formatCurrency,
  formatFullDate,
  formatLastUpdated,
} from "@/lib/format";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  CATEGORY_META,
  type Category,
  type Transaction,
} from "@/lib/types";

type FilterOption = "All" | "Uncategorized" | Category;

function isValidCategory(value: string | null): value is Category {
  return value !== null && CATEGORIES.some((category) => category === value);
}

interface DayGroup {
  date: string;
  items: Transaction[];
  dayTotal: number;
}

export function HistoryView() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const [filter, setFilter] = useState<FilterOption>(
    isValidCategory(initialParam)
      ? initialParam
      : initialParam === "uncategorized"
        ? "Uncategorized"
        : "All"
  );
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [poppingId, setPoppingId] = useState<string | null>(null);
  const {
    transactions,
    lastUpdated,
    isLoading,
    error,
    refreshTransactions,
    updateCategory,
    deleteTransaction,
  } = useFinvise();

  const dayGroups = useMemo<DayGroup[]>(() => {
    const filtered =
      filter === "All"
        ? transactions
        : filter === "Uncategorized"
          ? transactions.filter(
              (transaction) =>
                transaction.type === "expense" &&
                transaction.category === null
            )
          : transactions.filter(
              (transaction) =>
                transaction.type === "expense" &&
                transaction.category === filter
            );

    const groups = new Map<string, Transaction[]>();
    for (const transaction of filtered) {
      const items = groups.get(transaction.date) ?? [];
      items.push(transaction);
      groups.set(transaction.date, items);
    }

    return Array.from(groups.entries())
      .sort(([first], [second]) => second.localeCompare(first))
      .map(([date, items]) => ({
        date,
        items,
        dayTotal: items.reduce(
          (sum, transaction) =>
            sum +
            (transaction.type === "expense" ? transaction.amount : 0),
          0
        ),
      }));
  }, [transactions, filter]);

  const visibleCount = useMemo(
    () => dayGroups.reduce((sum, group) => sum + group.items.length, 0),
    [dayGroups]
  );
  const visibleTotal = useMemo(
    () => dayGroups.reduce((sum, group) => sum + group.dayTotal, 0),
    [dayGroups]
  );

  function confirmDelete(id: string) {
    setConfirmingId(null);
    setPoppingId(id);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.setTimeout(
      () => {
        void deleteTransaction(id);
        setPoppingId((current) => (current === id ? null : current));
      },
      prefersReduced ? 60 : 430
    );
  }

  return (
    <div className="page-transition flex flex-col gap-7 sm:gap-9">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0047d6] transition hover:text-[#0a1f5c]"
          >
            <span aria-hidden="true">←</span> Home
          </Link>
          <p className="metric-label">Your activity</p>
          <h1 className="section-heading mt-1 text-3xl sm:text-4xl">
            Transaction history
          </h1>
          <p className="mt-2 text-sm text-[#6d7280]">
            {visibleCount} {visibleCount === 1 ? "transaction" : "transactions"}{" "}
            <span className="px-1">·</span> Spent{" "}
            <AnimatedNumber
              value={visibleTotal}
              formatter={formatCurrency}
              className="font-semibold tabular-nums text-[#0a1f5c]"
            />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void refreshTransactions()}
            disabled={isLoading}
            className="black-pill px-5 py-2.5 text-sm font-semibold disabled:cursor-wait disabled:opacity-60"
          >
            {isLoading ? "Refreshing…" : "Refresh"}
          </button>
          <span className="text-sm text-[#6d7280]">
            {lastUpdated
              ? `Updated ${formatLastUpdated(lastUpdated)}`
              : "Not synced"}
          </span>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-2xl border border-[#0047d6]/20 bg-white px-5 py-3 text-sm text-[#0a1f5c] shadow-sm"
        >
          {error}
        </p>
      )}

      <div
        role="tablist"
        aria-label="Filter by category"
        className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {(["All", ...CATEGORIES, "Uncategorized"] as FilterOption[]).map(
          (option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={filter === option}
              onClick={() => setFilter(option)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                filter === option
                  ? "border-[#0a1f5c] bg-[#0a1f5c] text-white"
                  : "border-[#0a1f5c]/15 bg-white/70 text-[#0a1f5c] hover:border-[#0047d6]/40"
              }`}
            >
              {option === "All" || option === "Uncategorized"
                ? option
                : CATEGORY_LABEL[option]}
            </button>
          )
        )}
      </div>

      {isLoading && dayGroups.length === 0 ? (
        <div
          role="status"
          className="surface-card rounded-[28px] px-6 py-12 text-center text-[#0a1f5c]"
        >
          Loading transactions…
        </div>
      ) : dayGroups.length === 0 ? (
        <section className="surface-card rounded-[28px] px-6 py-14 text-center">
          <h2 className="section-heading">No transactions found</h2>
          <p className="mt-2 text-sm text-[#6d7280]">
            {filter === "All"
              ? "Your transactions will appear here."
              : `No transactions in ${
                  filter === "Uncategorized"
                    ? filter
                    : CATEGORY_LABEL[filter]
                } yet.`}
          </p>
          {filter !== "All" && (
            <button
              type="button"
              onClick={() => setFilter("All")}
              className="black-pill mt-5 px-5 py-2.5 text-sm font-semibold"
            >
              Show all
            </button>
          )}
        </section>
      ) : (
        <div className="flex flex-col gap-5">
          {dayGroups.map((group) => (
            <section
              key={group.date}
              aria-label={`Transactions on ${formatFullDate(group.date)}`}
              className="surface-card overflow-hidden rounded-[26px]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#0a1f5c]/10 px-4 py-4 sm:px-7">
                <h2 className="font-semibold text-[#0a1f5c]">
                  {formatFullDate(group.date)}
                </h2>
                <p className="shrink-0 text-sm text-[#6d7280]">
                  Spent{" "}
                  <span className="font-semibold tabular-nums text-[#0a1f5c]">
                    {formatCurrency(group.dayTotal)}
                  </span>
                </p>
              </div>

              <ul className="divide-y divide-[#0a1f5c]/10">
                {group.items.map((transaction, index) => {
                  const isIncome = transaction.type === "income";
                  const isConfirming = confirmingId === transaction.id;
                  const isPopping = poppingId === transaction.id;
                  const meta =
                    isIncome || transaction.category === null
                      ? null
                      : CATEGORY_META[transaction.category];
                  const categoryLabel = isIncome
                    ? "Money received"
                    : transaction.category
                      ? CATEGORY_LABEL[transaction.category]
                      : "Uncategorized";

                  return (
                    <li
                      key={transaction.id}
                      className={`history-row px-4 py-4 sm:px-7 ${
                        isPopping ? "row-exit" : ""
                      }`}
                      style={{
                        animationDelay: `${Math.min(index, 10) * 35}ms`,
                      }}
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-bold ${
                              isIncome
                                ? "bg-[#0047d6]/[0.08] text-[#0047d6]"
                                : "bg-[#0a1f5c]/[0.06] text-[#0a1f5c]"
                            }`}
                          >
                            {isIncome ? "+" : meta?.symbol ?? "·"}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-semibold text-[#1c1c1c]">
                              {transaction.name}
                            </p>
                            <p className="mt-0.5 text-sm text-[#6d7280]">
                              {categoryLabel} <span className="px-1">·</span>{" "}
                              {transaction.time ?? "—"}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 text-sm font-semibold tabular-nums sm:hidden ${
                              isIncome ? "text-[#0047d6]" : "text-[#1c1c1c]"
                            }`}
                          >
                            {isIncome ? "+" : "-"}
                            {formatCurrency(transaction.amount)}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-2 pl-[52px] sm:pl-0">
                          <span
                            className={`hidden text-sm font-semibold tabular-nums sm:block ${
                              isIncome ? "text-[#0047d6]" : "text-[#1c1c1c]"
                            }`}
                          >
                            {isIncome ? "+" : "-"}
                            {formatCurrency(transaction.amount)}
                          </span>

                          {!isIncome && (
                            <label className="sr-only" htmlFor={`cat-${transaction.id}`}>
                              Change category for {transaction.name}
                            </label>
                          )}
                          {!isIncome && (
                            <select
                              id={`cat-${transaction.id}`}
                              value={transaction.category ?? ""}
                              onChange={(event) =>
                                void updateCategory(
                                  transaction.id,
                                  CATEGORIES.find(
                                    (category) =>
                                      category === event.target.value
                                  ) ?? null
                                )
                              }
                              className="field-control min-w-[132px] px-3 py-2 text-sm"
                            >
                              <option value="">Uncategorized</option>
                              {CATEGORIES.map((category) => (
                                <option key={category} value={category}>
                                  {CATEGORY_LABEL[category]}
                                </option>
                              ))}
                            </select>
                          )}

                          {isConfirming ? (
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-[#6d7280]">
                                Delete this?
                              </span>
                              <button
                                type="button"
                                onClick={() => confirmDelete(transaction.id)}
                                className="black-pill px-4 py-2 text-xs font-semibold"
                              >
                                Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmingId(null)}
                                className="rounded-full px-3 py-2 text-xs font-semibold text-[#0a1f5c] hover:bg-[#0a1f5c]/[0.06]"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmingId(transaction.id)}
                              aria-label={`Delete ${transaction.name}`}
                              className="black-pill px-4 py-2 text-xs font-semibold"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
