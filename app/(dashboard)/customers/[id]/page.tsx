"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, Edit3, Package, DollarSign, Receipt, FileText,
  ChevronRight,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid,
} from "recharts";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { useApp } from "@/providers/app-provider";
import { CUSTOMERS, SESSIONS, RECEIVABLES, EXPENSES } from "@/lib/constants/data";
import { fc } from "@/lib/utils/formatters";
import { PAYMENT_STATUS_COLORS } from "@/lib/constants/status";

const TABS = [
  { id: "sessions",  l: "Sessions",  icon: Package },
  { id: "payments",  l: "Payments",  icon: DollarSign },
  { id: "expenses",  l: "Expenses",  icon: Receipt },
  { id: "documents", l: "Documents", icon: FileText },
];

const AGING_DATA = [
  { l: "Current", v: 3200, c: "#10b981" }, { l: "31-60d", v: 1800, c: "#f59e0b" },
  { l: "61-90d", v: 500, c: "#f97316" },   { l: "91-120d", v: 1230, c: "#ef4444" },
  { l: "120d+", v: 500, c: "#991b1b" },
];

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { openModal } = useApp();
  const [activeTab, setActiveTab] = useState("sessions");

  const customer = CUSTOMERS.find((c) => c.id === id) || CUSTOMERS[0];
  const customerSessions = SESSIONS.filter((s) => s.cust.id === customer.id);
  const customerReceivables = RECEIVABLES.filter((r) => r.cu === customer.px);
  const customerExpenses = EXPENSES.filter((e) => e.cu === customer.px);

  const totalInvoiced = customerReceivables.reduce((s, r) => s + r.au, 0);
  const totalPaid = customerReceivables.reduce((s, r) => s + r.pd, 0);
  const totalOS = customerReceivables.reduce((s, r) => s + r.os, 0);

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 text-[11px] text-slate-400">
        <span className="cursor-pointer text-blue-500 hover:underline" onClick={() => router.push("/customers")}>
          Customers
        </span>
        <ChevronRight size={10} />
        <span className="font-semibold text-slate-900">{customer.nm}</span>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
            <ArrowLeft size={14} />
          </button>
          <span className="bg-linear-to-br from-blue-500 to-violet-500 text-white px-2.5 py-1 rounded text-[13px] font-extrabold">{customer.px}</span>
          <div>
            <h1 className="text-[16px] font-bold m-0">{customer.nm}</h1>
            <p className="text-[11px] text-slate-400 m-0">{customer.addr}</p>
          </div>
        </div>
        <Button variant="default" onClick={() => openModal("add-customer")}>
          <Edit3 size={11} /> Edit
        </Button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {[
          { l: "Sessions",   v: customerSessions.length,  c: "#3b82f6", b: "#eff6ff" },
          { l: "Invoiced",   v: fc(totalInvoiced),         c: "#10b981", b: "#ecfdf5" },
          { l: "Received",   v: fc(totalPaid),             c: "#8b5cf6", b: "#f5f3ff" },
          { l: "O/S",        v: fc(totalOS),               c: "#ef4444", b: "#fef2f2" },
        ].map((k, i) => (
          <Card key={i} className="p-3">
            <div className="text-[9px] text-slate-500 font-semibold uppercase mb-1">{k.l}</div>
            <div className="text-[18px] font-bold" style={{ color: k.c }}>{k.v}</div>
          </Card>
        ))}
      </div>

      {/* Aging + info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <Card className="p-3 md:col-span-2">
          <h3 className="text-[12px] font-bold mb-2">Aging Analysis</h3>
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={AGING_DATA} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="l" tick={{ fontSize: 8, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis hide />
                  <Tooltip formatter={(v) => fc(Number(v))} />
                  <Bar dataKey="v" name="Amount" radius={[3, 3, 0, 0]}>
                    {AGING_DATA.map((e, i) => (
                      <rect key={i} fill={e.c} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="text-[10px] flex flex-col gap-1.5 pt-1">
              {AGING_DATA.map((a, i) => (
                <div key={i} className="flex items-center gap-1.5 justify-between gap-x-4">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: a.c }} />
                    <span className="text-slate-500">{a.l}</span>
                  </div>
                  <span className="font-bold">{fc(a.v)}</span>
                </div>
              ))}
              <div className="pt-1 border-t border-slate-100 font-bold text-[11px]">
                Total: <span className="text-red-500">{fc(AGING_DATA.reduce((s, a) => s + a.v, 0))}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-3">
          <h3 className="text-[12px] font-bold mb-2">Customer Info</h3>
          <div className="flex flex-col gap-1.5 text-[10px]">
            {[
              ["Code", customer.px],
              ["Currency", customer.cur],
              ["IEC", customer.iec || "—"],
              ["Status", customer.st],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1 border-b border-slate-50">
                <span className="text-slate-400">{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b-2 border-slate-200 mb-3">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-medium border-none bg-transparent cursor-pointer border-b-2 -mb-0.5 ${
              activeTab === tab.id
                ? "text-blue-500 font-bold border-b-2 border-blue-500"
                : "text-slate-500 border-transparent hover:text-slate-700"
            }`}
            style={{ borderBottom: activeTab === tab.id ? "2px solid #3b82f6" : "2px solid transparent" }}
          >
            <tab.icon size={12} />{tab.l}
          </button>
        ))}
      </div>

      {/* Tab: Sessions */}
      {activeTab === "sessions" && (
        <Card className="p-0 overflow-hidden">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Session</th>
                <th className="text-left px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Date</th>
                <th className="text-left px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Status</th>
                <th className="text-right px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Shops</th>
                <th className="text-right px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Products</th>
                <th className="text-right px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Value</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {customerSessions.map((s) => (
                <tr
                  key={s.id}
                  className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer"
                  onClick={() => router.push(`/sessions/${s.id}`)}
                >
                  <td className="px-3 py-2 font-bold text-blue-500">{s.id.toUpperCase()}</td>
                  <td className="px-3 py-2 text-slate-500">{s.dt}</td>
                  <td className="px-3 py-2"><StatusBadge status={s.st} /></td>
                  <td className="px-3 py-2 text-right">{s.sh}</td>
                  <td className="px-3 py-2 text-right">{s.pr}</td>
                  <td className="px-3 py-2 text-right font-semibold">{fc(s.cny)}</td>
                  <td className="px-3 py-2"><ChevronRight size={12} color="#94a3b8" /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {customerSessions.length === 0 && (
            <div className="py-8 text-center text-slate-400 text-[11px]">No sessions found</div>
          )}
        </Card>
      )}

      {/* Tab: Payments */}
      {activeTab === "payments" && (
        <Card className="p-0 overflow-hidden">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th className="text-left px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Invoice</th>
                <th className="text-left px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Date</th>
                <th className="text-left px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Container</th>
                <th className="text-right px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Amount</th>
                <th className="text-right px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Paid</th>
                <th className="text-right px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">O/S</th>
                <th className="text-center px-3 py-2 text-[9px] font-semibold text-slate-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {customerReceivables.map((r) => (
                <tr key={r.id} className="border-b border-slate-50">
                  <td className="px-3 py-2 font-bold text-blue-500">{r.inv}</td>
                  <td className="px-3 py-2 text-slate-500">{r.dt}</td>
                  <td className="px-3 py-2 text-slate-600">{r.cn}</td>
                  <td className="px-3 py-2 text-right">{fc(r.au)}</td>
                  <td className="px-3 py-2 text-right text-green-600">{fc(r.pd)}</td>
                  <td className="px-3 py-2 text-right font-bold" style={{ color: r.os > 0 ? "#ef4444" : "#10b981" }}>
                    {r.os > 0 ? fc(r.os) : "—"}
                  </td>
                  <td className="px-3 py-2 text-center">
                    <Badge
                      t={r.st === "paid" ? "Paid" : r.st === "partial" ? "Partial" : "Unpaid"}
                      c={PAYMENT_STATUS_COLORS[r.st]}
                      b={PAYMENT_STATUS_COLORS[r.st] + "22"}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {customerReceivables.length === 0 && (
            <div className="py-8 text-center text-slate-400 text-[11px]">No payments found</div>
          )}
        </Card>
      )}

      {/* Tab: Expenses */}
      {activeTab === "expenses" && (
        <Card className="p-0 overflow-hidden">
          <div className="divide-y divide-slate-50">
            {customerExpenses.map((e) => (
              <div key={e.id} className="flex justify-between items-center px-3 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400">{e.dt}</span>
                  <Badge t={e.ty} c="#6366f1" b="#eef2ff" />
                  <span className="text-[11px] text-slate-700">{e.ds}</span>
                </div>
                <span className="font-bold text-[11px]">{fc(e.am)}</span>
              </div>
            ))}
            {customerExpenses.length === 0 && (
              <div className="py-8 text-center text-slate-400 text-[11px]">No expenses found</div>
            )}
          </div>
        </Card>
      )}

      {/* Tab: Documents */}
      {activeTab === "documents" && (
        <Card className="p-6 text-center text-slate-400 text-[11px]">
          <FileText size={28} className="mx-auto mb-2 opacity-30" />
          Documents for {customer.nm} will appear here
        </Card>
      )}
    </div>
  );
}
