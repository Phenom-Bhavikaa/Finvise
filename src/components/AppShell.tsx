"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { FinviseProvider } from "@/components/FinviseProvider";
import { Header } from "@/components/Header";

export function AppShell({ children }: { children: ReactNode }) {
  const isLoginPage = usePathname() === "/login";

  return (
    <div className="relative flex min-h-dvh flex-1 flex-col">
      {isLoginPage ? (
        <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-10 sm:px-8 sm:py-16">
          {children}
        </main>
      ) : (
        <FinviseProvider>
          <Header />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-6 sm:px-8 sm:pt-10">
            {children}
          </main>
        </FinviseProvider>
      )}
    </div>
  );
}
