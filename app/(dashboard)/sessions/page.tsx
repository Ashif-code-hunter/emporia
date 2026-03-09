"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Plus, ChevronRight, Filter } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { useApp } from "@/providers/app-provider";
import { SESSIONS, CUSTOMERS } from "@/lib/constants/data";
import { fc } from "@/lib/utils/formatters";

export default function SessionsPage() {
  const router = useRouter();
  const { openModal } = useApp();
  const [search, setSearch] = useState("");
  const [custFilter, setCustFilter] = useState("");
  const [d1, setD1] = useState("");
  const [d2, setD2] = useState("");

  const filtered = SESSIONS.filter((s) => {
    if (custFilter && s.cust.id !== custFilter) return false;
    if (d1 && s.dt < d1) return false;
    if (d2 && s.dt > d2) return false;
    if (search && !s.cust.nm.toLowerCase().includes(search.toLowerCase()) && !s.id.includes(search)) return false;
    return true;
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-[17px] font-bold m-0">Sessions</h1>
          <p className="text-[11px] text-slate-400 m-0">{SESSIONS.length} total sessions</p>
        </div>
        <Button variant="primary" onClick={() => openModal("create-session")}>
          <Plus size={12} /> New Session
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white flex-1 min-w-[160px]">
          <Search size={13} color="#94a3b8" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sessions..."
            className="border-none outline-none text-[11px] w-full bg-transparent"
          />
        </div>
        <select
          value={custFilter}
          onChange={(e) => setCustFilter(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] bg-white"
        >
          <option value="">All Customers</option>
          {CUSTOMERS.map((c) => (
            <option key={c.id} value={c.id}>{c.px} — {c.nm}</option>
          ))}
        </select>
        <div className="flex items-center gap-1.5">
          <Filter size={12} color="#94a3b8" />
          <input
            type="date"
            value={d1}
            onChange={(e) => setD1(e.target.value)}
            className="px-2 py-1.5 rounded-lg border border-slate-200 text-[11px] bg-white"
          />
          <span className="text-slate-400 text-[10px]">→</span>
          <input
            type="date"
            value={d2}
            onChange={(e) => setD2(e.target.value)}
            className="px-2 py-1.5 rounded-lg border border-slate-200 text-[11px] bg-white"
          />
        </div>
      </div>

      <Card className="p-0 overflow-hidden">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="text-left px-3 py-2.5 text-[9px] font-semibold text-slate-500 uppercase">Session</th>
              <th className="text-left px-3 py-2.5 text-[9px] font-semibold text-slate-500 uppercase">Customer</th>
              <th className="text-left px-3 py-2.5 text-[9px] font-semibold text-slate-500 uppercase">Date</th>
              <th className="text-left px-3 py-2.5 text-[9px] font-semibold text-slate-500 uppercase">Status</th>
              <th className="text-left px-3 py-2.5 text-[9px] font-semibold text-slate-500 uppercase">Mode</th>
              <th className="text-right px-3 py-2.5 text-[9px] font-semibold text-slate-500 uppercase">Shops</th>
              <th className="text-right px-3 py-2.5 text-[9px] font-semibold text-slate-500 uppercase">Products</th>
              <th className="text-right px-3 py-2.5 text-[9px] font-semibold text-slate-500 uppercase">Value</th>
              <th className="text-right px-3 py-2.5 text-[9px] font-semibold text-slate-500 uppercase">CBM</th>
              <th className="px-3 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr
                key={s.id}
                className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors"
                onClick={() => router.push(`/sessions/${s.id}`)}
              >
                <td className="px-3 py-2.5 font-bold text-blue-500">{s.id.toUpperCase()}</td>
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="bg-linear-to-br from-blue-500 to-violet-500 text-white px-1 py-0.5 rounded-sm text-[8px] font-bold shrink-0">{s.cust.px}</span>
                    <span className="text-slate-700 truncate max-w-[140px]">{s.cust.nm}</span>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-slate-500">{s.dt}</td>
                <td className="px-3 py-2.5"><StatusBadge status={s.st} /></td>
                <td className="px-3 py-2.5">
                  {s.sm ? (
                    <span className="text-[10px] font-semibold text-slate-600">
                      {s.sm === "fcl" ? "📦 FCL" : s.sm === "lcl_sea" ? "📦 LCL Sea" : "✈ Air"}
                    </span>
                  ) : (
                    <span className="text-slate-300 text-[10px]">—</span>
                  )}
                </td>
                <td className="px-3 py-2.5 text-right">{s.sh}</td>
                <td className="px-3 py-2.5 text-right">{s.pr}</td>
                <td className="px-3 py-2.5 text-right font-semibold">{fc(s.cny)}</td>
                <td className="px-3 py-2.5 text-right text-slate-500">{s.cbm.toFixed(1)}</td>
                <td className="px-3 py-2.5"><ChevronRight size={12} color="#94a3b8" /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-10 text-center text-slate-400 text-[11px]">No sessions match your filters</div>
        )}
      </Card>
    </div>
  );
}
