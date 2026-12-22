"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { ArcadeBackdrop } from "@/components/ArcadeBackdrop";
import { FinviseProvider } from "@/components/FinviseProvider";
import { Header } from "@/components/Header";

export function AppShell({ children }: { children: ReactNode }) {
  const isLoginPage = usePathname() === "/login";

  return (
    <>
      <ArcadeBackdrop />
      {isLoginPage ? (
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-3 pb-16 sm:px-6 sm:pt-5">
          {children}
        </main>
      ) : (
        <FinviseProvider>
          <Header />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-3 pb-16 sm:px-6 sm:pt-5">
            {children}
          </main>
        </FinviseProvider>
      )}
    </>
  );
}
