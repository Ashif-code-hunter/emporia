"use client";

import { useApp } from "@/providers/app-provider";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { fc, fd } from "@/lib/utils/formatters";

export function DocPreview({ type }: { type: "pl" | "ci" }) {
  const { mtRows, docHdr, closeModal, showToast } = useApp();

  const hdr = docHdr;
  const assigned = mtRows.filter((p) => p.ct);
  const shops = [...new Set(assigned.map((p) => p.sc))];

  const tTQ  = assigned.reduce((s, p) => s + p.tq,  0);
  const tTC  = assigned.reduce((s, p) => s + p.tc,  0);
  const tCBM = assigned.reduce((s, p) => s + p.tcb, 0);
  const tGW  = assigned.reduce((s, p) => s + p.tgw, 0);
  const rate = hdr?.rate ?? 0.137;
  const pct  = hdr?.pct  ?? 0.6;
  const tUSD = tTC * rate * pct;

  const th: React.CSSProperties = { border: "1px solid #999", padding: "3px 5px", fontSize: 8, fontWeight: 700, background: "#f8fafc", textAlign: "center" };
  const td0: React.CSSProperties = { border: "1px solid #ddd", padding: "2px 4px", fontSize: 9 };

  return (
    <Modal
      title={type === "pl" ? "Packing List Preview" : "Commercial Invoice Preview"}
      wide
      onClose={closeModal}
    >
      <div style={{ fontFamily: "Arial, sans-serif", fontSize: 10, lineHeight: 1.4 }}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 2 }}>{hdr?.exporter}</div>
            <div style={{ fontSize: 9, color: "#555" }}>{hdr?.exporterAddr}</div>
            {hdr?.iec && <div style={{ fontSize: 9, color: "#555" }}>IEC: {hdr.iec}</div>}
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 4 }}>
              {type === "pl" ? "PACKING LIST" : "COMMERCIAL INVOICE"}
            </div>
            <div style={{ fontSize: 9, color: "#555" }}>Invoice No: <strong>{hdr?.invNo}</strong></div>
            <div style={{ fontSize: 9, color: "#555" }}>Date: {hdr?.date}</div>
            {hdr?.bl && <div style={{ fontSize: 9, color: "#555" }}>BL No: {hdr.bl}</div>}
          </div>
        </div>

        <div style={{ padding: "4px 6px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 3, marginBottom: 8, fontSize: 9 }}>
          <strong>Consignee:</strong> {hdr?.consignee} · {hdr?.consigneeAddr}
        </div>

        {/* Table */}
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={th}>Item No.</th>
              <th style={th}>Description</th>
              <th style={{ ...th, width: 34 }}>CTN</th>
              <th style={{ ...th, width: 44 }}>T.Qty</th>
              {type === "pl" ? (
                <>
                  <th style={th}>CBM/ctn</th>
                  <th style={th}>T.CBM</th>
                  <th style={{ ...th, width: 44 }}>G.W</th>
                  <th style={{ ...th, width: 54 }}>T.G.W</th>
                </>
              ) : (
                <>
                  <th style={th}>U.Price ¥</th>
                  <th style={th}>Total ¥</th>
                  <th style={th}>Decl. %</th>
                  <th style={th}>USD</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {assigned.map((p) => (
              <tr key={p.id}>
                <td style={{ ...td0, fontWeight: 700 }}>{p.ic}</td>
                <td style={td0}>{p.ds}</td>
                <td style={{ ...td0, textAlign: "center" }}>{p.c}</td>
                <td style={{ ...td0, textAlign: "center" }}>{p.tq}</td>
                {type === "pl" ? (
                  <>
                    <td style={{ ...td0, textAlign: "center" }}>{fd(p.cb, 3)}</td>
                    <td style={{ ...td0, textAlign: "center" }}>{fd(p.tcb, 3)}</td>
                    <td style={{ ...td0, textAlign: "center" }}>{p.gw}</td>
                    <td style={{ ...td0, textAlign: "center" }}>{p.tgw}</td>
                  </>
                ) : (
                  <>
                    <td style={{ ...td0, textAlign: "right" }}>¥{p.p}</td>
                    <td style={{ ...td0, textAlign: "right" }}>{fc(p.tc)}</td>
                    <td style={{ ...td0, textAlign: "center" }}>{(pct * 100).toFixed(0)}%</td>
                    <td style={{ ...td0, textAlign: "right" }}>${fd(p.tq * p.p * rate * pct, 2)}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ background: "#fefce8", fontWeight: 700 }}>
              <td style={{ ...td0, fontWeight: 800 }} colSpan={2}>TOTAL ({assigned.length} items)</td>
              <td style={{ ...td0, textAlign: "center" }}>{assigned.reduce((s,p)=>s+p.c, 0)}</td>
              <td style={{ ...td0, textAlign: "center" }}>{tTQ}</td>
              {type === "pl" ? (
                <>
                  <td style={td0} />
                  <td style={{ ...td0, textAlign: "center" }}>{fd(tCBM, 3)}</td>
                  <td style={td0} />
                  <td style={{ ...td0, textAlign: "center" }}>{tGW}</td>
                </>
              ) : (
                <>
                  <td style={td0} />
                  <td style={{ ...td0, textAlign: "right" }}>{fc(tTC)}</td>
                  <td style={td0} />
                  <td style={{ ...td0, textAlign: "right", color: "#0369a1" }}>${fd(tUSD, 2)}</td>
                </>
              )}
            </tr>
          </tfoot>
        </table>

        {type === "ci" && (
          <div style={{ marginTop: 8, padding: "6px 8px", background: "#eff6ff", borderRadius: 4, fontSize: 9 }}>
            <strong>Declared Total: </strong>${fd(tUSD, 2)} (CNY {fc(tTC)} × {(pct*100).toFixed(0)}% × {rate} $/¥)
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-100">
        <Button onClick={closeModal}>Close</Button>
        <Button variant="primary" onClick={() => { showToast("Downloading PDF..."); }}>Download PDF</Button>
      </div>
    </Modal>
  );
}
