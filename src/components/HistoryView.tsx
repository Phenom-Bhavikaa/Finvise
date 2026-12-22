"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { useMemo, useState } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { CategoryCreature, FishTwo } from "@/components/OceanCreatures";
import { useFinvise } from "@/components/FinviseProvider";
import {
  formatCurrency,
  formatFullDate,
  formatLastUpdated,
} from "@/lib/format";
import {
  CATEGORIES,
  CATEGORY_META,
  type Category,
  type Transaction,
} from "@/lib/types";

type FilterOption = "All" | Category;

function isValidCategory(value: string | null): value is Category {
  return CATEGORIES.includes(value as Category);
}

interface DayGroup {
  date: string;
  items: Transaction[];
  dayTotal: number;
}

const POP_DROPLETS = [
  { dx: "-26px", dy: "-18px" },
  { dx: "0px", dy: "-28px" },
  { dx: "26px", dy: "-16px" },
  { dx: "-22px", dy: "16px" },
  { dx: "22px", dy: "18px" },
  { dx: "0px", dy: "24px" },
];

export function HistoryView() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const [filter, setFilter] = useState<FilterOption>(
    isValidCategory(initialParam) ? initialParam : "All"
  );
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [poppingId, setPoppingId] = useState<string | null>(null);

  const {
    transactions,
    lastUpdated,
    updateCategory,
    deleteTransaction,
    resetDemoData,
  } = useFinvise();

  const dayGroups = useMemo<DayGroup[]>(() => {
    const filtered =
      filter === "All"
        ? transactions
        : transactions.filter(
            (tx) => tx.type !== "income" && tx.category === filter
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
    () => dayGroups.reduce((sum, g) => sum + g.items.length, 0),
    [dayGroups]
  );

  const visibleTotal = useMemo(
    () => dayGroups.reduce((sum, g) => sum + g.dayTotal, 0),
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
    <div className="flex flex-col gap-5 sm:gap-6">
      {/* Header */}
      <div className="flex flex-col gap-3 px-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-aqua transition hover:text-foam"
          >
            ← Back to porthole
          </Link>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-foam sm:text-3xl">
            Ocean log
          </h1>
          <p className="mt-0.5 text-sm text-foam/70">
            {visibleCount} {visibleCount === 1 ? "entry" : "entries"} · Total
            spent{" "}
            <AnimatedNumber
              value={visibleTotal}
              formatter={formatCurrency}
              className="font-display font-semibold text-coral tabular-nums"
            />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-foam/16 bg-deep-navy/50 px-3 py-1 text-xs text-foam/80">
            <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
            Updated {formatLastUpdated(lastUpdated)}
          </span>
          <button
            type="button"
            onClick={() => {
              setConfirmingId(null);
              resetDemoData();
            }}
            className="cursor-pointer rounded-full border border-foam/18 bg-ocean/45 px-3 py-1 text-xs font-semibold text-foam/85 transition hover:bg-ocean/80 hover:text-foam"
          >
            Reset demo data
          </button>
        </div>
      </div>

      {/* Category filter pills */}
      <div
        role="tablist"
        aria-label="Filter by category"
        className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {(["All", ...CATEGORIES] as FilterOption[]).map((option) => {
          const active = filter === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(option)}
              className={`font-display shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition sm:text-sm ${
                active
                  ? "border-aqua/55 bg-aqua/22 text-foam shadow-sm"
                  : "border-foam/16 bg-deep-navy/45 text-foam/70 hover:bg-ocean/50 hover:text-foam"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Grouped by day — going deeper (darker) as dates get older */}
      {dayGroups.length === 0 ? (
        <section className="glass-card flex flex-col items-center justify-center gap-3 rounded-3xl px-6 py-16 text-center">
          <FishTwo className="animate-gentle-bob h-8 w-16 opacity-85" />
          <p className="font-display text-lg font-semibold text-foam">
            Quiet waters here
          </p>
          <p className="max-w-xs text-sm text-foam/70">
            {filter === "All"
              ? "Every bubble has been popped. Restore the sample entries whenever you like."
              : `No entries floating in ${filter} right now.`}
          </p>
          <div className="mt-1 flex gap-2">
            {filter !== "All" && (
              <button
                type="button"
                onClick={() => setFilter("All")}
                className="font-display cursor-pointer rounded-xl border border-foam/22 bg-ocean/50 px-4 py-2 text-xs font-medium text-foam transition hover:bg-ocean/80"
              >
                Show all
              </button>
            )}
            {transactions.length === 0 && (
              <button
                type="button"
                onClick={resetDemoData}
                className="font-display cursor-pointer rounded-xl border border-aqua/40 bg-aqua/20 px-4 py-2 text-xs font-medium text-foam transition hover:bg-aqua/30"
              >
                Restore demo data
              </button>
            )}
          </div>
        </section>
      ) : (
        <div className="flex flex-col gap-4">
          {dayGroups.map((group, groupIndex) => {
            // Shift progressively from bright ocean (#0E3A66) toward deep navy (#06142E)
            const t =
              dayGroups.length <= 1
                ? 0
                : Math.min(1, groupIndex / (dayGroups.length - 1));
            const r = Math.round(14 - t * 8);
            const g = Math.round(58 - t * 38);
            const b = Math.round(102 - t * 56);
            const borderAlpha = (0.24 - t * 0.12).toFixed(2);
            return (
              <section
                key={group.date}
                aria-label={`Transactions on ${formatFullDate(group.date)}`}
                className="overflow-hidden rounded-3xl backdrop-blur-md transition"
                style={{
                  background: `linear-gradient(155deg, rgba(${r + 8}, ${g + 16}, ${b + 20}, 0.78) 0%, rgba(${r}, ${g}, ${b}, 0.90) 100%)`,
                  border: `1px solid rgba(230, 247, 255, ${borderAlpha})`,
                  boxShadow: "0 18px 36px -22px rgba(3, 10, 24, 0.9)",
                }}
              >
                {/* Day group header */}
                <div className="flex items-center justify-between gap-3 border-b border-foam/12 px-3.5 py-2.5 sm:px-6 sm:py-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: t < 0.5 ? "#4FD1C5" : "#E6F7FF",
                        opacity: 1 - t * 0.55,
                      }}
                    />
                    <h2 className="font-display text-base font-semibold text-foam sm:text-lg">
                      {formatFullDate(group.date)}
                    </h2>
                  </div>

                  <span className="font-display text-sm font-semibold text-coral tabular-nums sm:text-base">
                    {formatCurrency(group.dayTotal)}
                  </span>
                </div>

                {/* Entries inside this day */}
                <ul className="divide-y divide-foam/10">
                  {group.items.map((tx) => {
                    const isConfirming = confirmingId === tx.id;
                    const isPopping = poppingId === tx.id;

                    return (
                      <li
                        key={tx.id}
                        className={`relative p-2.5 transition sm:px-5 sm:py-3 ${
                          isPopping ? "animate-row-pop-out" : ""
                        }`}
                      >
                        {/* Bubble pop burst overlay when confirmed */}
                        {isPopping && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                          >
                            <span className="animate-pop-ring h-12 w-12 rounded-full border-2 border-foam/85 bg-aqua/20" />
                            {POP_DROPLETS.map((d, idx) => (
                              <span
                                key={idx}
                                className="animate-pop-drop absolute h-2 w-2 rounded-full bg-foam"
                                style={
                                  {
                                    "--dx": d.dx,
                                    "--dy": d.dy,
                                  } as React.CSSProperties
                                }
                              />
                            ))}
                          </div>
                        )}

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                          {/* Creature badge + name */}
                          <div className="flex min-w-0 flex-1 items-center gap-2">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-foam/16 bg-deep-navy/45 p-1.5">
                              {tx.type === "income" ? (
                                <span
                                  aria-label="Money received"
                                  className="font-display text-xl font-semibold leading-none text-aqua"
                                >
                                  +
                                </span>
                              ) : (
                                <CategoryCreature
                                  category={tx.category}
                                  className="h-full w-full"
                                />
                              )}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[13px] font-semibold text-foam sm:text-[15px]">
                                {tx.name}
                              </p>
                              <p className="text-[11px] text-foam/55">
                                {tx.time ?? "—"}
                              </p>
                            </div>
                            {/* Amount on mobile */}
                            <span
                              className={`font-display shrink-0 text-sm font-semibold tabular-nums md:hidden ${
                                tx.type === "income"
                                  ? "text-aqua"
                                  : "text-coral"
                              }`}
                            >
                              {tx.type === "income" ? "+" : ""}
                              {formatCurrency(tx.amount)}
                            </span>
                          </div>

                          {/* Desktop amount + category select + confirm/delete */}
                          <div className="ml-11 flex flex-wrap items-center justify-between gap-2 sm:ml-0 sm:justify-end sm:gap-2.5">
                            <span
                              className={`font-display hidden text-base font-semibold tabular-nums md:block md:min-w-[84px] md:text-right ${
                                tx.type === "income"
                                  ? "text-aqua"
                                  : "text-coral"
                              }`}
                            >
                              {tx.type === "income" ? "+" : ""}
                              {formatCurrency(tx.amount)}
                            </span>

                            {/* Change category */}
                            {tx.type !== "income" && (
                              <div className="relative min-w-[132px] flex-1 sm:flex-none">
                                <label
                                  className="sr-only"
                                  htmlFor={`cat-${tx.id}`}
                                >
                                  Change category for {tx.name}
                                </label>
                                <select
                                  id={`cat-${tx.id}`}
                                  value={tx.category}
                                  onChange={(e) =>
                                    updateCategory(
                                      tx.id,
                                      e.target.value as Category
                                    )
                                  }
                                  style={{
                                    backgroundColor:
                                      CATEGORY_META[tx.category].pillBg,
                                    borderColor:
                                      CATEGORY_META[tx.category].pillBorder,
                                    color: CATEGORY_META[tx.category].pillText,
                                  }}
                                  className="w-full cursor-pointer appearance-none rounded-lg border py-1.5 pr-8 pl-2.5 text-[11px] font-semibold outline-none transition focus:ring-2 focus:ring-aqua/40"
                                >
                                  {CATEGORIES.map((cat) => (
                                    <option
                                      key={cat}
                                      value={cat}
                                      className="bg-[#06142E] text-[#E6F7FF]"
                                    >
                                      {cat}
                                    </option>
                                  ))}
                                </select>
                                <svg
                                  viewBox="0 0 16 16"
                                  fill="none"
                                  aria-hidden="true"
                                  className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-foam/80"
                                >
                                  <path
                                    d="M4 6L8 10L12 6"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </div>
                            )}

                            {/* Delete button with inline confirmation before bubble pop */}
                            {isConfirming ? (
                              <div className="flex items-center gap-1.5 rounded-xl border border-coral/35 bg-deep-navy/80 px-2 py-1">
                                <span className="text-[11px] font-semibold text-foam/85">
                                  Delete?
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleConfirmDelete(tx.id)}
                                  className="cursor-pointer rounded-lg bg-coral/22 px-2.5 py-1 text-xs font-semibold text-coral transition hover:bg-coral/35"
                                >
                                  Pop
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmingId(null)}
                                  className="cursor-pointer rounded-lg px-2 py-1 text-xs font-medium text-foam/70 transition hover:text-foam"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmingId(tx.id)}
                                aria-label={`Delete ${tx.name}`}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-foam/18 bg-deep-navy/50 px-2.5 py-1.5 text-[11px] font-semibold text-foam/75 transition hover:border-coral/45 hover:bg-coral/15 hover:text-coral"
                              >
                                <svg
                                  viewBox="0 0 20 20"
                                  fill="none"
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M4.5 6H15.5M8 6V4.5C8 4 8.4 3.5 9 3.5H11C11.6 3.5 12 4 12 4.5V6M6.5 6L7.2 15.2C7.3 15.9 7.9 16.5 8.7 16.5H11.3C12.1 16.5 12.7 15.9 12.8 15.2L13.5 6"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                                <span>Delete</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
