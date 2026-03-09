"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ChevronRight, Phone, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useApp } from "@/providers/app-provider";
import { fc } from "@/lib/utils/formatters";

const SHOPS_DATA = [
  { id: "sh1", code: "01", name: "Danny Blankets",  addr: "义乌国际商贸城1区C座30339", contact: "张三", phone: "18966038727", bank: "622848****789", accountName: "张伟", products: 3, total: 9895, sessions: 4, os: 1919 },
  { id: "sh2", code: "02", name: "Yiwu Textiles",   addr: "义乌国际商贸城2区D座22158", contact: "李四", phone: "13612345678", bank: "621226****456", accountName: "李明", products: 3, total: 6390, sessions: 3, os: 3870 },
  { id: "sh3", code: "03", name: "Golden Thread",   addr: "义乌国际商贸城3区A座14521", contact: "王五", phone: "15800234567", bank: "625503****123", accountName: "王华", products: 3, total: 10223, sessions: 5, os: 184 },
  { id: "sh4", code: "04", name: "Silk Road Home",  addr: "义乌国际商贸城1区B座08934", contact: "赵六", phone: "17788901234", bank: "", accountName: "", products: 3, total: 3250, sessions: 2, os: 825 },
  { id: "sh5", code: "05", name: "Home Plus",       addr: "义乌国际商贸城4区C座55201", contact: "孙七", phone: "13900112233", bank: "621000****321", accountName: "孙强", products: 1, total: 3800, sessions: 3, os: 0 },
  { id: "sh6", code: "06", name: "Eastern Craft",   addr: "义乌国际商贸城2区A座29401", contact: "周八", phone: "18500998877", bank: "", accountName: "", products: 0, total: 0, sessions: 1, os: 0 },
];

export default function ShopDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { openModal } = useApp();

  const shop = SHOPS_DATA.find((s) => s.id === id) || SHOPS_DATA[0];

  return (
    <div>
      <div className="flex items-center gap-1.5 mb-3 text-[11px] text-slate-400">
        <span className="cursor-pointer text-blue-500 hover:underline" onClick={() => router.push("/shops")}>Shops</span>
        <ChevronRight size={10} />
        <span className="font-semibold text-slate-900">{shop.name}</span>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <button onClick={() => router.back()} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
            <ArrowLeft size={14} />
          </button>
          <div>
            <h1 className="text-[16px] font-bold m-0">{shop.code} — {shop.name}</h1>
            <p className="text-[11px] text-slate-400 m-0">{shop.addr}</p>
          </div>
        </div>
        <Button size="sm" onClick={() => openModal("add-shop")}>Edit</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <Card className="p-3 md:col-span-2">
          <h3 className="text-[12px] font-bold mb-3">Contact & Banking</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[11px]">
            {[
              ["Contact Person", shop.contact],
              ["Phone",          shop.phone],
              ["Bank Account",   shop.bank  || "—"],
              ["Account Name",   shop.accountName || "—"],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-slate-50 py-1.5 flex justify-between">
                <span className="text-slate-400">{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1.5 mt-3 text-[10px] text-slate-500">
            <MapPin size={11} />{shop.addr}
          </div>
          {shop.phone && (
            <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-500">
              <Phone size={11} />{shop.phone}
            </div>
          )}
        </Card>

        <Card className="p-3">
          <h3 className="text-[12px] font-bold mb-3">Financial Summary</h3>
          <div className="flex flex-col gap-2 text-[11px]">
            {[
              { l: "Sessions",  v: shop.sessions,     c: "#3b82f6" },
              { l: "Products",  v: shop.products,     c: "#8b5cf6" },
              { l: "Total ¥",   v: fc(shop.total),    c: "#10b981" },
              { l: "O/S ¥",     v: fc(shop.os),       c: shop.os > 0 ? "#ef4444" : "#10b981" },
            ].map((k, i) => (
              <div key={i} className="flex justify-between border-b border-slate-50 py-1">
                <span className="text-slate-400">{k.l}</span>
                <span className="font-bold" style={{ color: k.c }}>{String(k.v)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6 text-center text-slate-400 text-[11px]">
        Session history for this shop will appear here.
      </Card>
    </div>
  );
}
