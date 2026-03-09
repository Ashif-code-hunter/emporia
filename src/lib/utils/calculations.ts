import type { Product, ShopPayment } from "@/lib/types";

export function recalcProduct(row: Product): Product {
  const r = { ...row };
  r.tq  = r.c  * r.pk;
  r.tc  = r.tq * r.p;
  r.tcb = r.c  * r.cb;
  r.tgw = r.c  * r.gw;
  return r;
}

export function recalcPayment(row: ShopPayment): ShopPayment {
  const to_be_paid = Math.round(row.am - row.dp - (row.am * (row.cm || 0) / 100));
  const paid = row.paid ?? 0;
  const os = Math.max(0, to_be_paid - paid);
  const st = paid >= to_be_paid ? "paid" : paid > 0 ? "partial" : "unpaid";
  return { ...row, to_be_paid, os, st };
}

export function grandTotal(rows: Product[], key: keyof Product): number {
  return rows.reduce((s, r) => s + ((r[key] as number) || 0), 0);
}
