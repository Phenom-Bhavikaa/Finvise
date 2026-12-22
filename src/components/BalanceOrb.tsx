"use client";

import type { PointerEvent } from "react";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { formatCurrency } from "@/lib/format";

interface BalanceOrbProps {
  balance: number | null;
}

export function BalanceOrb({ balance }: BalanceOrbProps) {
  function moveStrips(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const offset = (event.clientX - bounds.left) / bounds.width - 0.5;
    const strips = event.currentTarget.querySelectorAll<HTMLElement>(
      ".glass-strip"
    );
    strips.forEach((strip, index) => {
      const direction = index % 2 === 0 ? 1 : -1;
      strip.style.setProperty("--strip-shift", `${offset * direction * 12}px`);
    });
  }

  function resetStrips(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.querySelectorAll<HTMLElement>(".glass-strip").forEach(
      (strip) => strip.style.setProperty("--strip-shift", "0px")
    );
  }

  return (
    <div
      className="balance-stage"
      onPointerMove={moveStrips}
      onPointerLeave={resetStrips}
      aria-label="Current balance"
    >
      <div aria-hidden="true" className="balance-glow" />
      <div className="balance-orb">
        <div aria-hidden="true" className="glass-strips">
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index} className="glass-strip" />
          ))}
        </div>
        <div className="balance-orb-copy">
          <span className="text-sm font-medium tracking-wide text-white/85">
            Current balance
          </span>
          <span className="balance-orb-value">
            {balance === null ? (
              "—"
            ) : (
              <AnimatedNumber
                value={balance}
                formatter={formatCurrency}
                duration={1200}
              />
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
