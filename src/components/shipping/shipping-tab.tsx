"use client";

import { useState, useRef } from "react";
import { FileText, Upload, Eye, Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useApp } from "@/providers/app-provider";
import { CONTAINERS } from "@/lib/constants/data";

type TelexVal = "pending" | "released" | "not_required";

interface UploadedFile {
  name: string;
  date: string;
  by: string;
  url?: string;
}

const TELEX_OPTIONS: Array<{ v: TelexVal; l: string; active: string }> = [
  { v: "pending",      l: "Pending",  active: "#f59e0b" },
  { v: "released",     l: "Released", active: "#10b981" },
  { v: "not_required", l: "N/R",      active: "#94a3b8" },
];

const today = () => new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export function ShippingTab() {
  const { showToast, openFileViewer } = useApp();

  const [selectedCt, setSelectedCt] = useState(CONTAINERS[0]?.id ?? "");

  const [blMap, setBlMap]     = useState<Record<string, string>>(() =>
    Object.fromEntries(CONTAINERS.map((c) => [c.id, c.bl || ""]))
  );
  const [telexMap, setTelexMap] = useState<Record<string, TelexVal>>(() =>
    Object.fromEntries(CONTAINERS.map((c) => [c.id, (c.tx as TelexVal) || "pending"]))
  );
  const [blFiles, setBlFiles]   = useState<Record<string, UploadedFile[]>>(() =>
    Object.fromEntries(CONTAINERS.map((c) => [
      c.id,
      c.bl ? [{ name: `BL_${c.num}.pdf`, date: "15 Feb 2026", by: "Danny" }] : [],
    ]))
  );
  const [genDocs, setGenDocs]   = useState<UploadedFile[]>([
    { name: "BL_GCXU6014339.pdf",    date: "16 Feb 2026", by: "Danny" },
    { name: "CO_GCXU6014339.pdf",    date: "17 Feb 2026", by: "Danny" },
    { name: "PLIST_GCXU6014339.pdf", date: "16 Feb 2026", by: "Danny" },
  ]);

  const blUploadRef  = useRef<HTMLInputElement>(null);
  const genUploadRef = useRef<HTMLInputElement>(null);

  const ct = CONTAINERS.find((c) => c.id === selectedCt) ?? CONTAINERS[0];

  const handleBlUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBlFiles((prev) => ({
      ...prev,
      [selectedCt]: [...(prev[selectedCt] ?? []), { name: file.name, date: today(), by: "You" }],
    }));
    showToast(`BL uploaded: ${file.name}`);
    e.target.value = "";
  };

  const handleGenUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setGenDocs((prev) => [...prev, { name: file.name, date: today(), by: "You" }]);
    showToast(`Document uploaded: ${file.name}`);
    e.target.value = "";
  };

  const removeBlFile  = (ctId: string, idx: number) =>
    setBlFiles((prev) => ({ ...prev, [ctId]: prev[ctId].filter((_, i) => i !== idx) }));
  const removeGenDoc  = (idx: number) =>
    setGenDocs((prev) => prev.filter((_, i) => i !== idx));

  const FileRow = ({ f, onRemove, color = "#6366f1" }: { f: UploadedFile; onRemove: () => void; color?: string }) => (
    <div className="flex items-center gap-2 border border-slate-100 rounded-lg p-2 hover:bg-slate-50">
      <FileText size={14} color={color} className="shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="text-[11px] font-semibold truncate">{f.name}</div>
        <div className="text-[9px] text-slate-400">{f.date} · {f.by}</div>
      </div>
      <button
        onClick={() => openFileViewer(f.name, f.url)}
        title="View"
        className="p-1 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors">
        <Eye size={11} />
      </button>
      <button
        onClick={() => f.url ? (() => { const a = document.createElement("a"); a.href = f.url!; a.download = f.name; a.click(); })() : showToast(`Downloading ${f.name}...`)}
        title="Download"
        className="p-1 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors">
        <Download size={11} />
      </button>
      <button onClick={onRemove} title="Remove"
        className="p-1 rounded hover:bg-red-100 text-slate-300 hover:text-red-500 transition-colors">
        <Trash2 size={11} />
      </button>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

      {/* ── Left: BL + Telex per container ─────────────────── */}
      <Card className="p-3">
        {/* Container selector tabs */}
        <div className="flex gap-1 mb-3 border-b border-slate-100 pb-2">
          {CONTAINERS.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCt(c.id)}
              className="px-2.5 py-1 rounded-md text-[10px] font-bold transition-colors"
              style={{
                background: selectedCt === c.id ? "#3b82f6" : "#f1f5f9",
                color:      selectedCt === c.id ? "white"   : "#64748b",
              }}
            >
              {c.num}
            </button>
          ))}
        </div>

        <h3 className="text-[12px] font-bold mb-3 text-slate-700">
          BL — {ct?.num}
        </h3>

        {/* BL Number input */}
        <div className="mb-3">
          <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">BL Number</label>
          <input
            value={blMap[selectedCt] ?? ""}
            onChange={(e) => setBlMap((p) => ({ ...p, [selectedCt]: e.target.value }))}
            placeholder="Enter BL number..."
            className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 text-[11px] outline-none focus:border-blue-400"
          />
        </div>

        {/* Telex toggle */}
        <div className="mb-3">
          <label className="block text-[10px] font-semibold text-slate-500 mb-1.5">Telex Release</label>
          <div className="flex border border-slate-200 rounded-lg overflow-hidden">
            {TELEX_OPTIONS.map((o) => {
              const active = telexMap[selectedCt] === o.v;
              return (
                <button
                  key={o.v}
                  onClick={() => { setTelexMap((p) => ({ ...p, [selectedCt]: o.v })); showToast(`Telex: ${o.l}`); }}
                  className="flex-1 py-1.5 text-[10px] font-semibold border-none cursor-pointer transition-all"
                  style={{ background: active ? o.active : "white", color: active ? "white" : "#64748b" }}
                >
                  {o.l}
                </button>
              );
            })}
          </div>
        </div>

        {/* BL files for this container */}
        <div className="flex flex-col gap-1.5 mb-2">
          {(blFiles[selectedCt] ?? []).map((f, i) => (
            <FileRow key={i} f={f} color="#3b82f6" onRemove={() => removeBlFile(selectedCt, i)} />
          ))}
        </div>

        {/* Drop / upload zone */}
        <div
          className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center text-slate-400 text-[10px] cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-colors"
          onClick={() => blUploadRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files?.[0];
            if (!file) return;
            setBlFiles((prev) => ({
              ...prev,
              [selectedCt]: [...(prev[selectedCt] ?? []), { name: file.name, date: today(), by: "You" }],
            }));
            showToast(`BL uploaded: ${file.name}`);
          }}
        >
          <Upload size={18} className="mx-auto mb-1.5 opacity-50" />
          <div className="font-semibold">Drop BL here or click to upload</div>
          <div className="text-[9px] mt-0.5 text-slate-300">PDF, JPG, PNG accepted</div>
          <input ref={blUploadRef} type="file" className="hidden" onChange={handleBlUpload} />
        </div>
      </Card>

      {/* ── Right: General shipping documents ──────────────── */}
      <Card className="p-3">
        <div className="flex justify-between items-center mb-3">
          <div>
            <h3 className="text-[13px] font-bold m-0">Documents</h3>
            <p className="text-[10px] text-slate-400 m-0">{genDocs.length} file{genDocs.length !== 1 ? "s" : ""}</p>
          </div>
          <Button size="sm" variant="primary" onClick={() => genUploadRef.current?.click()}>
            <Upload size={10} /> Upload
          </Button>
          <input ref={genUploadRef} type="file" className="hidden" onChange={handleGenUpload} />
        </div>

        <div
          className="flex flex-col gap-1.5 mb-3"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files?.[0];
            if (!file) return;
            setGenDocs((prev) => [...prev, { name: file.name, date: today(), by: "You" }]);
            showToast(`Document uploaded: ${file.name}`);
          }}
        >
          {genDocs.map((d, i) => (
            <FileRow key={i} f={d} onRemove={() => removeGenDoc(i)} />
          ))}
          {genDocs.length === 0 && (
            <div className="py-8 text-center text-slate-400 text-[11px]">No documents yet — upload one</div>
          )}
        </div>

        {/* Drop hint when empty */}
        {genDocs.length > 0 && (
          <div className="border-2 border-dashed border-slate-100 rounded-lg p-3 text-center text-[9px] text-slate-300">
            Drop files here to upload
          </div>
        )}
      </Card>

    </div>
  );
}
