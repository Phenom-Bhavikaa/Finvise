"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isHistory = pathname === "/history";
  const isHome = pathname === "/";

  async function handleSignOut() {
    setErrorMessage(null);
    setIsSigningOut(true);
    try {
      const { error } = await createSupabaseBrowserClient().auth.signOut();
      if (error) throw error;
      router.replace("/login");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Unable to sign out."
      );
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <header className="site-header page-transition sticky top-3 z-30 mx-auto mt-3 flex w-[calc(100%-1.5rem)] max-w-6xl items-center justify-between gap-3 rounded-full px-3 py-2 sm:mt-5 sm:w-[calc(100%-4rem)] sm:px-6 sm:py-3">
      <Link
        href="/"
        className="flex min-w-0 items-center gap-2.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0047d6]"
      >
        <div className="min-w-0 leading-tight">
          <span className="block truncate text-base font-extrabold tracking-[-0.04em] text-[#0a1f5c] sm:text-lg">
            Finvise
          </span>
          <span className="hidden text-[10px] font-semibold tracking-[0.16em] text-[#6d7280] sm:block">
            PERSONAL FINANCE
          </span>
        </div>
      </Link>

      <nav
        aria-label="Primary"
        className="flex shrink-0 items-center gap-1.5 sm:gap-2"
      >
        <Link
          href="/"
          aria-current={isHome ? "page" : undefined}
          className={`black-pill px-3 py-2 text-xs font-semibold sm:px-4 sm:text-sm ${
            isHome ? "ring-2 ring-[#0047d6]/45 ring-offset-2 ring-offset-white/50" : ""
          }`}
        >
          Home
        </Link>
        <Link
          href="/history"
          aria-current={isHistory ? "page" : undefined}
          className={`black-pill px-3 py-2 text-xs font-semibold sm:px-4 sm:text-sm ${
            isHistory ? "ring-2 ring-[#0047d6]/45 ring-offset-2 ring-offset-white/50" : ""
          }`}
        >
          History
        </Link>
        <button
          type="button"
          onClick={() => void handleSignOut()}
          disabled={isSigningOut}
          className="black-pill px-3 py-2 text-xs font-semibold disabled:cursor-wait disabled:opacity-60 sm:px-4 sm:text-sm"
        >
          {isSigningOut ? "..." : "Sign out"}
        </button>
      </nav>
      {errorMessage && (
        <p
          role="alert"
          className="absolute right-4 top-full mt-2 rounded-xl border border-[#0047d6]/20 bg-white px-4 py-2 text-sm text-[#0a1f5c] shadow-lg"
        >
          {errorMessage}
        </p>
      )}
    </header>
  );
}
