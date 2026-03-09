import type { Customer, Session, Product, Container, Box, AirBox, ShopPayment, Receivable, Expense, Note } from "@/lib/types";

export const CUSTOMERS: Customer[] = [
  { id: "c1", px: "MB", nm: "EMARES GOODS WHOLESALERS CO LLC", ct: "Mohammed", cur: "CNY", sess: 8, os: 7230, st: "active", addr: "Dubai, UAE", iec: "BDXPV8556P" },
  { id: "c2", px: "IB", nm: "INTLMART DECO PARK", ct: "Ibrahim", cur: "CNY", sess: 5, os: 2245, st: "active", addr: "Sharjah, UAE" },
  { id: "c3", px: "AL", nm: "AL RAYA TRADING LLC", ct: "Ahmed", cur: "AED", sess: 6, os: 12500, st: "active", addr: "Abu Dhabi, UAE" },
  { id: "c4", px: "DX", nm: "DUBAI EXPORTS FZCO", ct: "Rashid", cur: "CNY", sess: 4, os: 10520, st: "inactive", addr: "JAFZA, Dubai" },
  { id: "c5", px: "NJ", nm: "NOOR AL JOOD TRADING LLC", ct: "Khalid", cur: "AED", sess: 3, os: 5800, st: "active", addr: "Ajman, UAE" },
  { id: "c6", px: "GS", nm: "GULF STAR GENERAL TRADING", ct: "Faisal", cur: "CNY", sess: 2, os: 0, st: "active", addr: "Dubai, UAE" },
];

export const SESSIONS: Session[] = [
  { id: "s1", cust: CUSTOMERS[0], dt: "2026-02-01", st: "container_assigned", sm: "fcl", sh: 6, pr: 19, cny: 20695, cbm: 8.4, cn: 2 },
  { id: "s2", cust: CUSTOMERS[0], dt: "2026-01-15", st: "closed", sm: "fcl", sh: 4, pr: 12, cny: 15200, cbm: 6.2, cn: 1 },
  { id: "s3", cust: CUSTOMERS[1], dt: "2026-02-10", st: "active", sm: null, sh: 3, pr: 8, cny: 9800, cbm: 3.1, cn: 0 },
  { id: "s4", cust: CUSTOMERS[2], dt: "2026-01-28", st: "docs_generated", sm: "lcl_sea", sh: 5, pr: 14, cny: 18400, cbm: 5.8, cn: 3 },
  { id: "s5", cust: CUSTOMERS[2], dt: "2026-02-15", st: "active", sm: "lcl_air", sh: 2, pr: 5, cny: 6200, cbm: 1.2, cn: 1 },
  { id: "s6", cust: CUSTOMERS[3], dt: "2026-01-10", st: "finance_verified", sm: "fcl", sh: 7, pr: 22, cny: 31500, cbm: 12.8, cn: 3 },
  { id: "s7", cust: CUSTOMERS[0], dt: "2025-12-20", st: "shipping_completed", sm: "fcl", sh: 5, pr: 16, cny: 24300, cbm: 9.1, cn: 2 },
  { id: "s8", cust: CUSTOMERS[1], dt: "2026-01-05", st: "closed", sm: "lcl_sea", sh: 4, pr: 11, cny: 13700, cbm: 4.6, cn: 2 },
  { id: "s9", cust: CUSTOMERS[4], dt: "2026-02-18", st: "in_review", sm: "fcl", sh: 3, pr: 9, cny: 11200, cbm: 4.2, cn: 1 },
  { id: "s10", cust: CUSTOMERS[5], dt: "2026-02-22", st: "active", sm: null, sh: 2, pr: 6, cny: 7400, cbm: 2.1, cn: 0 },
  { id: "s11", cust: CUSTOMERS[2], dt: "2025-11-30", st: "closed", sm: "fcl", sh: 8, pr: 26, cny: 38900, cbm: 15.3, cn: 4 },
  { id: "s12", cust: CUSTOMERS[0], dt: "2026-02-25", st: "in_review", sm: "lcl_air", sh: 2, pr: 7, cny: 8900, cbm: 1.8, cn: 1 },
];

export const PRODUCTS: Product[] = [
  { id: "p1", ic: "MB01-1", sc: "01", sn: "Danny Blankets", ds: "150*200cm 2kg 2layer +bag", c: 3, u: "pc", pk: 35, tq: 105, p: 31, tc: 3255, cb: 0.35, tcb: 1.05, gw: 15, tgw: 45, up: 0.51, ct: "ct1", ph: 1 },
  { id: "p2", ic: "MB01-2", sc: "01", sn: "Danny Blankets", ds: "200*240cm 3.5kg +bag", c: 2, u: "pc", pk: 20, tq: 40, p: 61, tc: 2440, cb: 0.45, tcb: 0.9, gw: 18, tgw: 36, up: 1.02, ct: "ct1", ph: 1 },
  { id: "p3", ic: "MB01-3", sc: "01", sn: "Danny Blankets", ds: "180*220cm 2.5kg fleece blanket", c: 4, u: "pc", pk: 25, tq: 100, p: 42, tc: 4200, cb: 0.38, tcb: 1.52, gw: 14, tgw: 56, up: 0.72, ct: "ct1", ph: 1 },
  { id: "p4", ic: "MB02-1", sc: "02", sn: "Yiwu Textiles", ds: "Curtain 140*260cm polyester", c: 4, u: "pc", pk: 30, tq: 120, p: 22, tc: 2640, cb: 0.28, tcb: 1.12, gw: 12, tgw: 48, up: 0.45, ct: "ct1", ph: 0 },
  { id: "p5", ic: "MB02-2", sc: "02", sn: "Yiwu Textiles", ds: "Shower curtain 180*200cm", c: 3, u: "pc", pk: 25, tq: 75, p: 18, tc: 1350, cb: 0.22, tcb: 0.66, gw: 8, tgw: 24, up: 0.37, ct: null, ph: 1 },
  { id: "p6", ic: "MB02-3", sc: "02", sn: "Yiwu Textiles", ds: "Table runner 40*180cm jacquard", c: 5, u: "pc", pk: 40, tq: 200, p: 12, tc: 2400, cb: 0.15, tcb: 0.75, gw: 4, tgw: 20, up: 0.22, ct: "ct1", ph: 0 },
  { id: "p7", ic: "MB03-1", sc: "03", sn: "Golden Thread", ds: "Bedsheet set 4pcs cotton", c: 5, u: "set", pk: 15, tq: 75, p: 85, tc: 6375, cb: 0.4, tcb: 2.0, gw: 20, tgw: 100, up: 1.39, ct: "ct2", ph: 1 },
  { id: "p8", ic: "MB03-2", sc: "03", sn: "Golden Thread", ds: "Duvet cover 200*230cm microfiber", c: 3, u: "set", pk: 12, tq: 36, p: 68, tc: 2448, cb: 0.42, tcb: 1.26, gw: 18, tgw: 54, up: 1.15, ct: "ct2", ph: 1 },
  { id: "p9", ic: "MB03-3", sc: "03", sn: "Golden Thread", ds: "Pillow case pair 48*74cm", c: 2, u: "pair", pk: 50, tq: 100, p: 14, tc: 1400, cb: 0.12, tcb: 0.24, gw: 5, tgw: 10, up: 0.24, ct: null, ph: 0 },
  { id: "p10", ic: "MB04-1", sc: "04", sn: "Silk Road Home", ds: "Cushion cover 45*45cm", c: 2, u: "pc", pk: 50, tq: 100, p: 8.5, tc: 850, cb: 0.1, tcb: 0.2, gw: 3, tgw: 6, up: 0.15, ct: null, ph: 0 },
  { id: "p11", ic: "MB04-2", sc: "04", sn: "Silk Road Home", ds: "Throw pillow 50*50cm filled", c: 3, u: "pc", pk: 20, tq: 60, p: 22, tc: 1320, cb: 0.25, tcb: 0.75, gw: 6, tgw: 18, up: 0.38, ct: "ct1", ph: 0 },
  { id: "p12", ic: "MB04-3", sc: "04", sn: "Silk Road Home", ds: "Decorative cushion cover set 2pcs", c: 2, u: "set", pk: 30, tq: 60, p: 18, tc: 1080, cb: 0.15, tcb: 0.3, gw: 4, tgw: 8, up: 0.31, ct: "ct2", ph: 1 },
  { id: "p13", ic: "MB05-1", sc: "05", sn: "Home Plus", ds: "Bath towel set 4pcs 600gsm", c: 4, u: "set", pk: 10, tq: 40, p: 95, tc: 3800, cb: 0.45, tcb: 1.8, gw: 22, tgw: 88, up: 1.58, ct: "ct2", ph: 0 },
];

export const CONTAINERS: Container[] = [
  { id: "ct1", num: "GCXU6014339", ty: "40ft_hc", st: "loading", uc: 55.2, cap: 68, pl: "Ningbo", pd: "Dubai", bl: "HASLC56260100835", tx: "released", pc: 42, gw: 1503, lb: "Container GCXU6014339", etd: "2026-02-15", eta: "2026-03-10" },
  { id: "ct2", num: "MRKU4823901", ty: "40ft_hc", st: "created", uc: 12.5, cap: 68, pl: "Ningbo", pd: "Dubai", bl: "", tx: "pending", pc: 8, gw: 320, lb: "Container MRKU4823901", etd: "2026-02-20", eta: "2026-03-15" },
];

export const BOXES: Box[] = [
  { id: "bx1", ty: "lcl", st: "loading", uc: 12.3, cap: 15.5, pl: "Ningbo", pd: "Dubai", pc: 18, gw: 420, lb: "Box 1" },
  { id: "bx2", ty: "lcl", st: "created", uc: 5.1, cap: 15.5, pl: "Ningbo", pd: "Dubai", pc: 6, gw: 180, lb: "Box 2" },
];

export const AIR_BOXES: AirBox[] = [
  { id: "ab1", ty: "air", st: "loading", uc: 2.5, cap: null, wc: 200, uw: 185, pl: "Yiwu", pd: "Dubai", pc: 8, gw: 185, lb: "Box 1" },
];

export const SHOP_PAYMENTS: ShopPayment[] = [
  { id: "r1", sc: "01", sn: "Danny Blankets", am: 8340, bk: "622848****789", hl: "张三", dp: 500, cm: 3, nt: 8089.80, pd: 5670, os: 1919.80, st: "partial" },
  { id: "r2", sc: "02", sn: "Yiwu Textiles", am: 3990, bk: "621226****456", hl: "李四", dp: 0, cm: 3, nt: 3870.30, pd: 0, os: 3870.30, st: "unpaid" },
  { id: "r3", sc: "03", sn: "Golden Thread", am: 6375, bk: "625503****123", hl: "王五", dp: 200, cm: 3, nt: 6183.75, pd: 5800, os: 183.75, st: "paid" },
  { id: "r4", sc: "04", sn: "Silk Road Home", am: 850, bk: "", hl: "", dp: 0, cm: 3, nt: 824.50, pd: 0, os: 824.50, st: "unpaid" },
];

export const RECEIVABLES: Receivable[] = [
  { id: "v1", inv: "AMB01120226", dt: "2026-02-12", cn: "GCXU6014339", cu: "MB", au: 2835.22, pd: 2000, os: 835.22, st: "partial", py: [{ d: "2026-02-15", m: "Bank Transfer", a: 1000, r: "TT-0215" }, { d: "2026-02-20", m: "Bank Transfer", a: 1000, r: "TT-0220" }] },
  { id: "v2", inv: "AMB02120226", dt: "2026-02-12", cn: "MRKU4823901", cu: "MB", au: 1245, pd: 0, os: 1245, st: "unpaid", py: [] },
  { id: "v3", inv: "IB20060226", dt: "2026-02-06", cn: "IAAU1100380", cu: "IB", au: 5245, pd: 3000, os: 2245, st: "partial", py: [{ d: "2026-02-15", m: "Bank Transfer", a: 2000, r: "TT-0215" }, { d: "2026-02-20", m: "Cash", a: 1000, r: "CASH-022" }] },
  { id: "v4", inv: "AMB01150126", dt: "2026-01-15", cn: "TRIU8834521", cu: "MB", au: 5150, pd: 5150, os: 0, st: "paid", py: [{ d: "2026-01-20", m: "Bank Transfer", a: 5150, r: "TT-0120" }] },
  { id: "v5", inv: "AL01280126", dt: "2026-01-28", cn: "TCKU3842710", cu: "AL", au: 8200, pd: 4000, os: 4200, st: "partial", py: [{ d: "2026-02-01", m: "Bank Transfer", a: 4000, r: "TT-0201" }] },
  { id: "v6", inv: "DX01100126", dt: "2026-01-10", cn: "MSDU6234891", cu: "DX", au: 9800, pd: 0, os: 9800, st: "unpaid", py: [] },
  { id: "v7", inv: "AL02150226", dt: "2026-02-15", cn: "HLXU4521830", cu: "AL", au: 4350, pd: 4350, os: 0, st: "paid", py: [{ d: "2026-02-18", m: "Bank Transfer", a: 4350, r: "TT-0218" }] },
  { id: "v8", inv: "IB01050126", dt: "2026-01-05", cn: "CAIU7823401", cu: "IB", au: 3680, pd: 3680, os: 0, st: "paid", py: [{ d: "2026-01-10", m: "Bank Transfer", a: 3680, r: "TT-0110" }] },
  { id: "v9", inv: "NJ01180226", dt: "2026-02-18", cn: "TCKU9012345", cu: "NJ", au: 5800, pd: 0, os: 5800, st: "unpaid", py: [] },
];

export const EXPENSES: Expense[] = [
  { id: "e1", ty: "Freight", ds: "Sea freight GCXU6014339", am: 12500, cr: "CNY", dt: "2026-02-15", cu: "MB" },
  { id: "e2", ty: "Customs", ds: "Customs clearance Dubai", am: 3200, cr: "CNY", dt: "2026-02-18", cu: "MB" },
  { id: "e3", ty: "Commission", ds: "Agent commission Feb", am: 450, cr: "CNY", dt: "2026-02-20", cu: "MB" },
  { id: "e4", ty: "Insurance", ds: "Cargo insurance IB shipment", am: 1800, cr: "CNY", dt: "2026-02-10", cu: "IB" },
  { id: "e5", ty: "Freight", ds: "Sea freight MRKU4823901", am: 11800, cr: "CNY", dt: "2026-02-20", cu: "MB" },
  { id: "e6", ty: "Customs", ds: "Customs AL RAYA Jan", am: 2800, cr: "CNY", dt: "2026-01-30", cu: "AL" },
  { id: "e7", ty: "Inspection", ds: "Pre-shipment inspection DX", am: 1200, cr: "CNY", dt: "2026-01-12", cu: "DX" },
  { id: "e8", ty: "Freight", ds: "Air freight LCL AL", am: 6500, cr: "CNY", dt: "2026-02-16", cu: "AL" },
  { id: "e9", ty: "Commission", ds: "Agent commission Jan", am: 380, cr: "CNY", dt: "2026-01-25", cu: "IB" },
  { id: "e10", ty: "Warehouse", ds: "Yiwu warehouse storage Feb", am: 900, cr: "CNY", dt: "2026-02-28", cu: "MB" },
  { id: "e11", ty: "Insurance", ds: "Cargo insurance DX shipment", am: 2200, cr: "CNY", dt: "2026-01-14", cu: "DX" },
  { id: "e12", ty: "Customs", ds: "Customs IB Jan container", am: 2600, cr: "CNY", dt: "2026-01-20", cu: "IB" },
];

export const DEFAULT_NOTES: Note[] = [
  { id: "n1", tx: "需要给我准确的体积，送货还需要每款称重量", co: "red", df: true },
  { id: "n2", tx: "请在2月5日前交货", co: "red", df: false },
  { id: "n3", tx: "需要贴标签 - 样品已发", co: "black", df: false },
];

export const CONTAINER_CAPACITIES: Record<string, number> = {
  "20ft": 28,
  "40ft": 58,
  "40ft_hc": 68,
};
