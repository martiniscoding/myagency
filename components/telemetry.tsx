"use client";

import { useEffect, useState } from "react";

const START_SECONDS = 14 * 60 + 32; // T+00:14:32, as drawn

function format(total: number) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

/**
 * Mission-clock flourish in the hero. Renders the exact values from the
 * design on the server, then ticks once mounted (unless the visitor has
 * asked for reduced motion).
 */
export function Telemetry({ className = "" }: { className?: string }) {
  const [seconds, setSeconds] = useState(START_SECONDS);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setSeconds((v) => v + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div
      className={`font-mono text-[10px] leading-[1.65] tracking-[0.14em] text-muted-soft ${className}`}
      aria-hidden="true"
    >
      <div>T+{format(seconds)}</div>
    </div>
  );
}
