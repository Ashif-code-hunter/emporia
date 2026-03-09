"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronRight, Ship, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { ProdImg } from "@/components/shared/prod-img";
import { useApp } from "@/providers/app-provider";
import { CONTAINERS } from "@/lib/constants/data";
import { fc } from "@/lib/utils/formatters";

const TELEX_COLOR: Record<string, string> = { pending: "#f59e0b", released: "#10b981", not_required: "#94a3b8" };
const TELEX_LABEL: Record<string, string> = { pending: "Pending", released: "Released", not_required: "N/R" };

export default function ContainerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { mtRows, openModal } = useApp();

  const ct = CONTAINERS.find((c) => c.id === id) || CONTAINERS[0];
  const assigned = mtRows.filter((p) => p.ct === ct.id);

  return (
    <div>
      <div className="flex items-center gap-1.5 mb-3 text-[11px] text-slate-400">
        <span className="cursor-pointer text-blue-500 hover:underline" onClick={() => router.back()}>Session</span>
        <ChevronRight size={10} />
        <span className="font-semibold text-slate-900">{ct.num}</span>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <button onClick={() => router.back()} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
            <ArrowLeft size={14} />
          </button>
          <div>
            <h1 className="text-[16px] font-bold m-0 font-mono">{ct.num}</h1>
            <p className="text-[11px] text-slate-400 m-0">{ct.ty} · {ct.lb}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => openModal("edit-container")}>Edit</Button>
          <Button size="sm" variant="primary" onClick={() => openModal("assign-products")}>Assign Products</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        {/* Utilisation */}
        <Card className="p-3 md:col-span-1">
          <h3 className="text-[12px] font-bold mb-2">Utilisation</h3>
          <ProgressBar used={ct.uc} capacity={ct.cap} unit="CBM" />
          <div className="grid grid-cols-2 gap-2 mt-3 text-[10px]">
            {[
              ["Products",  assigned.length],
              ["G.Weight",  ct.gw + " kg"],
              ["Port Load", ct.pl],
              ["Port Dest", ct.pd],
            ].map(([k, v]) => (
              <div key={k} className="text-center">
                <div className="text-slate-400 text-[9px] font-semibold uppercase">{k}</div>
                <div className="font-bold text-[12px]">{v}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Container info */}
        <Card className="p-3 md:col-span-2">
          <h3 className="text-[12px] font-bold mb-2">Container Details</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px]">
            {[
              ["Container No",  ct.num],
              ["Type",          ct.ty],
              ["Status",        ct.st],
              ["ETD",           ct.etd],
              ["ETA",           ct.eta],
              ["BL No",         ct.bl || "—"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-slate-50 py-1">
                <span className="text-slate-400">{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-3">
            <MapPin size={12} color="#64748b" />
            <span className="text-[10px] text-slate-500">{ct.pl} → {ct.pd}</span>
            <Ship size={12} color="#64748b" />
          </div>

          <div className="mt-2 flex items-center gap-2">
            <span className="text-[10px] text-slate-500 font-semibold">Telex:</span>
            <Badge
              t={TELEX_LABEL[ct.tx]}
              c={TELEX_COLOR[ct.tx]}
              b={TELEX_COLOR[ct.tx] + "22"}
            />
          </div>
        </Card>
      </div>

      {/* Assigned products */}
      <Card className="p-0 overflow-hidden">
        <div className="px-3 py-2.5 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
          <span className="text-[11px] font-bold">Assigned Products ({assigned.length})</span>
          <span className="text-[10px] text-slate-500">
            Total: {fc(assigned.reduce((s, p) => s + p.tc, 0))} · {assigned.reduce((s, p) => s + p.tcb, 0).toFixed(2)} CBM
          </span>
        </div>
        <table className="w-full text-[10px]">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left px-3 py-1.5 text-[8px] font-semibold text-slate-400 uppercase w-8">Pic</th>
              <th className="text-left px-3 py-1.5 text-[8px] font-semibold text-slate-400 uppercase">Item</th>
              <th className="text-left px-3 py-1.5 text-[8px] font-semibold text-slate-400 uppercase">Description</th>
              <th className="text-right px-3 py-1.5 text-[8px] font-semibold text-slate-400 uppercase">CTN</th>
              <th className="text-right px-3 py-1.5 text-[8px] font-semibold text-slate-400 uppercase">T.Qty</th>
              <th className="text-right px-3 py-1.5 text-[8px] font-semibold text-slate-400 uppercase">Total ¥</th>
              <th className="text-right px-3 py-1.5 text-[8px] font-semibold text-slate-400 uppercase">CBM</th>
              <th className="text-right px-3 py-1.5 text-[8px] font-semibold text-slate-400 uppercase">G.W</th>
            </tr>
          </thead>
          <tbody>
            {assigned.map((p) => (
              <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50">
                <td className="px-3 py-1.5"><ProdImg p={p} size={22} /></td>
                <td className="px-3 py-1.5 font-bold text-blue-500">{p.ic}</td>
                <td className="px-3 py-1.5 text-slate-600 max-w-[200px] truncate">{p.ds}</td>
                <td className="px-3 py-1.5 text-right">{p.c}</td>
                <td className="px-3 py-1.5 text-right font-semibold">{p.tq}</td>
                <td className="px-3 py-1.5 text-right">{fc(p.tc)}</td>
                <td className="px-3 py-1.5 text-right">{p.tcb.toFixed(2)}</td>
                <td className="px-3 py-1.5 text-right">{p.tgw}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {assigned.length === 0 && (
          <div className="py-8 text-center text-slate-400 text-[11px]">No products assigned yet</div>
        )}
      </Card>
    </div>
  );
}
