"use client";

import { useState, useRef, useCallback } from "react";
import { Search, Plus, Store, AlertCircle, Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProdImg } from "@/components/shared/prod-img";
import { useApp } from "@/providers/app-provider";
import { fc, fd } from "@/lib/utils/formatters";
import { recalcProduct } from "@/lib/utils/calculations";
import type { Product } from "@/lib/types";

const COL = "24px 44px 30px 1fr 32px 28px 28px 48px 55px 60px 38px 50px 38px 50px 40px 56px";

interface EditCell {
  id: string;
  field: string;
}

const FIELDS = ["sc", "ic", "ds", "c", "u", "pk", "p", "cb", "gw", "up"];
const NUMERIC_FIELDS = ["c", "u", "pk", "p", "cb", "gw", "up"];

export function MasterTable() {
  const { mtRows, setMtRows, openModal } = useApp();
  const [ec, setEC] = useState<EditCell | null>(null);
  const [search, setSearch] = useState("");
  const [showUnassigned, setShowUnassigned] = useState(false);
  const [bulkMode, setBulkMode] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const rows = mtRows;

  const commit = useCallback((id: string, field: string, raw: string) => {
    setMtRows((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const isNum = NUMERIC_FIELDS.includes(field);
        const v = isNum ? (parseFloat(raw) || 0) : raw;
        return recalcProduct({ ...r, [field]: v } as Product);
      })
    );
  }, [setMtRows]);

  const navigate = useCallback((id: string, field: string, shift: boolean) => {
    const fi = FIELDS.indexOf(field);
    const pi = rows.findIndex((r) => r.id === id);
    let nfi = fi + (shift ? -1 : 1);
    let npi = pi;
    if (nfi >= FIELDS.length) { nfi = 0; npi++; }
    else if (nfi < 0) { nfi = FIELDS.length - 1; npi--; }
    if (npi >= 0 && npi < rows.length) {
      setEC({ id: rows[npi].id, field: FIELDS[nfi] });
    } else {
      setEC(null);
    }
  }, [rows]);

  const fl = rows.filter((r) => {
    if (showUnassigned && r.ct) return false;
    if (search && !r.ic.toLowerCase().includes(search.toLowerCase()) && !r.ds.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const unassignedCount = rows.filter((r) => !r.ct).length;
  const visibleShops = [...new Set(fl.map((r) => r.sc))];

  const GT = (key: keyof Product) => rows.reduce((s, r) => s + ((r[key] as number) || 0), 0);

  const EC = ({ p, field, align = "left", bold }: { p: Product; field: string; align?: string; bold?: boolean }) => {
    const k = `${p.id}-${field}`;
    const isActive = ec?.id === p.id && ec?.field === field;
    const raw = (p as unknown as Record<string, unknown>)[field];
    const display = typeof raw === "number" && field === "p" ? fc(raw) : String(raw ?? "");
    const base: React.CSSProperties = {
      padding: "1px 3px",
      display: "block",
      textAlign: align as CanvasTextAlign,
      fontSize: 9,
      fontWeight: bold ? 700 : 500,
      cursor: "pointer",
      outline: isActive ? "2px solid #f59e0b" : "none",
      outlineOffset: -1,
      background: isActive ? "#fffbeb" : "transparent",
      borderRadius: 2,
      minWidth: "100%",
      boxSizing: "border-box",
    };
    if (isActive) {
      return (
        <input
          autoFocus
          ref={inputRef}
          defaultValue={String(raw ?? "")}
          style={{ ...base, border: "none", width: "100%", fontFamily: "inherit" }}
          onBlur={(e) => { commit(p.id, field, e.target.value); setEC(null); }}
          onKeyDown={(e) => {
            if (e.key === "Enter") { commit(p.id, field, (e.target as HTMLInputElement).value); navigate(p.id, field, false); }
            if (e.key === "Tab") { e.preventDefault(); commit(p.id, field, (e.target as HTMLInputElement).value); navigate(p.id, field, e.shiftKey); }
            if (e.key === "Escape") setEC(null);
          }}
        />
      );
    }
    return <span style={base} onClick={() => setEC({ id: p.id, field })} title="Click to edit">{display}</span>;
  };

  const DC = ({ val, align = "center", bold, color }: { val: string | number; align?: string; bold?: boolean; color?: string }) => (
    <span style={{ padding: "1px 3px", display: "block", textAlign: align as CanvasTextAlign, fontWeight: bold ? 700 : 500, color: color || "inherit", fontSize: 9 }}>
      {val}
    </span>
  );

  const hStyle: React.CSSProperties = { padding: "5px 3px", background: "#fefce8", fontWeight: 700, color: "#713f12", fontSize: 8, textTransform: "uppercase", borderBottom: "2px solid #fbbf24" };
  const totStyle: React.CSSProperties = { background: "#fefce8", borderTop: "2px solid #fbbf24", fontWeight: 700, fontSize: 9, padding: "4px 3px" };

  return (
    <>
      {/* Toolbar */}
      <div className="flex justify-between mb-2 flex-wrap gap-1">
        <div className="flex items-center gap-1.5 px-2 py-1 border border-slate-200 rounded-md bg-white">
          <Search size={12} color="#94a3b8" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="border-none outline-none text-[10px] w-24 bg-transparent"
          />
        </div>
        <div className="flex gap-1.5">
          <Button size="sm" onClick={() => openModal("add-product")}><Plus size={10} />Add Product</Button>
          <Button size="sm" onClick={() => openModal("add-shop")}><Store size={10} />Add Shop</Button>
          <Button
            size="sm"
            style={{ background: bulkMode ? "#eff6ff" : undefined, color: bulkMode ? "#3b82f6" : undefined }}
            onClick={() => setBulkMode((v) => !v)}
          >
            {bulkMode ? "✓ Bulk" : "☐ Bulk"}
          </Button>
          <Button
            size="sm"
            style={{ background: showUnassigned ? "#fef2f2" : undefined, color: showUnassigned ? "#dc2626" : undefined }}
            onClick={() => setShowUnassigned((v) => !v)}
          >
            <AlertCircle size={10} />
            {showUnassigned ? "All" : "Unassigned"}
            {!showUnassigned && unassignedCount > 0 && (
              <span className="bg-red-500 text-white rounded-full text-[8px] font-bold px-1 ml-0.5">{unassignedCount}</span>
            )}
          </Button>
          <Button size="sm"><Download size={10} />Excel</Button>
          <Button size="sm"><Printer size={10} />PDF</Button>
        </div>
      </div>

      {/* Bulk mode bar */}
      {bulkMode && (
        <div className="px-2.5 py-1.5 bg-blue-50 rounded-md mb-2 text-[10px] text-blue-700 flex items-center gap-2 flex-wrap">
          <AlertCircle size={12} />Bulk Mode: Select → Field → Value → Apply
          <select className="px-1.5 py-0.5 rounded border border-blue-200 text-[10px] ml-1"><option>Field...</option><option>Price ¥</option><option>USD Price</option></select>
          <input placeholder="Value" className="px-1.5 py-0.5 rounded border border-blue-200 text-[10px] w-16" />
          <Button size="sm" variant="primary">Apply</Button>
        </div>
      )}

      {/* Unassigned banner */}
      {showUnassigned && (
        <div className="px-2.5 py-1.5 bg-red-50 border border-red-200 rounded-md mb-2 text-[10px] text-red-700 flex items-center justify-between">
          <span className="flex items-center gap-1.5"><AlertCircle size={12} /><b>{unassignedCount}</b> product{unassignedCount !== 1 ? "s" : ""} not assigned to any container</span>
          <Button size="sm" onClick={() => setShowUnassigned(false)}>Show All</Button>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-md text-[9px] bg-white">
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: COL, ...hStyle, minWidth: 780 }}>
          {bulkMode && <span>☐</span>}
          <span>Sh</span><span>Item</span><span>Pic</span><span>Description</span>
          <span>CTN</span><span>u</span><span>Pk</span>
          <span style={{ color: "#b45309" }}>T.Qty⟳</span>
          <span>Price¥</span>
          <span style={{ color: "#b45309" }}>Total¥⟳</span>
          <span>CBM/c</span>
          <span style={{ color: "#b45309" }}>T.CBM⟳</span>
          <span>G.W</span>
          <span style={{ color: "#b45309" }}>T.GW⟳</span>
          <span>USD</span>
          <span style={{ color: "#b45309" }}>T.USD⟳</span>
        </div>

        {/* Rows grouped by shop */}
        {visibleShops.map((sc) => {
          const shopProducts = rows.filter((r) => r.sc === sc);
          const visibleProducts = fl.filter((r) => r.sc === sc);
          const sCTN = shopProducts.reduce((s, r) => s + r.c, 0);
          const sTQ  = shopProducts.reduce((s, r) => s + r.tq, 0);
          const sTC  = shopProducts.reduce((s, r) => s + r.tc, 0);
          const sCBM = shopProducts.reduce((s, r) => s + r.tcb, 0);
          const sGW  = shopProducts.reduce((s, r) => s + r.tgw, 0);
          const sUSD = shopProducts.reduce((s, r) => s + (r.up ? r.tq * r.up : 0), 0);
          const shopName = shopProducts[0]?.sn || "";

          return (
            <div key={sc}>
              {/* Shop subtotal */}
              <div style={{ display: "grid", gridTemplateColumns: COL, padding: "3px", background: "#f0f9ff", borderBottom: "1px solid #bae6fd", borderTop: "1px solid #bae6fd", fontSize: 8, fontWeight: 700, color: "#0369a1", minWidth: 780 }}>
                {bulkMode && <span />}
                <span style={{ gridColumn: bulkMode ? "2/6" : "1/5" }}>Shop {sc}: {shopName}</span>
                <span style={{ textAlign: "center" }}>{sCTN}</span><span /><span />
                <span style={{ textAlign: "center" }}>{sTQ}</span>
                <span />
                <span style={{ textAlign: "center" }}>{fc(sTC)}</span>
                <span />
                <span style={{ textAlign: "center" }}>{fd(sCBM)}</span>
                <span />
                <span style={{ textAlign: "center" }}>{sGW}</span>
                <span />
                <span style={{ textAlign: "center" }}>{sUSD > 0 ? fc(sUSD) : "—"}</span>
              </div>

              {/* Product rows */}
              {visibleProducts.map((p) => (
                <div
                  key={p.id}
                  style={{
                    display: "grid", gridTemplateColumns: COL, padding: "3px",
                    borderBottom: "1px solid #f1f5f9", alignItems: "center",
                    background: ec?.id === p.id ? "#fefce8" : "transparent",
                    minWidth: 780,
                  }}
                >
                  {bulkMode && <input type="checkbox" />}
                  <EC p={p} field="sc" align="center" />
                  <EC p={p} field="ic" bold />
                  <span><ProdImg p={p} setMtRows={setMtRows} size={20} /></span>
                  <EC p={p} field="ds" />
                  <EC p={p} field="c" align="center" />
                  <EC p={p} field="u" align="center" />
                  <EC p={p} field="pk" align="center" />
                  <DC val={p.tq} bold color="#0369a1" />
                  <EC p={p} field="p" align="right" />
                  <DC val={fc(p.tc)} bold color="#0f172a" />
                  <EC p={p} field="cb" align="center" />
                  <DC val={fd(p.tcb)} bold color="#059669" />
                  <EC p={p} field="gw" align="center" />
                  <DC val={p.tgw} color="#7c3aed" />
                  <EC p={p} field="up" align="right" />
                  <DC val={p.up ? fc(Math.round(p.tq * p.up)) : "—"} bold color={p.up ? "#0f172a" : "#cbd5e1"} />
                </div>
              ))}
            </div>
          );
        })}

        {/* Grand total */}
        <div style={{ display: "grid", gridTemplateColumns: COL, ...totStyle, minWidth: 780 }}>
          {bulkMode && <span />}
          <span style={{ gridColumn: bulkMode ? "2/6" : "1/5", padding: "1px 3px", fontSize: 9, fontWeight: 800, color: "#713f12" }}>
            TOTAL ({rows.length} items)
          </span>
          <span style={{ padding: "1px 3px", textAlign: "center" }}>{GT("c")}</span>
          <span /><span />
          <span style={{ padding: "1px 3px", textAlign: "center", color: "#0369a1" }}>{GT("tq")}</span>
          <span />
          <span style={{ padding: "1px 3px", textAlign: "center" }}>{fc(GT("tc"))}</span>
          <span />
          <span style={{ padding: "1px 3px", textAlign: "center", color: "#059669" }}>{fd(GT("tcb"))}</span>
          <span />
          <span style={{ padding: "1px 3px", textAlign: "center", color: "#7c3aed" }}>{GT("tgw")}</span>
          <span />
          <span style={{ padding: "1px 3px", textAlign: "center" }}>
            {rows.some((r) => r.up) ? fc(Math.round(rows.reduce((s, r) => s + (r.up ? r.tq * r.up : 0), 0))) : "—"}
          </span>
        </div>
      </div>
      <p className="text-[9px] text-slate-400 mt-1">💡 Click any white cell to edit · <span className="text-amber-600">⟳ = auto-calculated</span> · Enter/Tab to advance</p>
    </>
  );
}
