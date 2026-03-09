"use client";

import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { fc } from "@/lib/utils/formatters";
import type { Session } from "@/lib/types";

const SHOP_LIST = [
  { c: "01", n: "Danny Blankets",  a: "义乌国际商贸城1区", p: 3, t: 9895 },
  { c: "02", n: "Yiwu Textiles",   a: "义乌国际商贸城2区", p: 3, t: 6390 },
  { c: "03", n: "Golden Thread",   a: "义乌国际商贸城3区", p: 3, t: 10223 },
  { c: "04", n: "Silk Road Home",  a: "义乌国际商贸城1区", p: 3, t: 3250 },
  { c: "05", n: "Home Plus",       a: "义乌国际商贸城4区", p: 1, t: 3800 },
];

export function ShopsTab({ session }: { session: Session }) {
  const router = useRouter();

  return (
    <Card className="p-0 overflow-hidden">
      <div className="px-3 py-2.5 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
        <span className="text-[11px] font-bold">{SHOP_LIST.length} Shops</span>
      </div>
      {SHOP_LIST.map((s, i) => (
        <div
          key={i}
          className="flex justify-between items-center px-3 py-2.5 border-b border-slate-50"
        >
          <div className="flex items-center gap-2.5">
            <span className="font-bold text-[11px] text-blue-500">{s.c}</span>
            <div>
              <div className="font-semibold text-[11px]">{s.n}</div>
              <div className="text-[9px] text-slate-400">{s.a}</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] text-slate-500">{s.p} products · {fc(s.t)}</span>
            <Button
              size="sm"
              onClick={() => router.push(`/sessions/${session.id}/shop-order?shop=${i}`)}
            >
              <FileText size={10} /> Shop Order
            </Button>
          </div>
        </div>
      ))}
    </Card>
  );
}
