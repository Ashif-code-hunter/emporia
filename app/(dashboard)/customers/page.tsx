"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Plus, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useApp } from "@/providers/app-provider";
import { CUSTOMERS } from "@/lib/constants/data";
import { fc } from "@/lib/utils/formatters";

export default function CustomersPage() {
  const router = useRouter();
  const { openModal, showToast } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filtered = CUSTOMERS.filter((c) => {
    if (search && !c.nm.toLowerCase().includes(search.toLowerCase()) && !c.px.toLowerCase().includes(search.toLowerCase()) && !c.ct.toLowerCase().includes(search.toLowerCase())) return false;
    if (statusFilter && c.st !== statusFilter) return false;
    return true;
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-[17px] font-bold m-0">Customers</h1>
          <p className="text-[11px] text-slate-400 m-0">{CUSTOMERS.length} total customers</p>
        </div>
        <Button variant="primary" onClick={() => openModal("add-customer")}>
          <Plus size={12} /> Add Customer
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white flex-1 min-w-[180px]">
          <Search size={13} color="#94a3b8" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers..."
            className="border-none outline-none text-[11px] w-full bg-transparent"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] bg-white"
        >
          <option value="">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Table */}
      <Card className="p-0 overflow-hidden">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="text-left px-3 py-2.5 font-semibold text-slate-500 text-[9px] uppercase">Customer</th>
              <th className="text-left px-3 py-2.5 font-semibold text-slate-500 text-[9px] uppercase">Contact</th>
              <th className="text-left px-3 py-2.5 font-semibold text-slate-500 text-[9px] uppercase">Currency</th>
              <th className="text-right px-3 py-2.5 font-semibold text-slate-500 text-[9px] uppercase">Sessions</th>
              <th className="text-right px-3 py-2.5 font-semibold text-slate-500 text-[9px] uppercase">O/S</th>
              <th className="text-center px-3 py-2.5 font-semibold text-slate-500 text-[9px] uppercase">Status</th>
              <th className="px-3 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr
                key={c.id}
                className="border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors"
                onClick={() => router.push(`/customers/${c.id}`)}
              >
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="bg-linear-to-br from-blue-500 to-violet-500 text-white px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0">{c.px}</span>
                    <div>
                      <div className="font-semibold text-[11px]">{c.nm}</div>
                      <div className="text-[9px] text-slate-400">{c.addr}</div>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-slate-600">{c.ct}</td>
                <td className="px-3 py-2.5">
                  <Badge t={c.cur} c="#6366f1" b="#eef2ff" />
                </td>
                <td className="px-3 py-2.5 text-right font-semibold">{c.sess}</td>
                <td className="px-3 py-2.5 text-right font-bold" style={{ color: c.os > 0 ? "#ef4444" : "#10b981" }}>
                  {c.os > 0 ? fc(c.os) : "✓ Cleared"}
                </td>
                <td className="px-3 py-2.5 text-center">
                  <Badge
                    t={c.st === "active" ? "Active" : "Inactive"}
                    c={c.st === "active" ? "#10b981" : "#94a3b8"}
                    b={c.st === "active" ? "#ecfdf5" : "#f1f5f9"}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <ChevronRight size={13} color="#94a3b8" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-10 text-center text-slate-400 text-[11px]">No customers match your filters</div>
        )}
      </Card>
    </div>
  );
}
