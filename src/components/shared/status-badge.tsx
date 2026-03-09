"use client";

import { Badge } from "@/components/ui/badge";
import { SESSION_STATUS_COLORS, SESSION_STATUS_LABELS } from "@/lib/constants/status";
import type { SessionStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: SessionStatus }) {
  const color = SESSION_STATUS_COLORS[status] || "#666";
  return (
    <Badge
      t={SESSION_STATUS_LABELS[status] || status}
      c={color}
      b={color + "18"}
    />
  );
}
