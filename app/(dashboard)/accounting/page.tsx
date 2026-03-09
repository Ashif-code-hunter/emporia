"use client";

import { useState } from "react";
import { Plus, DollarSign, TrendingDown, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/providers/app-provider";
import { EXPENSES, RECEIVABLES, SESSIONS, SHOP_PAYMENTS } from "@/lib/constants/data";
import { PAYMENT_STATUS_COLORS } from "@/lib/constants/status";
import { fc } from "@/lib/utils/formatters";

const TABS = [
  { id: "expenses",     l: "Expenses",     icon: TrendingDown },
  { id: "receivables",  l: "Receivables",  icon: TrendingUp },
  { id: "payables",     l: "Payables",     icon: DollarSign },
];

export default function AccountingPage() {
  const { openModal } = useApp();
  const [tab, setTab] = useState("expenses");
  const [custFilter, setCustFilter] = useState("");
  const [tyFilter, setTyFilter] = useState("");

  const filteredExp = EXPENSES.filter((e) => {
    if (custFilter && e.cu !== custFilter) return false;
    if (tyFilter && e.ty !== tyFilter) return false;
    return true;
  });

  const totalExp = filteredExp.reduce((s, e) => s + e.am, 0);
  const totalRec = RECEIVABLES.reduce((s, r) => s + r.au, 0);
  const totalOS  = RECEIVABLES.reduce((s, r) => s + r.os, 0);
  const totalPd  = RECEIVABLES.reduce((s, r) => s + r.pd, 0);

  const expTypes = [...new Set(EXPENSES.map((e) => e.ty))];
  const custCodes = [...new Set(EXPENSES.map((e) => e.cu))];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-[17px] font-bold m-0">Accounting</h1>
        <div className="flex gap-2">
          {tab === "expenses"    && <Button variant="primary" onClick={() => openModal("add-expense")}><Plus size={12} />Add Expense</Button>}
          {tab === "receivables" && <Button variant="primary" onClick={() => openModal("record-payment")}><Plus size={12} />Record Payment</Button>}
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {[
          { l: "Total Expenses",  v: fc(EXPENSES.reduce((s, e) => s + e.am, 0)), c: "#ef4444", b: "#fef2f2" },
          { l: "Total Invoiced",  v: fc(totalRec),                                c: "#3b82f6", b: "#eff6ff" },
          { l: "Total Received",  v: fc(totalPd),                                 c: "#10b981", b: "#ecfdf5" },
          { l: "Outstanding",     v: fc(totalOS),                                 c: "#f59e0b", b: "#fffbeb" },
        ].map((k, i) => (
          <Card key={i} className="p-3">
            <div className="text-[9px] text-slate-500 font-semibold uppercase mb-1">{k.l}</div>
            <div className="text-[18px] font-bold" style={{ color: k.c }}>{k.v}</div>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b-2 border-slate-200 mb-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-medium border-none bg-transparent cursor-pointer"
            style={{
              color: tab === t.id ? "#3b82f6" : "#64748b",
              fontWeight: tab === t.id ? 700 : 500,
              borderBottom: tab === t.id ? "2px solid #3b82f6" : "2px solid transparent",
              marginBottom: -2,
            }}
          >
            <t.icon size={12} />{t.l}
          </button>
        ))}
      </div>

      {/* EXPENSES TAB */}
      {tab === "expenses" && (
        <>
          <div className="flex gap-2 mb-3 flex-wrap items-center">
            <select value={custFilter} onChange={(e) => setCustFilter(e.target.value)} className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] bg-white">
              <option value="">All Customers</option>
              {custCodes.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={tyFilter} onChange={(e) => setTyFilter(e.target.value)} className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] bg-white">
              <option value="">All Types</option>
              {expTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <span className="text-[11px] text-slate-500 ml-1">Total: <strong>{fc(totalExp)}</strong></span>
          </div>
          <Card className="p-0 overflow-hidden">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  {["Date", "Customer", "Type", "Description", "Amount", "Currency"].map((h) => (
                    <th key={h} className="text-left px-3 py-2 text-[9px] font-semibold text-slate-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredExp.map((e) => (
                  <tr key={e.id} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="px-3 py-2 text-slate-500">{e.dt}</td>
                    <td className="px-3 py-2"><Badge t={e.cu} c="#6366f1" b="#eef2ff" /></td>
                    <td className="px-3 py-2"><Badge t={e.ty} c="#f59e0b" b="#fffbeb" /></td>
                    <td className="px-3 py-2 text-slate-700">{e.ds}</td>
                    <td className="px-3 py-2 font-bold">{fc(e.am)}</td>
                    <td className="px-3 py-2 text-slate-400">{e.cr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredExp.length === 0 && (
              <div className="py-10 text-center text-slate-400 text-[11px]">No expenses found</div>
            )}
          </Card>
        </>
      )}

      {/* RECEIVABLES TAB */}
      {tab === "receivables" && (
        <>
          {/* Aging summary */}
          <div className="grid grid-cols-5 gap-2 mb-3">
            {[
              { l: "Current",  v: 6445,  c: "#10b981" },
              { l: "31-60d",   v: 4300,  c: "#f59e0b" },
              { l: "61-90d",   v: 1300,  c: "#f97316" },
              { l: "91-120d",  v: 2730,  c: "#ef4444" },
              { l: "120d+",    v: 720,   c: "#991b1b" },
            ].map((a, i) => (
              <Card key={i} className="p-2.5 text-center">
                <div className="text-[9px] text-slate-400 font-semibold uppercase mb-0.5">{a.l}</div>
                <div className="text-[14px] font-bold" style={{ color: a.c }}>{fc(a.v)}</div>
              </Card>
            ))}
          </div>

          <Card className="p-0 overflow-hidden">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  {["Invoice", "Date", "Container", "Customer", "Amount", "Paid", "O/S", "Status"].map((h) => (
                    <th key={h} className="text-left px-3 py-2 text-[9px] font-semibold text-slate-400 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RECEIVABLES.map((r) => (
                  <tr key={r.id} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="px-3 py-2 font-bold text-blue-500">{r.inv}</td>
                    <td className="px-3 py-2 text-slate-500">{r.dt}</td>
                    <td className="px-3 py-2 font-mono text-[10px] text-slate-600">{r.cn}</td>
                    <td className="px-3 py-2"><Badge t={r.cu} c="#6366f1" b="#eef2ff" /></td>
                    <td className="px-3 py-2 font-semibold">{fc(r.au)}</td>
                    <td className="px-3 py-2 text-green-600">{r.pd > 0 ? fc(r.pd) : "—"}</td>
                    <td className="px-3 py-2 font-bold" style={{ color: r.os > 0 ? "#ef4444" : "#10b981" }}>
                      {r.os > 0 ? fc(r.os) : "✓"}
                    </td>
                    <td className="px-3 py-2">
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
          </Card>
        </>
      )}

      {/* PAYABLES TAB */}
      {tab === "payables" && (
        <>
          {/* KPI row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {[
              { l: "Total Amount",  v: fc(SHOP_PAYMENTS.reduce((s, r) => s + r.am, 0)) },
              { l: "Net Payable",   v: fc(SHOP_PAYMENTS.reduce((s, r) => s + r.nt, 0)) },
              { l: "Total Paid",    v: fc(SHOP_PAYMENTS.reduce((s, r) => s + r.pd, 0)), c: "#10b981" },
              { l: "Outstanding",  v: fc(SHOP_PAYMENTS.reduce((s, r) => s + r.os, 0)), c: "#ef4444" },
            ].map((k, i) => (
              <Card key={i} className="p-3 text-center">
                <div className="text-[9px] text-slate-400 font-semibold uppercase mb-1">{k.l}</div>
                <div className="text-[18px] font-bold" style={{ color: k.c || "#0f172a" }}>{k.v}</div>
              </Card>
            ))}
          </div>

          {/* Per-session shop payables */}
          {SESSIONS.slice(0, 2).map((s) => (
            <Card key={s.id} className="mb-3 p-3">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <span className="bg-linear-to-br from-blue-500 to-violet-500 text-white px-1.5 py-0.5 rounded text-[9px] font-bold">{s.cust.px}</span>
                  <span className="font-semibold text-[12px]">{s.dt}</span>
                </div>
              </div>
              <div className="border border-slate-200 rounded-lg overflow-hidden text-[10px]">
                <div className="grid bg-amber-50 border-b border-amber-200 px-2 py-1 font-bold text-[8px] text-amber-800 uppercase" style={{ gridTemplateColumns: "40px 1fr 70px 55px 70px 60px 70px 80px" }}>
                  <span>Sh</span><span>Shop</span>
                  <span className="text-right">Amount</span>
                  <span className="text-right">Cm%</span>
                  <span className="text-right">Net</span>
                  <span className="text-right">Paid</span>
                  <span className="text-right">O/S</span>
                  <span className="text-center">Status</span>
                </div>
                {SHOP_PAYMENTS.map((r) => (
                  <div key={r.id} className="grid border-b border-slate-50 px-2 py-1.5 items-center hover:bg-slate-50" style={{ gridTemplateColumns: "40px 1fr 70px 55px 70px 60px 70px 80px" }}>
                    <span className="font-bold text-blue-500">{r.sc}</span>
                    <span>{r.sn}</span>
                    <span className="text-right">{fc(r.am)}</span>
                    <span className="text-right text-slate-400">{r.cm}%</span>
                    <span className="text-right font-semibold">{fc(r.nt)}</span>
                    <span className="text-right">{fc(r.pd)}</span>
                    <span className="text-right font-bold" style={{ color: r.os > 0 ? "#ef4444" : "#10b981" }}>{fc(r.os)}</span>
                    <span className="flex justify-center">
                      <Badge
                        t={r.st === "paid" ? "Paid" : r.st === "partial" ? "Part" : "Due"}
                        c={PAYMENT_STATUS_COLORS[r.st]}
                        b={PAYMENT_STATUS_COLORS[r.st] + "22"}
                      />
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </>
      )}
    </div>
  );
}
