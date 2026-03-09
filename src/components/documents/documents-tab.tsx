"use client";

import { FileText, Download, Package2, Receipt } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useApp } from "@/providers/app-provider";
import { CONTAINERS } from "@/lib/constants/data";
import type { Session, DocHeader } from "@/lib/types";

export function DocumentsTab({ session }: { session: Session }) {
  const { mtRows, openModal, setDocHdr, setGenDocTy, showToast } = useApp();

  const today = new Date().toISOString().slice(0, 10);
  const px = session.cust.px || "INV";
  const ds = today.replace(/-/g, "").slice(2);
  const assigned = mtRows.filter((p) => p.ct);
  const shopCodes = [...new Set(mtRows.map((p) => p.sc))];
  const blReady = CONTAINERS.filter((c) => c.bl);

  const openBulkGen = (ty: "pl" | "ci", bl: string) => {
    const prefill: DocHeader = {
      exporter:      "SKYWAY GROUP INTERNATIONAL LIMITED",
      exporterAddr:  "FLAT/RM 511 5/F MING SANG INDUSTRIAL BUILDING KWUN TONG HONG KONG",
      consignee:     session.cust.nm || "",
      consigneeAddr: session.cust.addr || "",
      iec:           session.cust.iec || "",
      invNo:         px + ds,
      date:          today,
      bl,
      pct:           0.6,
      rate:          0.137,
    };
    setDocHdr(prefill);
    setGenDocTy(ty);
    openModal("gen-doc");
  };

  const ActionBtn = ({
    icon: Icon, label, color, onClick,
  }: { icon: React.ElementType; label: string; color: "blue" | "green" | "red"; onClick: () => void }) => {
    const styles = {
      blue:  { border: "#bfdbfe", bg: "#eff6ff", text: "#2563eb", hover: "#dbeafe" },
      green: { border: "#bbf7d0", bg: "#f0fdf4", text: "#16a34a", hover: "#dcfce7" },
      red:   { border: "#fecaca", bg: "#fef2f2", text: "#dc2626", hover: "#fee2e2" },
    }[color];
    return (
      <button
        onClick={onClick}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-colors"
        style={{ border: `1px solid ${styles.border}`, background: styles.bg, color: styles.text }}
        onMouseEnter={(e) => (e.currentTarget.style.background = styles.hover)}
        onMouseLeave={(e) => (e.currentTarget.style.background = styles.bg)}
      >
        <Icon size={11} /> {label}
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-4">

      {/* ── Shop Orders ─────────────────────────────────────── */}
      <Card className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-[20px]">📋</div>
            <div>
              <h3 className="text-[13px] font-bold m-0">Shop Orders</h3>
              <p className="text-[10px] text-slate-400 m-0">{shopCodes.length} shops · {mtRows.length} products</p>
            </div>
          </div>
          <div className="flex gap-2">
            <ActionBtn icon={FileText} label="All PDFs" color="red"   onClick={() => showToast("Downloading all shop order PDFs...")} />
            <ActionBtn icon={Download} label="All Excel" color="green" onClick={() => showToast("Downloading all shop order Excel files...")} />
          </div>
        </div>
        <div className="border border-slate-100 rounded-lg overflow-hidden">
          {shopCodes.map((sc) => {
            const shopProds = mtRows.filter((p) => p.sc === sc);
            const shopName  = shopProds[0]?.sn || sc;
            return (
              <div key={sc} className="flex items-center justify-between px-3 py-2 border-b border-slate-50 hover:bg-slate-50">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-blue-500 w-6">{sc}</span>
                  <span className="text-[11px] font-semibold">{shopName}</span>
                  <span className="text-[9px] text-slate-400">{shopProds.length} products</span>
                </div>
                <div className="flex gap-1.5">
                  <ActionBtn icon={FileText} label="PDF"   color="red"   onClick={() => showToast(`Shop ${sc} PDF...`)} />
                  <ActionBtn icon={Download} label="Excel" color="green" onClick={() => showToast(`Shop ${sc} Excel...`)} />
                </div>
              </div>
            );
          })}
          {shopCodes.length === 0 && (
            <div className="py-6 text-center text-slate-400 text-[11px]">No products assigned to shops</div>
          )}
        </div>
      </Card>

      {/* ── Packing List ────────────────────────────────────── */}
      <Card className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-[20px]">📦</div>
            <div>
              <h3 className="text-[13px] font-bold m-0">Packing List</h3>
              <p className="text-[10px] text-slate-400 m-0">{assigned.length} products · {CONTAINERS.length} containers</p>
            </div>
          </div>
          <div className="flex gap-2">
            <ActionBtn icon={Package2} label="All PLs" color="blue" onClick={() => openBulkGen("pl", blReady[0]?.bl || "")} />
          </div>
        </div>
        <div className="border border-slate-100 rounded-lg overflow-hidden">
          {CONTAINERS.map((ct) => {
            const ctProds = mtRows.filter((p) => p.ct === ct.id);
            return (
              <div key={ct.id} className="flex items-center justify-between px-3 py-2 border-b border-slate-50 hover:bg-slate-50">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-slate-600">{ct.num}</span>
                  <span className="text-[9px] text-slate-400">{ctProds.length} products · {ct.uc.toFixed(1)} CBM</span>
                  {ct.bl && <span className="text-[9px] text-slate-400">· BL: {ct.bl}</span>}
                </div>
                <ActionBtn icon={FileText} label="Generate" color="blue" onClick={() => openBulkGen("pl", ct.bl || "")} />
              </div>
            );
          })}
        </div>
      </Card>

      {/* ── Commercial Invoice ──────────────────────────────── */}
      <Card className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-[20px]">💰</div>
            <div>
              <h3 className="text-[13px] font-bold m-0">Commercial Invoice</h3>
              <p className="text-[10px] text-slate-400 m-0">CNY→USD · {blReady.length} BL ready</p>
            </div>
          </div>
          <div className="flex gap-2">
            <ActionBtn icon={Receipt} label="All CIs" color="blue" onClick={() => openBulkGen("ci", blReady[0]?.bl || "")} />
          </div>
        </div>
        <div className="border border-slate-100 rounded-lg overflow-hidden">
          {CONTAINERS.map((ct) => {
            const ctProds = mtRows.filter((p) => p.ct === ct.id);
            return (
              <div key={ct.id} className="flex items-center justify-between px-3 py-2 border-b border-slate-50 hover:bg-slate-50">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-slate-600">{ct.num}</span>
                  <span className="text-[9px] text-slate-400">{ctProds.length} products</span>
                  {ct.bl
                    ? <span className="text-[9px] text-green-600 font-semibold">· BL ready</span>
                    : <span className="text-[9px] text-amber-500">· No BL</span>}
                </div>
                <ActionBtn
                  icon={FileText} label="Generate" color={ct.bl ? "blue" : "red"}
                  onClick={() => openBulkGen("ci", ct.bl || "")}
                />
              </div>
            );
          })}
        </div>
      </Card>

    </div>
  );
}
