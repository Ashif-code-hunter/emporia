"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronRight, Package,
  Store, Ship, CreditCard, FileText, Anchor,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MasterTable } from "@/components/master-table/master-table";
import { ContainersTab } from "@/components/containers/containers-tab";
import { PaymentListTab } from "@/components/payment-list/payment-list-tab";
import { DocumentsTab } from "@/components/documents/documents-tab";
import { ShopsTab } from "@/components/shops/shops-tab";
import { ShippingTab } from "@/components/shipping/shipping-tab";
import { useApp } from "@/providers/app-provider";
import { SESSIONS } from "@/lib/constants/data";
import { fc } from "@/lib/utils/formatters";
import { SESSION_STATUS_LABELS, SESSION_STATUS_COLORS } from "@/lib/constants/status";


import type { SessionStatus } from "@/lib/types";

export default function SessionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { openModal, showToast } = useApp();
  const session = SESSIONS.find((s) => s.id === id) || SESSIONS[0];
  const [activeTab, setActiveTab] = useState("master");
  const [sessionStatus, setSessionStatus] = useState<SessionStatus>(session.st);
  const mode = session.sm;
  const unitLabel = mode?.includes("lcl") ? "Boxes" : "Containers";

  const TABS = [
    { id: "master",     label: "Master Table",  icon: Package },
    { id: "shops",      label: "Shops",         icon: Store },
    { id: "containers", label: unitLabel,        icon: Ship },
    { id: "payments",   label: "Payment List",   icon: CreditCard },
    { id: "documents",  label: "Documents",     icon: FileText },
    { id: "shipping",   label: "Shipping Docs", icon: Anchor },
  ];

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 mb-3 text-[11px] text-slate-400">
        <span className="cursor-pointer text-blue-500 hover:underline" onClick={() => router.push("/sessions")}>Sessions</span>
        <ChevronRight size={10} />
        <span className="font-semibold text-slate-900">{session.cust.px} — {session.dt}</span>
      </div>

      {/* Header card */}
      <Card className="mb-3 p-3">
        <div className="flex justify-between items-start flex-wrap gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="bg-linear-to-br from-blue-500 to-violet-500 text-white px-1.5 py-0.5 rounded text-[10px] font-bold">{session.cust.px}</span>
              <span className="text-[13px] font-bold">{session.cust.nm}</span>
              <select
                value={sessionStatus}
                onChange={(e) => {
                  const st = e.target.value as SessionStatus;
                  setSessionStatus(st);
                  showToast(`Status: ${SESSION_STATUS_LABELS[st]}`);
                }}
                className="text-[9px] font-bold cursor-pointer rounded px-1.5 py-0.5"
                style={{
                  border: `2px solid ${SESSION_STATUS_COLORS[sessionStatus] || "#e2e8f0"}`,
                  background: (SESSION_STATUS_COLORS[sessionStatus] || "#666") + "18",
                  color: SESSION_STATUS_COLORS[sessionStatus] || "#666",
                }}
              >
                {Object.entries(SESSION_STATUS_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
              {mode && (
                <Badge
                  t={mode === "fcl" ? "📦 FCL" : mode === "lcl_sea" ? "📦 LCL Sea" : "✈ LCL Air"}
                  c="#6366f1"
                  b="#eef2ff"
                />
              )}
            </div>
            <div className="flex gap-3 text-[10px] text-slate-500 flex-wrap">
              <span>Shops: <b className="text-slate-900">{session.sh}</b></span>
              <span>Products: <b className="text-slate-900">{session.pr}</b></span>
              <span>Total: <b className="text-slate-900">{fc(session.cny)}</b></span>
              <span>CBM: <b className="text-slate-900">{session.cbm.toFixed(1)}</b></span>
            </div>
          </div>
          <Button size="sm" variant="danger" onClick={() => openModal("close-session")}>
            Close Session
          </Button>
        </div>
      </Card>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-3">
        {[
          { l: "Shops",    v: session.sh,          c: "#3b82f6" },
          { l: "Products", v: session.pr,           c: "#8b5cf6" },
          { l: "Value",    v: fc(session.cny),      c: "#10b981" },
          { l: "CBM",      v: session.cbm.toFixed(1) + "m³", c: "#f59e0b" },
          { l: "Cont.",    v: session.cn,           c: "#6b7280" },
        ].map((k, i) => (
          <Card key={i} className="p-2.5">
            <div className="text-[9px] text-slate-400 font-semibold uppercase mb-0.5">{k.l}</div>
            <div className="text-[15px] font-bold" style={{ color: k.c }}>{k.v}</div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b-2 border-slate-200 mb-3 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex items-center gap-1.5 px-3 py-2 text-[11px] font-medium border-none bg-transparent cursor-pointer whitespace-nowrap shrink-0"
            style={{
              color: activeTab === tab.id ? "#3b82f6" : "#64748b",
              fontWeight: activeTab === tab.id ? 700 : 500,
              borderBottom: activeTab === tab.id ? "2px solid #3b82f6" : "2px solid transparent",
              marginBottom: -2,
            }}
          >
            <tab.icon size={12} />{tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "master"     && <MasterTable />}
      {activeTab === "shops"      && <ShopsTab session={session} />}
      {activeTab === "containers" && <ContainersTab session={session} />}
      {activeTab === "payments"   && <PaymentListTab />}
      {activeTab === "documents"  && <DocumentsTab session={session} />}
      {activeTab === "shipping"   && <ShippingTab />}
    </div>
  );
}
