"use client";

import Link from "next/link";
import React from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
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
      (transaction) =>
        transaction.type === "expense" && transaction.category === category
    );
    const amount = matching.reduce(
      (sum, transaction) => sum + transaction.amount,
      0
    );
    const percent =
      totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0;
    return { category, amount, count: matching.length, percent };
  });

  return (
    <section
      aria-label="Spending by category"
      className="flex flex-col gap-5 sm:gap-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="metric-label">Your activity</p>
          <h2 className="section-heading mt-1">Spending by category</h2>
        </div>
        <Link
          href="/history"
          className="black-pill inline-flex items-center px-5 py-2.5 text-sm font-semibold"
        >
          View history
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {summary.map(({ category, amount, count, percent }) => (
          <CategoryCard
            key={category}
            category={category}
            amount={amount}
            count={count}
            percent={percent}
          />
        ))}
      </div>
    </section>
  );
}

function CategoryCard({
  category,
  amount,
  count,
  percent,
}: {
  category: Category;
  amount: number;
  count: number;
  percent: number;
}) {
  const meta = CATEGORY_META[category];

  return (
    <Link
      href={`/history?category=${encodeURIComponent(category)}`}
      className="category-card flex min-w-0 flex-col gap-4 p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1f5c]/[0.07] text-xs font-bold text-[#0a1f5c]">
          {meta.symbol}
        </span>
        <span className="text-xs font-semibold tabular-nums text-[#6d7280]">
          {percent}%
        </span>
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-[#1c1c1c]">
          {CATEGORY_LABEL[category]}
        </p>
        <AnimatedNumber
          value={amount}
          formatter={formatCurrency}
          className="mt-1 block text-base font-semibold tabular-nums text-[#0a1f5c]"
        />
      </div>

      <div
        aria-label={`${percent}% of spending`}
        aria-valuemax={100}
        aria-valuemin={0}
        aria-valuenow={percent}
        className="category-progress"
        role="progressbar"
      >
        <span style={{ width: `${percent}%` }} />
      </div>
      <span className="text-xs text-[#6d7280]">
        {count} {count === 1 ? "transaction" : "transactions"}
      </span>
    </Link>
  );
}
