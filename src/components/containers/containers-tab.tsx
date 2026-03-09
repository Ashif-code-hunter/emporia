"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Package, FileText, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Card } from "@/components/ui/card";
import { useApp } from "@/providers/app-provider";
import { CONTAINERS, BOXES, AIR_BOXES } from "@/lib/constants/data";
import type { Session, DocHeader } from "@/lib/types";

const TELEX_CYCLE = ["pending", "released", "not_required"] as const;
type TelexStatus = typeof TELEX_CYCLE[number];

const TELEX_STYLE: Record<TelexStatus, { c: string; b: string; l: string }> = {
  pending:      { c: "#f59e0b", b: "#fffbeb", l: "Telex: Pending" },
  released:     { c: "#10b981", b: "#ecfdf5", l: "Telex: Released" },
  not_required: { c: "#94a3b8", b: "#f1f5f9", l: "Telex: N/R" },
};

export function ContainersTab({ session }: { session: Session }) {
  const { openModal, showToast, setDocHdr, setGenDocTy } = useApp();
  const router = useRouter();
  const mode = session.sm;
  const rawItems = mode === "fcl" ? CONTAINERS : mode === "lcl_sea" ? BOXES : AIR_BOXES;

  const [telexMap, setTelexMap] = useState<Record<string, TelexStatus>>(() => {
    const m: Record<string, TelexStatus> = {};
    (rawItems as unknown as Array<Record<string, unknown>>).forEach((c, i) => {
      const key = (c.id as string) ?? String(i);
      m[key] = ((c.tx as string) as TelexStatus) || "pending";
    });
    return m;
  });

  const [telexOpenKey, setTelexOpenKey] = useState<string | null>(null);

  const setTelex = (key: string, val: TelexStatus) => {
    setTelexMap((prev) => ({ ...prev, [key]: val }));
    showToast(`Telex updated: ${val.replace("_", " ")}`);
    setTelexOpenKey(null);
  };

  const items = rawItems;

  const today = new Date().toISOString().slice(0, 10);
  const px = session.cust.px || "INV";
  const ds = today.replace(/-/g, "").slice(2);

  const openGen = (ty: "pl" | "ci", containerBl: string) => {
    const prefill: DocHeader = {
      exporter:      "SKYWAY GROUP INTERNATIONAL LIMITED",
      exporterAddr:  "FLAT/RM 511 5/F MING SANG INDUSTRIAL BUILDING KWUN TONG HONG KONG",
      consignee:     session.cust.nm || "",
      consigneeAddr: session.cust.addr || "",
      iec:           session.cust.iec || "",
      invNo:         px + ds,
      date:          today,
      bl:            containerBl,
      pct:           0.6,
      rate:          0.137,
    };
    setDocHdr(prefill);
    setGenDocTy(ty);
    openModal("gen-doc");
  };
  const unitLabel = mode === "lcl_air" ? "kg" : "CBM";
  const modeLabel = mode === "fcl" ? "📦 FCL" : mode === "lcl_sea" ? "📦 LCL Sea" : "✈ LCL Air";

  if (!mode) {
    return (
      <Card className="p-10 text-center text-slate-400 text-[11px]">
        <Package size={32} className="mx-auto mb-2 opacity-30" />
        <div className="font-semibold mb-1">No shipment mode set</div>
        <p className="text-[10px] m-0">Set the shipment mode to manage containers</p>
      </Card>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <Badge t={modeLabel} c="#6366f1" b="#eef2ff" />
          <Badge t={`${items.length} unit${items.length !== 1 ? "s" : ""}`} c="#64748b" b="#f1f5f9" />
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => openModal("assign-products")}>Assign Products</Button>
          <Button size="sm" variant="primary" onClick={() => openModal("create-container")}>
            <Plus size={10} /> Create {mode === "fcl" ? "Container" : "Box"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {(items as unknown as Array<Record<string, unknown>>).map((c, i) => {
          const used     = (c.uc as number) ?? 0;
          const cap      = (c.cap as number) ?? 0;
          const label    = (c.lb as string)  ?? `Unit ${i + 1}`;
          const num      = (c.num as string) ?? "";
          const ty       = (c.ty as string)  ?? "";
          const pc       = (c.pc as number)  ?? 0;
          const gw       = (c.gw as number)  ?? 0;
          const bl       = (c.bl as string)  ?? "";
          const pct      = cap > 0 ? (used / cap) * 100 : 0;
          const ckey     = (c.id as string) ?? String(i);
          const telex    = telexMap[ckey] ?? "pending";
          const telexSt  = TELEX_STYLE[telex];

          return (
            <Card key={i} className="p-3">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="font-bold text-[12px]">{label}</div>
                  {num && <div className="text-[10px] text-slate-400 font-mono">{num}</div>}
                </div>
                <div className="flex items-center gap-1.5" style={{ position: "relative" }}>
                  <Badge t={ty} c="#8b5cf6" b="#f5f3ff" />
                  <button
                    onClick={() => setTelexOpenKey(telexOpenKey === ckey ? null : ckey)}
                    title="Click to change telex status"
                    style={{
                      padding: "1px 7px", borderRadius: 4, fontSize: 10, fontWeight: 700,
                      cursor: "pointer", border: `1.5px solid ${telexSt.c}`,
                      background: telexSt.b, color: telexSt.c,
                    }}
                  >
                    {telexSt.l}
                  </button>
                  {telexOpenKey === ckey && (
                    <div
                      style={{
                        position: "absolute", top: "calc(100% + 4px)", right: 0, zIndex: 50,
                        background: "white", border: "1px solid #e2e8f0", borderRadius: 8,
                        boxShadow: "0 4px 16px rgba(0,0,0,0.10)", overflow: "hidden", minWidth: 160,
                      }}
                    >
                      <div style={{ padding: "6px 10px", fontSize: 9, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", borderBottom: "1px solid #f1f5f9" }}>Telex Status</div>
                      {TELEX_CYCLE.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setTelex(ckey, opt)}
                          style={{
                            display: "flex", alignItems: "center", gap: 7, width: "100%",
                            padding: "7px 12px", border: "none", background: telex === opt ? TELEX_STYLE[opt].b : "white",
                            cursor: "pointer", fontSize: 11, fontWeight: telex === opt ? 700 : 500,
                            color: telex === opt ? TELEX_STYLE[opt].c : "#475569",
                            borderLeft: telex === opt ? `3px solid ${TELEX_STYLE[opt].c}` : "3px solid transparent",
                          }}
                        >
                          <span style={{ width: 8, height: 8, borderRadius: "50%", background: TELEX_STYLE[opt].c, flexShrink: 0 }} />
                          {opt === "not_required" ? "Not Required" : opt.charAt(0).toUpperCase() + opt.slice(1)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <ProgressBar used={used} capacity={cap} unit={unitLabel} />

              <div className="grid grid-cols-3 gap-2 mt-3 text-[10px]">
                <div className="text-center">
                  <div className="text-slate-400 text-[9px] font-semibold uppercase">Products</div>
                  <div className="font-bold text-[13px]">{pc}</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-400 text-[9px] font-semibold uppercase">G.Weight</div>
                  <div className="font-bold text-[13px]">{gw} kg</div>
                </div>
                <div className="text-center">
                  <div className="text-slate-400 text-[9px] font-semibold uppercase">Util %</div>
                  <div className="font-bold text-[13px]" style={{ color: pct > 100 ? "#ef4444" : "#10b981" }}>
                    {pct.toFixed(0)}%
                  </div>
                </div>
              </div>

              {bl && (
                <div className="mt-2 pt-2 border-t border-slate-100 text-[10px] text-slate-500">
                  BL: <span className="font-mono font-semibold text-slate-700">{bl}</span>
                </div>
              )}

              {/* Document actions — PL & CI */}
              <div className="mt-2.5 pt-2.5 border-t border-slate-100">
                {([
                  { label: "Packing List",        ty: "pl" as const },
                  { label: "Commercial Invoice",  ty: "ci" as const },
                ] as const).map(({ label, ty }) => (
                  <div key={label} className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-1.5">
                      <FileText size={11} color="#3b82f6" />
                      <span className="text-[10px] font-semibold text-slate-700">{label}</span>
                    </div>
                    <button
                      onClick={() => openGen(ty, bl)}
                      className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold cursor-pointer border border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                    >
                      <FileText size={9} /> Generate
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-1.5 mt-2">
                <Button size="sm" onClick={() => openModal("edit-container")}>Edit</Button>
                <Button size="sm" onClick={() => openModal("assign-products")}>Assign</Button>
                <Button size="sm" variant="primary" onClick={() => router.push(`/containers/${ckey}`)}><Eye size={10} /> Open</Button>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
