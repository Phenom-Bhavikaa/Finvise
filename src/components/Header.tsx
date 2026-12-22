"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export function Header() {
  const pathname = usePathname();
  const isHistory = pathname === "/history";

  return (
    <header className="sticky top-0 z-30 mx-auto w-full max-w-5xl px-4 pt-4 pb-2 sm:px-6">
      <div className="header-glass flex items-center justify-between rounded-2xl px-4 py-2.5 sm:px-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-aqua/70"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-foam/25 bg-ocean/70 shadow-[inset_0_1px_0_rgba(230,247,255,0.28)]">
            <svg
              viewBox="0 0 28 20"
              fill="none"
              className="animate-gentle-bob h-5 w-6"
              aria-hidden="true"
            >
              <path
                d="M2 8.5C6 4.5 10 4.5 14 8.5C18 12.5 22 12.5 26 8.5"
                stroke="#4FD1C5"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M2 14C6 10 10 10 14 14C18 18 22 18 26 14"
                stroke="#E6F7FF"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeOpacity="0.82"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="font-display block text-lg font-semibold tracking-tight text-foam">
              Finvise
            </span>
            <span className="block text-[11px] text-foam/65">
              Calm ocean tracker
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center gap-1 rounded-xl border border-foam/14 bg-deep-navy/55 p-1"
        >
          <Link
            href="/"
            className={`font-display rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all ${
              !isHistory
                ? "bg-aqua/22 text-foam shadow-sm ring-1 ring-aqua/40"
                : "text-foam/70 hover:text-foam"
            }`}
          >
            Home
          </Link>
          <Link
            href="/history"
            className={`font-display rounded-lg px-3.5 py-1.5 text-sm font-medium transition-all ${
              isHistory
                ? "bg-aqua/22 text-foam shadow-sm ring-1 ring-aqua/40"
                : "text-foam/70 hover:text-foam"
            }`}
          >
            History
          </Link>
        </nav>
      </div>
    </header>
  );
}
