"use client";

import { fd } from "@/lib/utils/formatters";

interface ProgressBarProps {
  used: number;
  capacity: number;
  unit?: string;
}

export function ProgressBar({ used, capacity, unit = "CBM" }: ProgressBarProps) {
  const pct = capacity > 0 ? (used / capacity) * 100 : 0;
  const color =
    pct < 85 ? "#10b981" : pct <= 100 ? "#f59e0b" : "#ef4444";

  return (
    <>
      <div className="h-[7px] bg-slate-100 rounded overflow-hidden mb-1">
        <div
          style={{ width: `${Math.min(pct, 100)}%`, background: color }}
          className="h-full rounded transition-all"
        />
      </div>
      <div className="flex justify-between text-[10px]">
        <span className="text-slate-500">
          {fd(used, 1)}/{fd(capacity, 1)} {unit}
        </span>
        <span style={{ color }} className="font-bold">
          {pct.toFixed(1)}%
        </span>
      </div>
    </>
  );
}
