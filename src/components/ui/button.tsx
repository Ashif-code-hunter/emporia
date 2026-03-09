"use client";

import { type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "danger" | "ghost";
  size?: "sm" | "md";
}

export function Button({
  children,
  variant = "default",
  size = "md",
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={cn(
        "inline-flex items-center gap-1 rounded-md font-semibold cursor-pointer transition-colors select-none",
        size === "sm" ? "px-2.5 py-1 text-[10px]" : "px-3.5 py-1.5 text-[11px]",
        variant === "primary" && "bg-blue-500 text-white border-none hover:bg-blue-600",
        variant === "danger"  && "bg-red-500 text-white border-none hover:bg-red-600",
        variant === "ghost"   && "bg-transparent text-blue-500 border-none hover:bg-blue-50",
        variant === "default" && "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
        disabled && "opacity-50 cursor-not-allowed pointer-events-none bg-slate-200 text-slate-400 border-none",
        className,
      )}
    >
      {children}
    </button>
  );
}
