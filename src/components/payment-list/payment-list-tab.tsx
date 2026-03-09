"use client";

import { useState, useCallback } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/providers/app-provider";
import { SHOP_PAYMENTS } from "@/lib/constants/data";
import { PAYMENT_STATUS_COLORS } from "@/lib/constants/status";
import { recalcPayment } from "@/lib/utils/calculations";
import { fc } from "@/lib/utils/formatters";
import type { ShopPayment } from "@/lib/types";

const EDITABLE = ["sc", "am", "bk", "hl", "dp", "cm", "agent", "paid"];
const NUMERIC  = ["am", "dp", "cm", "paid"];

export function PaymentListTab() {
  const { showToast } = useApp();
  const [rows, setRows] = useState<ShopPayment[]>(() =>
    SHOP_PAYMENTS.map((r) => recalcPayment({ ...r, agent: r.hl || "", paid: r.pd || 0 }))
  );
  const [ec, setEC] = useState<string | null>(null);

  const commit = useCallback((id: string, field: string, raw: string) => {
    setRows((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const v = NUMERIC.includes(field) ? parseFloat(raw) || 0 : raw;
        return recalcPayment({ ...r, [field]: v });
      })
    );
  }, []);

  const navigate = useCallback((id: string, field: string, shift: boolean) => {
    const sorted = [...rows].sort((a, b) => a.am - b.am);
    const fi = EDITABLE.indexOf(field);
    const pi = sorted.findIndex((r) => r.id === id);
    let nfi = fi + (shift ? -1 : 1);
    let npi = pi;
    if (nfi >= EDITABLE.length) { nfi = 0; npi++; }
    else if (nfi < 0) { nfi = EDITABLE.length - 1; npi--; }
    if (npi >= 0 && npi < sorted.length) setEC(`${sorted[npi].id}-${EDITABLE[nfi]}`);
    else setEC(null);
  }, [rows]);

  const flatRows = [...rows].sort((a, b) => a.am - b.am);

  const tAm   = rows.reduce((s, r) => s + r.am, 0);
  const tDp   = rows.reduce((s, r) => s + r.dp, 0);
  const tPaid = rows.reduce((s, r) => s + (r.paid ?? 0), 0);

  const thStyle = "border-b-2 border-amber-300 bg-amber-50 px-2 py-1.5 text-[8px] font-bold text-amber-800 uppercase text-center whitespace-nowrap";
  const totStyle = "border-t-2 border-amber-300 bg-amber-50 px-2 py-1.5 text-[10px] font-bold text-center text-amber-800";

  const EC = ({ r, field, align = "center", italic }: { r: ShopPayment; field: string; align?: string; italic?: boolean }) => {
    const k = `${r.id}-${field}`;
    const isAct = ec === k;
    const val = (r as unknown as Record<string, unknown>)[field] ?? "";
    const cellStyle: React.CSSProperties = {
      border: "1px solid #f1f5f9", padding: "3px 5px",
      background: isAct ? "#fefce8" : "white",
      textAlign: align as CanvasTextAlign,
      cursor: "pointer", fontSize: 11,
      fontStyle: italic ? "italic" : "normal",
      outline: isAct ? "2px solid #f59e0b" : "none",
      outlineOffset: -2,
    };
    if (isAct) return (
      <td style={cellStyle}>
        <input
          autoFocus
          defaultValue={String(val)}
          style={{ width: "100%", border: "none", outline: "none", background: "transparent", fontSize: 11, textAlign: align as CanvasTextAlign, fontFamily: "inherit" }}
          onBlur={(e) => { commit(r.id, field, e.target.value); setEC(null); }}
          onKeyDown={(e) => {
            if (e.key === "Enter") { commit(r.id, field, (e.target as HTMLInputElement).value); navigate(r.id, field, false); }
            if (e.key === "Tab") { e.preventDefault(); commit(r.id, field, (e.target as HTMLInputElement).value); navigate(r.id, field, e.shiftKey); }
            if (e.key === "Escape") setEC(null);
          }}
        />
      </td>
    );
    return <td style={cellStyle} onClick={() => setEC(k)} title="Click to edit">{String(val)}</td>;
  };

  const AC = ({ val, bold, color }: { val: string | number; bold?: boolean; color?: string }) => (
    <td style={{ border: "1px solid #f1f5f9", padding: "3px 5px", background: "white", textAlign: "center", fontSize: 11, fontWeight: bold ? 700 : 500, color: color || "#0f172a" }}>
      {val}
    </td>
  );

  return (
    <>
      <div className="flex justify-between items-center mb-2">
        <span className="text-[10px] text-slate-500">💡 Click any cell to edit · <span className="text-amber-600">⟳ = auto-calculated</span></span>
        <div className="flex gap-1.5">
          <Button size="sm" onClick={() => showToast("Downloading Payment List PDF...")}><Download size={10} />PDF</Button>
          <Button size="sm" variant="primary" onClick={() => showToast("Downloading Payment List Excel...")}><Download size={10} />Excel</Button>
        </div>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-md bg-white">
        <table className="border-collapse w-full" style={{ minWidth: 820 }}>
          <thead>
            <tr>
              <th className={thStyle}>Item no.</th>
              <th className={thStyle}>Amount</th>
              <th className={thStyle} style={{ minWidth: 160 }}>Bank Account</th>
              <th className={thStyle}>Name</th>
              <th className={thStyle}>Deposit</th>
              <th className={thStyle}>Commission</th>
              <th className={thStyle} style={{ maxWidth: 130 }}>To be Paid⟳</th>
              <th className={thStyle}>Agent</th>
              <th className={thStyle}>Paid</th>
              <th className={thStyle}>O/S⟳</th>
              <th className={thStyle}>Status⟳</th>
            </tr>
          </thead>
          <tbody>
            {flatRows.map((r) => (
              <tr key={r.id}>
                <EC r={r} field="sc" />
                <EC r={r} field="am" />
                <EC r={r} field="bk" align="left" />
                <EC r={r} field="hl" />
                <EC r={r} field="dp" />
                <EC r={r} field="cm" />
                <AC val={r.to_be_paid && r.to_be_paid > 0 ? r.to_be_paid : ""} bold />
                <EC r={r} field="agent" />
                <EC r={r} field="paid" />
                <AC val={r.os > 0 ? r.os : ""} bold color={r.os > 0 ? "#dc2626" : "#16a34a"} />
                <td style={{ border: "1px solid #f1f5f9", padding: "3px 5px", background: "white", textAlign: "center" }}>
                  <Badge
                    t={r.st === "paid" ? "Paid" : r.st === "partial" ? "Part" : "Due"}
                    c={PAYMENT_STATUS_COLORS[r.st]}
                    b={PAYMENT_STATUS_COLORS[r.st] + "22"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td className={totStyle} />
              <td className={totStyle}>{tAm.toFixed(1)}</td>
              <td className={totStyle} /><td className={totStyle} />
              <td className={totStyle}>{tDp}</td>
              <td className={totStyle} /><td className={totStyle} /><td className={totStyle} />
              <td className={totStyle}>{tPaid}</td>
              <td className={totStyle} /><td className={totStyle} />
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="text-[9px] text-slate-400 mt-1">To be paid = Amount − Deposit − Commission% · O/S = To be paid − Paid</p>
    </>
  );
}
