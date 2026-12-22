import React, { Suspense } from "react";
import { HistoryView } from "@/components/HistoryView";

export default function HistoryPage() {
  return (
    <Suspense
      fallback={
        <div className="surface-card rounded-[28px] px-6 py-12 text-center text-[#0a1f5c]">
          Loading transaction history…
        </div>
      }
    >
      <HistoryView />
    </Suspense>
  );
}

