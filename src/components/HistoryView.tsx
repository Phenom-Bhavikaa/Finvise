"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { useMemo, useState } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { CoinBurst } from "@/components/ArcadeEffects";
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

const HIT_SQUARES = [
  { x: "-20px", y: "-16px" },
  { x: "0px", y: "-24px" },
  { x: "20px", y: "-14px" },
  { x: "-18px", y: "17px" },
  { x: "18px", y: "18px" },
];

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
              (tx) => tx.type === "expense" && tx.category === null
            )
          : transactions.filter(
              (tx) => tx.type === "expense" && tx.category === filter
            );

    const map = new Map<string, Transaction[]>();
    for (const tx of filtered) {
      const list = map.get(tx.date) ?? [];
      list.push(tx);
      map.set(tx.date, list);
    }

    return Array.from(map.entries())
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([date, items]) => ({
        date,
        items,
        dayTotal: items.reduce(
          (sum, tx) => sum + (tx.type === "income" ? 0 : tx.amount),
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

  const handleConfirmDelete = (id: string) => {
    setConfirmingId(null);
    setPoppingId(id);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const delay = prefersReduced ? 60 : 430;
    window.setTimeout(() => {
      deleteTransaction(id);
      setPoppingId((current) => (current === id ? null : current));
    }, delay);
  };

  return (
    <div className="page-transition flex flex-col gap-5 sm:gap-6">
      <div className="flex flex-col gap-3 px-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            className="arcade-button mb-2 inline-flex items-center gap-2 text-xs text-[#2de2e6]"
          >
            <span aria-hidden="true">←</span> BACK TO BASE
          </Link>
          <p className="arcade-kicker">PLAYER RECORDS</p>
          <h1 className="arcade-heading mt-2 text-base text-[#ffd319] sm:text-lg">
            QUEST LOG
          </h1>
          <p className="mt-2 text-lg text-[#c5bddb]">
            {visibleCount} {visibleCount === 1 ? "entry" : "entries"} · DAMAGE{" "}
            <AnimatedNumber
              value={visibleTotal}
              formatter={formatCurrency}
              className="text-[#ff5964] tabular-nums"
            />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void refreshTransactions()}
            disabled={isLoading}
            className="arcade-button border border-[#2de2e6] bg-[#12313a] px-3 py-1.5 text-sm text-[#2de2e6] disabled:cursor-wait disabled:opacity-60"
          >
            {isLoading ? "SYNCING..." : "REFRESH"}
          </button>
          <span className="border border-[#625773] bg-[#17102b] px-3 py-1.5 text-sm text-[#c5bddb]">
            {lastUpdated
              ? `SYNCED ${formatLastUpdated(lastUpdated)}`
              : "NOT SYNCED"}
          </span>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="border border-[#ff5964] bg-[#321323] px-3 py-2 text-lg text-[#ff8b91]"
        >
          {error}
        </p>
      )}

      <div
        role="tablist"
        aria-label="Filter by category"
        className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {(["All", ...CATEGORIES, "Uncategorized"] as FilterOption[]).map((option) => {
          const active = filter === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(option)}
              className={`arcade-button shrink-0 border px-3 py-2 text-sm sm:px-4 ${
                active
                  ? "border-[#2de2e6] bg-[#12313a] text-[#2de2e6]"
                  : "border-[#625773] bg-[#17102b] text-[#c5bddb]"
              }`}
            >
              {option === "All" || option === "Uncategorized"
                ? option
                : CATEGORY_LABEL[option]}
            </button>
          );
        })}
      </div>

      {isLoading && dayGroups.length === 0 ? (
        <div
          role="status"
          className="arcade-panel p-8 text-center text-lg text-[#2de2e6]"
        >
          SYNCING TRANSACTIONS...
        </div>
      ) : dayGroups.length === 0 ? (
        <section className="arcade-panel flex flex-col items-center gap-3 px-6 py-14 text-center">
          <span className="font-pixel-heading text-3xl text-[#ff3cac]">×</span>
          <h2 className="arcade-heading text-xs text-[#ffd319]">
            NO QUESTS HERE
          </h2>
          <p className="max-w-xs text-lg text-[#c5bddb]">
            {filter === "All"
              ? "No transactions were found in your account."
              : `No entries in ${
                  filter === "Uncategorized"
                    ? filter
                    : CATEGORY_LABEL[filter]
                } yet.`}
          </p>
          <div className="mt-1 flex flex-wrap justify-center gap-2">
            {filter !== "All" && (
              <button
                type="button"
                onClick={() => setFilter("All")}
                className="arcade-button border border-[#2de2e6] bg-[#12313a] px-4 py-2 text-sm text-[#2de2e6]"
              >
                SHOW ALL
              </button>
            )}
          </div>
        </section>
      ) : (
        <div className="flex flex-col gap-4">
          {dayGroups.map((group) => (
            <section
              key={group.date}
              aria-label={`Transactions on ${formatFullDate(group.date)}`}
              className="arcade-panel overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#625773] bg-[#17102b] px-4 py-3 sm:px-5">
                <h2 className="text-lg text-[#ffd319]">
                  {formatFullDate(group.date)}
                </h2>
                <span className="shrink-0 text-base text-[#ff5964] tabular-nums">
                  DAMAGE {formatCurrency(group.dayTotal)}
                </span>
              </div>

              <ul className="divide-y divide-[#4a3c5a]">
                {group.items.map((tx) => {
                  const isIncome = tx.type === "income";
                  const isConfirming = confirmingId === tx.id;
                  const isPopping = poppingId === tx.id;
                  const meta =
                    isIncome || tx.category === null
                      ? null
                      : CATEGORY_META[tx.category];

                  return (
                    <li
                      key={tx.id}
                      className={`relative px-3 py-3 transition sm:px-5 ${
                        isPopping ? "animate-row-clear" : ""
                      }`}
                    >
                      {isPopping && (
                        <div
                          aria-hidden="true"
                          className="pixel-hit-burst pointer-events-none absolute inset-0 z-20"
                        >
                          {HIT_SQUARES.map((square, index) => (
                            <span
                              key={index}
                              className="pixel-hit-square"
                              style={
                                {
                                  "--hit-x": square.x,
                                  "--hit-y": square.y,
                                } as React.CSSProperties
                              }
                            />
                          ))}
                        </div>
                      )}

                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <span
                            className={`relative grid h-10 w-10 shrink-0 place-items-center border-2 font-pixel-heading text-[9px] ${
                              isIncome
                                ? "border-[#68f48f] bg-[#123321] text-[#68f48f]"
                                : "border-[#a99fbe] bg-[#17102b] text-[#a99fbe]"
                            }`}
                            style={
                              meta
                                ? {
                                    borderColor: meta.color,
                                    color: meta.color,
                                  }
                                : undefined
                            }
                          >
                            {isIncome ? (
                              <>
                                <span aria-label="Money received">¢</span>
                                <CoinBurst />
                              </>
                            ) : (
                              meta?.symbol ?? "??"
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-lg font-bold text-[#fff3ce]">
                              {tx.name}
                            </p>
                            <p className="text-base text-[#a99fbe]">
                              {isIncome
                                ? "COINS RECEIVED"
                                : tx.category
                                  ? CATEGORY_LABEL[tx.category]
                                  : "Uncategorized"}{" "}
                              ·{" "}
                              {tx.time ?? "—"}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 text-lg tabular-nums sm:hidden ${
                              isIncome ? "text-[#68f48f]" : "text-[#ff5964]"
                            }`}
                          >
                            {isIncome ? "+" : "-"}
                            {formatCurrency(tx.amount)}
                          </span>
                        </div>

                        <div className="ml-[52px] flex flex-wrap items-center justify-between gap-2 sm:ml-0 sm:justify-end">
                          <span
                            className={`hidden text-lg tabular-nums sm:block ${
                              isIncome ? "text-[#68f48f]" : "text-[#ff5964]"
                            }`}
                          >
                            {isIncome ? "+" : "-"}
                            {formatCurrency(tx.amount)}
                          </span>

                          {!isIncome && (
                            <div className="relative min-w-[132px] flex-1 sm:flex-none">
                              <label
                                className="sr-only"
                                htmlFor={`cat-${tx.id}`}
                              >
                                Change category for {tx.name}
                              </label>
                              <select
                                id={`cat-${tx.id}`}
                                value={tx.category ?? ""}
                                onChange={(event) =>
                                  void updateCategory(
                                    tx.id,
                                    CATEGORIES.find(
                                      (category) =>
                                        category === event.target.value
                                    ) ?? null
                                  )
                                }
                                style={{
                                  borderColor: meta?.color ?? "#a99fbe",
                                  color: meta?.color ?? "#a99fbe",
                                }}
                                className="w-full cursor-pointer appearance-none border-2 bg-[#17102b] py-1.5 pr-8 pl-2.5 text-base outline-none focus:ring-2 focus:ring-[#2de2e6]/50"
                              >
                                <option
                                  value=""
                                  className="bg-[#0f0a1f] text-[#fff3ce]"
                                >
                                  Uncategorized
                                </option>
                                {CATEGORIES.map((category) => (
                                  <option
                                    key={category}
                                    value={category}
                                    className="bg-[#0f0a1f] text-[#fff3ce]"
                                  >
                                    {CATEGORY_LABEL[category]}
                                  </option>
                                ))}
                              </select>
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-xs"
                              >
                                ▼
                              </span>
                            </div>
                          )}

                          {isConfirming ? (
                            <div className="flex items-center gap-1 border border-[#ff5964] bg-[#2b121f] px-2 py-1">
                              <span className="text-sm text-[#fff3ce]">
                                DELETE?
                              </span>
                              <button
                                type="button"
                                onClick={() => handleConfirmDelete(tx.id)}
                                className="arcade-button border border-[#ff5964] px-2 py-1 text-sm text-[#ff8a91]"
                              >
                                YES
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmingId(null)}
                                className="arcade-button px-2 py-1 text-sm text-[#c5bddb]"
                              >
                                NO
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmingId(tx.id)}
                              aria-label={`Delete ${tx.name}`}
                              className="arcade-button border border-[#625773] bg-[#17102b] px-3 py-1.5 text-sm text-[#c5bddb] hover:border-[#ff5964] hover:text-[#ff5964]"
                            >
                              DELETE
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
