"use client";

import { type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className, ...props }: InputProps) {
  return (
    <div className="mb-2.5">
      {label && (
        <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">
          {label}
        </label>
      )}
      <input
        {...props}
        className={cn(
          "w-full px-2.5 py-1.5 rounded-md border border-slate-200 text-[11px] outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 box-border bg-white",
          className,
        )}
      />
    </div>
  );
}
