"use client";

import { Download, RefreshCw, AlertCircle, CheckCircle, Clock, XCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/providers/app-provider";

const JOBS = [
  { id: "j1", name: "Shop Orders — MB S1",       type: "ZIP",  size: "2.4 MB", created: "2026-02-12 14:32", st: "completed", by: "Danny" },
  { id: "j2", name: "Packing List — GCXU6014339", type: "PDF",  size: "1.1 MB", created: "2026-02-12 14:35", st: "completed", by: "Danny" },
  { id: "j3", name: "Commercial Invoice — MB",    type: "PDF",  size: "0.8 MB", created: "2026-02-12 14:36", st: "completed", by: "Danny" },
  { id: "j4", name: "Payment List — MB S1",       type: "PDF",  size: "0.3 MB", created: "2026-02-13 09:15", st: "completed", by: "Danny" },
  { id: "j5", name: "Master Table — S3",          type: "XLSX", size: "0.5 MB", created: "2026-02-15 11:00", st: "processing", by: "Danny" },
  { id: "j6", name: "Shop Orders — IB S2",        type: "ZIP",  size: "—",      created: "2026-02-10 08:22", st: "expired",    by: "Danny" },
  { id: "j7", name: "Packing List — MRKU4823901", type: "PDF",  size: "—",      created: "2026-02-14 16:45", st: "failed",     by: "Danny" },
];

const STATUS_MAP: Record<string, { icon: React.ElementType; c: string; b: string; l: string }> = {
  completed:  { icon: CheckCircle,  c: "#10b981", b: "#ecfdf5", l: "Completed" },
  processing: { icon: Clock,        c: "#f59e0b", b: "#fffbeb", l: "Processing" },
  failed:     { icon: XCircle,      c: "#ef4444", b: "#fef2f2", l: "Failed" },
  expired:    { icon: AlertCircle,  c: "#94a3b8", b: "#f1f5f9", l: "Expired" },
};

export default function ExportsPage() {
  const { showToast } = useApp();

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-[17px] font-bold m-0">Export Jobs</h1>
          <p className="text-[11px] text-slate-400 m-0">{JOBS.length} jobs · {JOBS.filter((j) => j.st === "completed").length} ready</p>
        </div>
      </div>

      <Card className="p-0 overflow-hidden">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              {["File Name", "Type", "Size", "Created", "By", "Status", "Actions"].map((h) => (
                <th key={h} className="text-left px-3 py-2.5 text-[9px] font-semibold text-slate-400 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {JOBS.map((j) => {
              const s = STATUS_MAP[j.st];
              return (
                <tr key={j.id} className="border-b border-slate-50 hover:bg-slate-50">
                  <td className="px-3 py-2.5 font-semibold text-slate-800">{j.name}</td>
                  <td className="px-3 py-2.5">
                    <Badge t={j.type} c="#6366f1" b="#eef2ff" />
                  </td>
                  <td className="px-3 py-2.5 text-slate-500">{j.size}</td>
                  <td className="px-3 py-2.5 text-slate-500">{j.created}</td>
                  <td className="px-3 py-2.5 text-slate-500">{j.by}</td>
                  <td className="px-3 py-2.5">
                    <Badge t={s.l} c={s.c} b={s.b} />
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex gap-1.5">
                      {j.st === "completed" && (
                        <Button size="sm" onClick={() => showToast("Downloading " + j.name + "...")}>
                          <Download size={10} />
                        </Button>
                      )}
                      {(j.st === "failed" || j.st === "expired") && (
                        <Button size="sm" onClick={() => showToast("Retrying " + j.name + "...")}>
                          <RefreshCw size={10} /> Retry
                        </Button>
                      )}
                      {j.st === "processing" && (
                        <span className="text-[10px] text-amber-500 flex items-center gap-1">
                          <Clock size={10} className="animate-spin" /> Processing...
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
