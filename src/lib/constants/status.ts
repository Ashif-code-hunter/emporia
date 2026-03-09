import type { SessionStatus, PaymentStatus } from "@/lib/types";

export const SESSION_STATUS_COLORS: Record<SessionStatus, string> = {
  active: "#3b82f6",
  in_review: "#f59e0b",
  container_assigned: "#8b5cf6",
  docs_generated: "#6366f1",
  finance_verified: "#10b981",
  shipping_completed: "#14b8a6",
  closed: "#6b7280",
};

export const SESSION_STATUS_LABELS: Record<SessionStatus, string> = {
  active: "Active",
  in_review: "In Review",
  container_assigned: "Container Assigned",
  docs_generated: "Docs Generated",
  finance_verified: "Finance Verified",
  shipping_completed: "Shipping Completed",
  closed: "Closed",
};

export const PAYMENT_STATUS_COLORS: Record<PaymentStatus, string> = {
  unpaid: "#ef4444",
  partial: "#f59e0b",
  paid: "#10b981",
};

export const NOTE_COLORS: Record<string, string> = {
  red: "#ef4444",
  black: "#0f172a",
  blue: "#3b82f6",
};
