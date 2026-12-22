import React, { Suspense } from "react";
import { HistoryView } from "@/components/HistoryView";

export default function HistoryPage() {
  return (
    <Suspense
      fallback={
        <div className="arcade-panel p-8 text-center text-lg text-[#2de2e6]">
          LOADING QUEST LOG...
        </div>
      }
    >
      <HistoryView />
    </Suspense>
  );
}

