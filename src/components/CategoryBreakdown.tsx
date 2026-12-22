"use client";

import Link from "next/link";
import React from "react";
import { AnimatedNumber } from "./AnimatedNumber";
import { CategoryCreature } from "./OceanCreatures";
import { formatCurrency } from "@/lib/format";
import {
  CATEGORIES,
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
    const matching = transactions.filter((tx) => tx.category === category);
    const amount = matching.reduce((sum, tx) => sum + tx.amount, 0);
    const pct = totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0;
    return { category, amount, count: matching.length, pct };
  });

  return (
    <section
      aria-label="Spending by category jars"
      className="flex flex-col gap-4"
    >
      <div className="flex items-end justify-between px-1">
        <div>
          <h2 className="font-display text-xl font-semibold text-foam sm:text-2xl">
            Category jars
          </h2>
          <p className="text-xs text-foam/65 sm:text-sm">
            Each jar fills by its share of spending · Tap to dive in
          </p>
        </div>
        <Link
          href="/history"
          className="font-display text-xs font-medium text-aqua transition hover:text-foam sm:text-sm"
        >
          All history →
        </Link>
      </div>

      {/* Responsive jar shelf: 2 cols on phone, 3 on tablet, 5 on laptop */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {summary.map(({ category, amount, count, pct }) => (
          <CategoryJar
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

function CategoryJar({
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
  // Gentle visible scale: 0% stays nearly empty, non-zero fills prominently up to 88%
  const waterHeight = pct === 0 ? 4 : Math.min(88, Math.max(22, Math.round(pct * 2.1)));

  return (
    <Link
      href={`/history?category=${encodeURIComponent(category)}`}
      className="group glass-card flex flex-col items-center rounded-3xl p-3.5 transition duration-300 hover:-translate-y-1 hover:border-aqua/40 sm:p-4"
    >
      {/* Jar cork/lid */}
      <div
        aria-hidden="true"
        className="h-3 w-14 rounded-t-lg border border-foam/30 bg-gradient-to-b from-foam/30 to-ocean/70 shadow-[inset_0_1px_0_rgba(230,247,255,0.45)]"
      />
      <div
        aria-hidden="true"
        className="h-1.5 w-16 rounded-full border border-foam/25 bg-deep-navy/70"
      />

      {/* Glass jar body */}
      <div className="jar-glass relative mt-0.5 flex h-36 w-full max-w-[132px] flex-col items-center justify-end overflow-hidden rounded-b-[26px] rounded-t-xl">
        {/* Specular highlight streak */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 bottom-3 left-2 z-20 w-2.5 rounded-full bg-gradient-to-b from-foam/26 via-foam/10 to-transparent"
        />

        {/* Water fill inside the jar with seamless curved wave top */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 transition-[height] duration-700 ease-out"
          style={{ height: `${waterHeight}%` }}
        >
          <div className="animate-jar-wave absolute inset-x-0 -top-2.5 bottom-0 w-[200%]">
            <svg
              viewBox="0 0 600 180"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <linearGradient
                  id={`jarWater-${category.replace(/\s+/g, "-")}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={meta.waterTop} />
                  <stop offset="100%" stopColor={meta.waterBottom} />
                </linearGradient>
              </defs>
              <path
                d="M0,18 C75,4 150,32 225,18 C300,4 375,32 450,18 C525,4 575,26 600,18 L600,180 L0,180 Z"
                fill={`url(#jarWater-${category.replace(/\s+/g, "-")})`}
              />
              <path
                d="M0,18 C75,4 150,32 225,18 C300,4 375,32 450,18 C525,4 575,26 600,18"
                stroke="rgba(230, 247, 255, 0.36)"
                strokeWidth="2.4"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Share badge floating at top of jar */}
        <span className="font-display absolute top-2 right-2 z-20 rounded-full border border-foam/20 bg-deep-navy/55 px-2 py-0.5 text-[11px] font-semibold text-foam tabular-nums backdrop-blur-sm">
          {pct}%
        </span>

        {/* Creature SVG floating gracefully inside */}
        <div className="animate-creature-sway relative z-10 mb-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <CategoryCreature
            category={category}
            className="h-16 w-16 drop-shadow-[0_4px_10px_rgba(6,20,46,0.65)]"
          />
        </div>
      </div>

      {/* Label + coral spending figure */}
      <div className="mt-3 flex w-full flex-col items-center text-center">
        <span className="font-display text-sm font-semibold text-foam">
          {category}
        </span>
        <AnimatedNumber
          value={amount}
          formatter={formatCurrency}
          className="font-display mt-0.5 text-base font-semibold text-coral tabular-nums"
        />
        <span className="text-[11px] text-foam/55">
          {count} {count === 1 ? "item" : "items"}
        </span>
      </div>
    </Link>
  );
}
