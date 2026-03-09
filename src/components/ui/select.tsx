"use client";

import { type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface SelectOption {
  v: string;
  l: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
}

export function Select({ label, options, className, ...props }: SelectProps) {
  return (
    <div className="mb-2.5">
      {label && (
        <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
          {label}
        </label>
      )}
      <select
        {...props}
        className={cn(
          "w-full px-2.5 py-1.5 rounded-md border border-slate-200 text-[11px] outline-none focus:border-blue-400 bg-white box-border",
          className,
        )}
      >
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.l}
          </option>
        ))}
      </select>
    </div>
  );
}
