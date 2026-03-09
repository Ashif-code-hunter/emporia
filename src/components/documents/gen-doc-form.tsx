"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useApp } from "@/providers/app-provider";

export function GenDocForm() {
  const { docHdr, setDocHdr, genDocTy, setGenDocTy, closeModal, openModal, showToast } = useApp();

  const [form, setForm] = useState({
    exporter:      docHdr?.exporter      || "SKYWAY GROUP INTERNATIONAL LIMITED",
    exporterAddr:  docHdr?.exporterAddr  || "FLAT/RM 511 5/F MING SANG INDUSTRIAL BUILDING",
    consignee:     docHdr?.consignee     || "",
    consigneeAddr: docHdr?.consigneeAddr || "",
    iec:           docHdr?.iec           || "",
    invNo:         docHdr?.invNo         || "",
    date:          docHdr?.date          || new Date().toISOString().slice(0, 10),
    bl:            docHdr?.bl            || "",
    pct:           String(docHdr?.pct    ?? 0.6),
    rate:          String(docHdr?.rate   ?? 0.137),
  });

  const upd = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const commitHeader = () => {
    setDocHdr({
      exporter:      form.exporter,
      exporterAddr:  form.exporterAddr,
      consignee:     form.consignee,
      consigneeAddr: form.consigneeAddr,
      iec:           form.iec,
      invNo:         form.invNo,
      date:          form.date,
      bl:            form.bl,
      pct:           parseFloat(form.pct),
      rate:          parseFloat(form.rate),
    });
  };

  const previewPdf = (ty: "pl" | "ci") => {
    commitHeader();
    setGenDocTy(ty);
    openModal(ty === "pl" ? "doc-pl" : "doc-ci");
  };

  const exportExcel = (ty: "pl" | "ci") => {
    commitHeader();
    showToast(`Exporting ${ty === "pl" ? "Packing List" : "Commercial Invoice"} Excel...`);
    closeModal();
  };

  return (
    <Modal title="Generate Document" wide onClose={closeModal}>
      <div className="grid grid-cols-2 gap-x-4">
        <div>
          <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Exporter</p>
          <Input label="Company" value={form.exporter}      onChange={(e) => upd("exporter",      e.target.value)} />
          <Input label="Address" value={form.exporterAddr}  onChange={(e) => upd("exporterAddr",  e.target.value)} />
          <Input label="IEC"     value={form.iec}           onChange={(e) => upd("iec",           e.target.value)} />
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Consignee</p>
          <Input label="Company" value={form.consignee}     onChange={(e) => upd("consignee",     e.target.value)} />
          <Input label="Address" value={form.consigneeAddr} onChange={(e) => upd("consigneeAddr", e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 mt-1">
        <div>
          <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Invoice</p>
          <Input label="Invoice No."  value={form.invNo} onChange={(e) => upd("invNo", e.target.value)} />
          <Input label="Date"         type="date" value={form.date} onChange={(e) => upd("date", e.target.value)} />
          <Input label="BL No."       value={form.bl}    onChange={(e) => upd("bl",    e.target.value)} />
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Rates</p>
          <Input label="Declared % (e.g. 0.6 = 60%)" type="number" step="0.01" value={form.pct}  onChange={(e) => upd("pct",  e.target.value)} />
          <Input label="Exchange Rate ¥→$"            type="number" step="0.001" value={form.rate} onChange={(e) => upd("rate", e.target.value)} />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100">
        <div className="grid grid-cols-2 gap-3">
          {(["pl", "ci"] as const).map((ty) => (
            <div key={ty} className="border border-slate-200 rounded-lg p-3">
              <p className="text-[10px] font-bold text-slate-600 mb-2">
                {ty === "pl" ? "📦 Packing List" : "💰 Commercial Invoice"}
              </p>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1" variant="default" onClick={() => previewPdf(ty)}>
                  Preview PDF
                </Button>
                <Button size="sm" className="flex-1" onClick={() => exportExcel(ty)}>
                  Export Excel
                </Button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-3">
          <Button onClick={closeModal}>Cancel</Button>
        </div>
      </div>
    </Modal>
  );
}
