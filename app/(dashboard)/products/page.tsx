"use client";

import { useState } from "react";
import { Search, Grid, List, Plus, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProdImg } from "@/components/shared/prod-img";
import { useApp } from "@/providers/app-provider";
import { fc, fd } from "@/lib/utils/formatters";
import type { Product } from "@/lib/types";

const SHOPS = ["01", "02", "03", "04", "05"];

export default function ProductsPage() {
  const { mtRows, setMtRows, openModal } = useApp();
  const [view, setView] = useState<"grid" | "list">("list");
  const [search, setSearch] = useState("");
  const [shopFilter, setShopFilter] = useState("");
  const [assignedFilter, setAssignedFilter] = useState<"all" | "assigned" | "unassigned">("all");
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = mtRows.filter((p) => {
    if (search && !p.ic.toLowerCase().includes(search.toLowerCase()) && !p.ds.toLowerCase().includes(search.toLowerCase())) return false;
    if (shopFilter && p.sc !== shopFilter) return false;
    if (assignedFilter === "assigned" && !p.ct) return false;
    if (assignedFilter === "unassigned" && p.ct) return false;
    return true;
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-[17px] font-bold m-0">Products</h1>
          <p className="text-[11px] text-slate-400 m-0">{mtRows.length} total · {mtRows.filter((p) => !p.ct).length} unassigned</p>
        </div>
        <Button variant="primary" onClick={() => openModal("add-product")}>
          <Plus size={12} /> Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white flex-1 min-w-[160px]">
          <Search size={13} color="#94a3b8" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="border-none outline-none text-[11px] w-full bg-transparent" />
        </div>
        <select value={shopFilter} onChange={(e) => setShopFilter(e.target.value)} className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] bg-white">
          <option value="">All Shops</option>
          {SHOPS.map((s) => <option key={s} value={s}>Shop {s}</option>)}
        </select>
        <select value={assignedFilter} onChange={(e) => setAssignedFilter(e.target.value as "all" | "assigned" | "unassigned")} className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] bg-white">
          <option value="all">All</option>
          <option value="assigned">Assigned</option>
          <option value="unassigned">Unassigned</option>
        </select>
        <div className="flex border border-slate-200 rounded-lg overflow-hidden">
          <button onClick={() => setView("list")} className="px-2.5 py-1.5 cursor-pointer border-none text-[11px]" style={{ background: view === "list" ? "#eff6ff" : "white", color: view === "list" ? "#3b82f6" : "#64748b" }}>
            <List size={13} />
          </button>
          <button onClick={() => setView("grid")} className="px-2.5 py-1.5 cursor-pointer border-none border-l border-slate-200 text-[11px]" style={{ background: view === "grid" ? "#eff6ff" : "white", color: view === "grid" ? "#3b82f6" : "#64748b" }}>
            <Grid size={13} />
          </button>
        </div>
      </div>

      <div className="flex gap-3">
        {/* Main list/grid */}
        <div className={selected ? "flex-1 min-w-0" : "w-full"}>
          {view === "list" ? (
            <Card className="p-0 overflow-hidden">
              <table className="w-full text-[10px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    <th className="text-left px-2.5 py-2 text-[8px] font-semibold text-slate-400 uppercase w-8">Pic</th>
                    <th className="text-left px-2.5 py-2 text-[8px] font-semibold text-slate-400 uppercase">Item</th>
                    <th className="text-left px-2.5 py-2 text-[8px] font-semibold text-slate-400 uppercase">Description</th>
                    <th className="text-center px-2.5 py-2 text-[8px] font-semibold text-slate-400 uppercase">Shop</th>
                    <th className="text-right px-2.5 py-2 text-[8px] font-semibold text-slate-400 uppercase">CTN</th>
                    <th className="text-right px-2.5 py-2 text-[8px] font-semibold text-slate-400 uppercase">T.Qty</th>
                    <th className="text-right px-2.5 py-2 text-[8px] font-semibold text-slate-400 uppercase">Price ¥</th>
                    <th className="text-right px-2.5 py-2 text-[8px] font-semibold text-slate-400 uppercase">Total ¥</th>
                    <th className="text-center px-2.5 py-2 text-[8px] font-semibold text-slate-400 uppercase">Container</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-slate-50 cursor-pointer transition-colors"
                      style={{ background: selected?.id === p.id ? "#eff6ff" : undefined }}
                      onClick={() => setSelected(selected?.id === p.id ? null : p)}
                    >
                      <td className="px-2.5 py-1.5"><ProdImg p={p} setMtRows={setMtRows} size={24} /></td>
                      <td className="px-2.5 py-1.5 font-bold text-blue-500">{p.ic}</td>
                      <td className="px-2.5 py-1.5 text-slate-600 max-w-[160px] truncate">{p.ds}</td>
                      <td className="px-2.5 py-1.5 text-center"><Badge t={p.sc} c="#6366f1" b="#eef2ff" /></td>
                      <td className="px-2.5 py-1.5 text-right">{p.c}</td>
                      <td className="px-2.5 py-1.5 text-right font-semibold">{p.tq}</td>
                      <td className="px-2.5 py-1.5 text-right">{fc(p.p)}</td>
                      <td className="px-2.5 py-1.5 text-right font-bold">{fc(p.tc)}</td>
                      <td className="px-2.5 py-1.5 text-center">
                        {p.ct ? (
                          <Badge t={p.ct} c="#10b981" b="#ecfdf5" />
                        ) : (
                          <Badge t="—" c="#ef4444" b="#fef2f2" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="py-10 text-center text-slate-400 text-[11px]">No products match filters</div>
              )}
            </Card>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {filtered.map((p) => (
                <Card
                  key={p.id}
                  className="p-2 cursor-pointer hover:shadow-md transition-shadow"
                  style={{ outline: selected?.id === p.id ? "2px solid #3b82f6" : undefined }}
                  onClick={() => setSelected(selected?.id === p.id ? null : p)}
                >
                  <div className="flex justify-center mb-1.5">
                    <ProdImg p={p} setMtRows={setMtRows} size={72} large />
                  </div>
                  <div className="font-bold text-[10px] text-blue-500">{p.ic}</div>
                  <div className="text-[9px] text-slate-500 truncate">{p.ds}</div>
                  <div className="flex justify-between mt-1.5">
                    <Badge t={p.sc} c="#6366f1" b="#eef2ff" />
                    <span className="text-[10px] font-bold">{fc(p.tc)}</span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="w-[260px] shrink-0">
            <Card className="p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-[12px]">Details</span>
                <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600">
                  <X size={13} />
                </button>
              </div>

              <div className="flex justify-center mb-3">
                <ProdImg p={selected} setMtRows={setMtRows} size={100} large />
              </div>

              <div className="font-bold text-[11px] text-blue-500 mb-0.5">{selected.ic}</div>
              <div className="text-[10px] text-slate-600 mb-3">{selected.ds}</div>

              <div className="flex flex-col gap-1.5 text-[10px]">
                {[
                  ["Shop",       selected.sc],
                  ["CTN",        selected.c],
                  ["Pack",       selected.pk + "/" + selected.u],
                  ["T.Qty",      selected.tq],
                  ["Price ¥",    fc(selected.p)],
                  ["Total ¥",    fc(selected.tc)],
                  ["CBM/ctn",    fd(selected.cb, 2)],
                  ["T.CBM",      fd(selected.tcb, 2)],
                  ["G.W",        selected.gw + " kg"],
                  ["T.G.W",      selected.tgw + " kg"],
                  ["USD",        selected.up ? "$" + fd(selected.up, 2) : "—"],
                  ["Container",  selected.ct || "Unassigned"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-slate-50 py-0.5">
                    <span className="text-slate-400">{k}</span>
                    <span className="font-semibold">{String(v)}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
