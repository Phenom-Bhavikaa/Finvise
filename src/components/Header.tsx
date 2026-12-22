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
    <header className="page-transition sticky top-0 z-30 mx-auto w-full max-w-5xl px-2 pt-3 pb-2 sm:px-6 sm:pt-4">
      <div className="flex items-center justify-between gap-2 border-2 border-[#ff3cac] bg-[#17102b]/95 px-2 py-2.5 shadow-[0_0_22px_rgba(255,60,172,0.12)] backdrop-blur-md sm:px-5">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2de2e6]"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center border-2 border-[#ffd319] bg-[#0f0a1f] font-pixel-heading text-[11px] text-[#ffd319]">
            F
          </span>
          <div className="min-w-0 leading-tight">
            <span className="font-pixel-heading block truncate text-[9px] tracking-tight text-[#fff3ce] sm:text-[11px]">
              Finvise
            </span>
            <span className="block text-base tracking-wider text-[#a99fbe]">
              ARCADE WALLET
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="flex shrink-0 items-center gap-1">
          <Link
            href="/"
            className={
              `arcade-button border-2 px-2 py-2 font-pixel-heading text-[7px] transition-all sm:px-3 sm:text-[8px] ${
                isHome
                  ? "border-[#ff3cac] bg-[#ff3cac] text-[#0f0a1f]"
                  : "border-[#625773] bg-[#17102b] text-[#c5bddb] hover:border-[#2de2e6] hover:text-[#2de2e6]"
              }`
            }
          >
            Home
          </Link>
          <Link
            href="/history"
            className={
              `arcade-button border-2 px-2 py-2 font-pixel-heading text-[7px] transition-all sm:px-3 sm:text-[8px] ${
                isHistory
                  ? "border-[#2de2e6] bg-[#12313a] text-[#2de2e6]"
                  : "border-transparent bg-transparent text-[#c5bddb] hover:border-[#2de2e6] hover:text-[#2de2e6]"
              }`
            }
          >
            History
          </Link>
          <button
            type="button"
            onClick={() => void handleSignOut()}
            disabled={isSigningOut}
            className="arcade-button border-2 border-[#625773] bg-[#17102b] px-2 py-2 font-pixel-heading text-[7px] text-[#c5bddb] transition-all hover:border-[#ff5964] hover:text-[#ff5964] disabled:cursor-wait disabled:opacity-60 sm:px-3 sm:text-[8px]"
          >
            {isSigningOut ? "..." : "OUT"}
          </button>
        </nav>
      </div>
      {errorMessage && (
        <p
          role="alert"
          className="mt-2 border border-[#ff5964] bg-[#321323] px-3 py-1 text-base text-[#ff8b91]"
        >
          {errorMessage}
        </p>
      )}
    </header>
  );
}
