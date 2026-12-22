import React, { Suspense } from "react";
import { HistoryView } from "@/components/HistoryView";

export default function HistoryPage() {
  return (
    <Suspense
      fallback={
        <div className="glass-card rounded-3xl p-8 text-center text-sm text-sky-200/70">
          Loading history…
        </div>
      }
    >
      <HistoryView />
    </Suspense>
  );
}

