"use client";

import { useRouter } from "next/navigation";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import {
  Package, DollarSign, AlertTriangle, CreditCard,
  TrendingUp, TrendingDown, ChevronRight,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RECEIVABLES } from "@/lib/constants/data";
import { fc } from "@/lib/utils/formatters";
import { PAYMENT_STATUS_COLORS } from "@/lib/constants/status";

const KPI = [
  { l: "Products",    v: "2,340",   s: "+15%", up: true,  icon: Package,       c: "#3b82f6", b: "#eff6ff" },
  { l: "Invoiced",    v: "¥128,450", s: "+8%",  up: true,  icon: DollarSign,    c: "#10b981", b: "#ecfdf5" },
  { l: "Outstanding", v: "¥30,250",  s: "-12%", up: false, icon: AlertTriangle, c: "#f59e0b", b: "#fffbeb" },
  { l: "Payable",     v: "¥40,000",  s: "-5%",  up: false, icon: CreditCard,    c: "#8b5cf6", b: "#f5f3ff" },
];

const REVENUE = [
  { m: "Jul", i: 18200, r: 15400, e: 3200 }, { m: "Aug", i: 27500, r: 24800, e: 4100 },
  { m: "Sep", i: 33100, r: 29700, e: 4800 }, { m: "Oct", i: 22400, r: 19600, e: 4100 },
  { m: "Nov", i: 42300, r: 38000, e: 5200 }, { m: "Dec", i: 51200, r: 44800, e: 6100 },
  { m: "Jan", i: 35800, r: 32500, e: 4800 }, { m: "Feb", i: 28450, r: 22200, e: 3900 },
];

const PIE_SESSIONS = [
  { n: "Active",   v: 5,  c: "#3b82f6" }, { n: "In Review", v: 3, c: "#f59e0b" },
  { n: "Assigned", v: 6,  c: "#8b5cf6" }, { n: "Closed",    v: 11, c: "#6b7280" },
];

const AGING = [
  { m: "MB", cur: 3200, d30: 1800, d60: 500,  d90: 1230, d120: 500 },
  { m: "IB", cur: 2045, d30: 500,  d60: 0,    d90: 0,    d120: 0   },
  { m: "AL", cur: 1200, d30: 0,    d60: 0,    d90: 1500, d120: 0   },
  { m: "DX", cur: 0,    d30: 2100, d60: 800,  d90: 400,  d120: 220 },
];

export default function DashboardPage() {
  const router = useRouter();
  const pending = RECEIVABLES.filter((r) => r.st !== "paid").slice(0, 4);

  return (
    <div>
      <h1 className="text-[17px] font-bold mb-3">Dashboard</h1>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
        {KPI.map((k, i) => (
          <Card key={i} className="p-3 cursor-pointer hover:shadow-md transition-shadow">
            <div className="flex justify-between mb-1.5">
              <span className="text-[9px] text-slate-500 font-semibold uppercase">{k.l}</span>
              <div style={{ background: k.b }} className="w-7 h-7 rounded-md flex items-center justify-center">
                <k.icon size={13} color={k.c} />
              </div>
            </div>
            <div className="text-[20px] font-bold mb-1">{k.v}</div>
            <span style={{ color: k.up ? "#10b981" : "#ef4444" }} className="text-[9px] font-semibold flex items-center gap-0.5">
              {k.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}{k.s}
            </span>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
        <Card className="p-3 md:col-span-2">
          <h3 className="text-[12px] font-bold mb-2">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={REVENUE} barGap={1}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 8, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `¥${v / 1000}k`} />
              <Tooltip formatter={(v) => fc(Number(v))} />
              <Bar dataKey="i" name="Invoiced" fill="#3b82f6" radius={[2, 2, 0, 0]} />
              <Bar dataKey="r" name="Received" fill="#10b981" radius={[2, 2, 0, 0]} />
              <Bar dataKey="e" name="Expenses" fill="#f59e0b" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-3">
          <h3 className="text-[12px] font-bold mb-2">Sessions</h3>
          <div className="flex items-center gap-3">
            <ResponsiveContainer width={110} height={110}>
              <PieChart>
                <Pie data={PIE_SESSIONS} cx="50%" cy="50%" innerRadius={30} outerRadius={50} dataKey="v" paddingAngle={2}>
                  {PIE_SESSIONS.map((e, i) => <Cell key={i} fill={e.c} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-1">
              {PIE_SESSIONS.map((e, i) => (
                <div key={i} className="flex items-center gap-1.5 text-[10px]">
                  <div style={{ background: e.c }} className="w-2 h-2 rounded-full" />
                  <span className="text-slate-600">{e.n}</span>
                  <span className="font-bold">{e.v}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Aging + Pending payments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card className="p-3">
          <h3 className="text-[12px] font-bold mb-3">Receivables Aging</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[10px]" style={{ minWidth: 400 }}>
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left py-1 text-slate-500 font-semibold">Customer</th>
                  {["Current", "31-60d", "61-90d", "91-120d", "120d+"].map((h) => (
                    <th key={h} className="text-right py-1 text-slate-500 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {AGING.map((row, i) => (
                  <tr key={i} className="border-b border-slate-50">
                    <td className="py-1.5 font-bold text-blue-500">{row.m}</td>
                    <td className="py-1.5 text-right">{row.cur ? fc(row.cur) : "—"}</td>
                    <td className="py-1.5 text-right">{row.d30 ? fc(row.d30) : "—"}</td>
                    <td className="py-1.5 text-right">{row.d60 ? fc(row.d60) : "—"}</td>
                    <td className="py-1.5 text-right">{row.d90 ? fc(row.d90) : "—"}</td>
                    <td className="py-1.5 text-right">{row.d120 ? fc(row.d120) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-3">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[12px] font-bold">Pending Payments</h3>
            <button onClick={() => router.push("/accounting")} className="text-[10px] text-blue-500 hover:underline flex items-center gap-0.5">
              View all <ChevronRight size={11} />
            </button>
          </div>
          {pending.map((r) => (
            <div key={r.id} className="flex justify-between items-center py-1.5 border-b border-slate-50">
              <div>
                <div className="text-[11px] font-semibold">{r.inv}</div>
                <div className="text-[9px] text-slate-400">{r.cn} · {r.dt}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-red-500">{fc(r.os)}</span>
                <Badge t={r.st === "partial" ? "Part" : "Due"} c={PAYMENT_STATUS_COLORS[r.st]} b={PAYMENT_STATUS_COLORS[r.st] + "22"} />
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
