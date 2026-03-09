export interface Customer {
  id: string;
  px: string;
  nm: string;
  ct: string;
  cur: string;
  sess: number;
  os: number;
  st: "active" | "inactive";
  addr: string;
  iec?: string;
}

export interface Session {
  id: string;
  cust: Customer;
  dt: string;
  st: SessionStatus;
  sm: ShipmentMode | null;
  sh: number;
  pr: number;
  cny: number;
  cbm: number;
  cn: number;
}

export type SessionStatus =
  | "active"
  | "in_review"
  | "container_assigned"
  | "docs_generated"
  | "finance_verified"
  | "shipping_completed"
  | "closed";

export type ShipmentMode = "fcl" | "lcl_sea" | "lcl_air";

export interface Product {
  id: string;
  ic: string;
  sc: string;
  sn: string;
  ds: string;
  c: number;
  u: string;
  pk: number;
  tq: number;
  p: number;
  tc: number;
  cb: number;
  tcb: number;
  gw: number;
  tgw: number;
  up: number;
  ct: string | null;
  ph: number | string;
}

export interface Container {
  id: string;
  num: string;
  ty: ContainerType;
  st: string;
  uc: number;
  cap: number;
  pl: string;
  pd: string;
  bl: string;
  tx: TelexStatus;
  pc: number;
  gw: number;
  lb: string;
  etd: string;
  eta: string;
}

export type ContainerType = "20ft" | "40ft" | "40ft_hc" | "lcl" | "air";
export type TelexStatus = "pending" | "released" | "not_required";

export interface Box {
  id: string;
  ty: "lcl";
  st: string;
  uc: number;
  cap: number;
  pl: string;
  pd: string;
  pc: number;
  gw: number;
  lb: string;
}

export interface AirBox {
  id: string;
  ty: "air";
  st: string;
  uc: number;
  cap: number | null;
  wc: number;
  uw: number;
  pl: string;
  pd: string;
  pc: number;
  gw: number;
  lb: string;
}

export interface ShopPayment {
  id: string;
  sc: string;
  sn: string;
  am: number;
  bk: string;
  hl: string;
  dp: number;
  cm: number;
  nt: number;
  pd: number;
  os: number;
  st: PaymentStatus;
  to_be_paid?: number;
  agent?: string;
  paid?: number;
}

export type PaymentStatus = "paid" | "partial" | "unpaid";

export interface Receivable {
  id: string;
  inv: string;
  dt: string;
  cn: string;
  cu: string;
  au: number;
  pd: number;
  os: number;
  st: PaymentStatus;
  py: Payment[];
}

export interface Payment {
  d: string;
  m: string;
  a: number;
  r: string;
}

export interface Expense {
  id: string;
  ty: string;
  ds: string;
  am: number;
  cr: string;
  dt: string;
  cu: string;
}

export interface Note {
  id: string | null;
  tx: string;
  co: "red" | "black" | "blue";
  df: boolean;
}

export interface DocHeader {
  exporter: string;
  exporterAddr: string;
  consignee: string;
  consigneeAddr: string;
  iec: string;
  invNo: string;
  date: string;
  bl: string;
  pct: number;
  rate: number;
}

export type ModalKey =
  | "add-customer"
  | "add-product"
  | "create-session"
  | "create-container"
  | "edit-container"
  | "close-session"
  | "gen-doc"
  | "doc-so"
  | "doc-pl"
  | "doc-ci"
  | "record-payment"
  | "add-expense"
  | "edit-header"
  | "edit-notes"
  | "assign-products"
  | "edit-label"
  | "add-shop"
  | "add-user"
  | "record-shop-payment"
  | "file-viewer"
  | null;

export interface Toast {
  m: string;
  y: "success" | "error";
}
