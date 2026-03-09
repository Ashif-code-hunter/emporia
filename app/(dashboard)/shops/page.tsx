"use client";

import { useRouter } from "next/navigation";
import { Plus, ChevronRight, Store } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useApp } from "@/providers/app-provider";
import { fc } from "@/lib/utils/formatters";

const SHOPS_DATA = [
  { id: "sh1", code: "01", name: "Danny Blankets",  addr: "义乌国际商贸城1区C座30339", contact: "张三", phone: "18966038727", products: 3, total: 9895, sessions: 4 },
  { id: "sh2", code: "02", name: "Yiwu Textiles",   addr: "义乌国际商贸城2区D座22158", contact: "李四", phone: "13612345678", products: 3, total: 6390, sessions: 3 },
  { id: "sh3", code: "03", name: "Golden Thread",   addr: "义乌国际商贸城3区A座14521", contact: "王五", phone: "15800234567", products: 3, total: 10223, sessions: 5 },
  { id: "sh4", code: "04", name: "Silk Road Home",  addr: "义乌国际商贸城1区B座08934", contact: "赵六", phone: "17788901234", products: 3, total: 3250, sessions: 2 },
  { id: "sh5", code: "05", name: "Home Plus",       addr: "义乌国际商贸城4区C座55201", contact: "孙七", phone: "13900112233", products: 1, total: 3800, sessions: 3 },
  { id: "sh6", code: "06", name: "Eastern Craft",   addr: "义乌国际商贸城2区A座29401", contact: "周八", phone: "18500998877", products: 0, total: 0, sessions: 1 },
];

export default function ShopsPage() {
  const router = useRouter();
  const { openModal } = useApp();

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-[17px] font-bold m-0">Shops</h1>
          <p className="text-[11px] text-slate-400 m-0">{SHOPS_DATA.length} supplier shops</p>
        </div>
        <Button variant="primary" onClick={() => openModal("add-shop")}>
          <Plus size={12} /> Add Shop
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {SHOPS_DATA.map((s) => (
          <Card
            key={s.id}
            className="p-3 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => router.push(`/shops/${s.id}`)}
          >
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                  <Store size={16} color="#3b82f6" />
                </div>
                <div>
                  <div className="font-bold text-[12px]">{s.code} — {s.name}</div>
                  <div className="text-[9px] text-slate-400 mt-0.5">{s.addr}</div>
                </div>
              </div>
              <ChevronRight size={14} color="#94a3b8" />
            </div>

            <div className="grid grid-cols-3 gap-2 mt-3 pt-2.5 border-t border-slate-100 text-[10px]">
              <div className="text-center">
                <div className="text-slate-400 text-[9px] font-semibold uppercase">Sessions</div>
                <div className="font-bold text-[13px] text-blue-500">{s.sessions}</div>
              </div>
              <div className="text-center">
                <div className="text-slate-400 text-[9px] font-semibold uppercase">Products</div>
                <div className="font-bold text-[13px]">{s.products}</div>
              </div>
              <div className="text-center">
                <div className="text-slate-400 text-[9px] font-semibold uppercase">Total ¥</div>
                <div className="font-bold text-[13px]">{s.total > 0 ? fc(s.total) : "—"}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
