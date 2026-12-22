"use client";

import Link from "next/link";
import React from "react";
import { AnimatedNumber } from "./AnimatedNumber";
import { formatCurrency } from "@/lib/format";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  CATEGORY_META,
  type Category,
  type Transaction,
} from "@/lib/types";

interface CategoryBreakdownProps {
  transactions: Transaction[];
  totalSpent: number;
}

export function CategoryBreakdown({
  transactions,
  totalSpent,
}: CategoryBreakdownProps) {
  const summary = CATEGORIES.map((category) => {
    const matching = transactions.filter(
      (tx) => tx.type === "expense" && tx.category === category
    );
    const amount = matching.reduce((sum, tx) => sum + tx.amount, 0);
    const pct = totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0;
    return { category, amount, count: matching.length, pct };
  });

  return (
    <section
      aria-label="Spending inventory"
      className="flex flex-col gap-3 sm:gap-4"
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="arcade-kicker">LOADOUT / SPENDING</p>
          <h2 className="arcade-heading mt-2 text-sm text-[#ffd319] sm:text-base">
            INVENTORY SLOTS
          </h2>
        </div>
        <Link
          href="/history"
          className="arcade-button shrink-0 border-2 border-[#2de2e6] bg-[#17102b] px-3 py-2 text-[10px] text-[#2de2e6] sm:text-xs"
        >
          QUEST LOG
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {summary.map(({ category, amount, count, pct }) => (
          <InventorySlot
            key={category}
            category={category}
            amount={amount}
            count={count}
            pct={pct}
          />
        ))}
      </div>
    </section>
  );
}

function InventorySlot({
  category,
  amount,
  count,
  pct,
}: {
  category: Category;
  amount: number;
  count: number;
  pct: number;
}) {
  const meta = CATEGORY_META[category];

  return (
    <Link
      href={`/history?category=${encodeURIComponent(category)}`}
      className="arcade-slot group flex min-w-0 flex-col gap-3 p-3 transition-transform hover:-translate-y-1 sm:p-3.5"
      style={{ "--slot-color": meta.color } as React.CSSProperties}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-pixel-heading grid h-8 w-8 shrink-0 place-items-center border-2 text-[9px] text-[#0f0a1f] sm:h-9 sm:w-9 sm:text-[10px]" style={{ backgroundColor: meta.color, borderColor: meta.color }}>
          {meta.symbol}
        </span>
        <span className="font-pixel-text text-lg leading-none text-[#c5bddb]">
          {pct}%
        </span>
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-bold text-[#fff3ce]">
          {CATEGORY_LABEL[category]}
        </p>
        <AnimatedNumber
          value={amount}
          formatter={formatCurrency}
          className="mt-1 block text-xl leading-none text-[#ffd319] tabular-nums sm:text-2xl"
        />
      </div>

      <div
        aria-label={`${pct}% of spending`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={pct}
        className="h-2 border border-[#625773] bg-[#0f0a1f] p-px"
        role="progressbar"
      >
        <div
          className="h-full transition-[width] duration-700"
          style={{ width: `${pct}%`, backgroundColor: meta.color }}
        />
      </div>
      <span className="text-xs text-[#a99fbe]">
        {count} {count === 1 ? "item" : "items"}
      </span>
    </Link>
  );
}
