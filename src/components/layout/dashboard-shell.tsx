"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { ToastNotification } from "@/components/shared/toast";
import { ModalsRoot } from "@/components/modals/modals-root";
import { useApp } from "@/providers/app-provider";

export function DashboardShell({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { toast } = useApp();

  return (
    <div className="flex h-screen font-sans bg-slate-50 text-slate-900 text-[12px] overflow-hidden">
      <ToastNotification toast={toast} />
      <ModalsRoot />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div
        className="flex-1 flex flex-col overflow-hidden transition-all duration-200"
        style={{ marginLeft: sidebarOpen ? 200 : 0 }}
      >
        <Topbar onMenuToggle={() => setSidebarOpen((v) => !v)} />
        <main className="flex-1 overflow-auto p-4">{children}</main>
      </div>
    </div>
  );
}
