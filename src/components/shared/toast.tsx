"use client";

import { Check } from "lucide-react";
import type { Toast } from "@/lib/types";

export function ToastNotification({ toast }: { toast: Toast | null }) {
  if (!toast) return null;
  return (
    <div
      style={{ background: toast.y === "success" ? "#10b981" : "#ef4444" }}
      className="fixed top-3 right-3 z-9999 px-4 py-2.5 rounded-lg text-white text-[11px] font-semibold shadow-xl flex items-center gap-1.5"
    >
      <Check size={13} />
      {toast.m}
    </div>
  );
}
