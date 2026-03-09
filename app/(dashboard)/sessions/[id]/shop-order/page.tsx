"use client";

import { use, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Download, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProdImg } from "@/components/shared/prod-img";
import { useApp } from "@/providers/app-provider";
import { DEFAULT_NOTES, SESSIONS } from "@/lib/constants/data";
import { NOTE_COLORS } from "@/lib/constants/status";
import { fc, fd } from "@/lib/utils/formatters";
import type { Note, Product } from "@/lib/types";

const SHOPS = ["01 Danny Blankets", "02 Yiwu Textiles", "03 Golden Thread", "04 Silk Road Home"];

const HDR_FIELDS = ["co", "addr", "contact", "delTime", "delAddr", "pay"] as const;
type HdrField = (typeof HDR_FIELDS)[number];
const ROW_FIELDS = ["ds", "c", "u", "pk", "tq", "p"] as const;
type RowField = (typeof ROW_FIELDS)[number];

interface Hdr {
  co: string;
  addr: string;
  contact: string;
  delTime: string;
  delAddr: string;
  pay: string;
}

interface ActiveCell {
  ri: number | "hdr" | "note" | "label";
  field?: RowField | HdrField;
  fld?: HdrField;
  ni?: number;
}

export default function ShopOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const initShop = parseInt(searchParams.get("shop") || "0");
  const router = useRouter();
  const { mtRows, setMtRows, showToast } = useApp();

  const session = SESSIONS.find((s) => s.id === id) || SESSIONS[0];
  const cx = session?.cust?.px || "AMB";

  const [si, setSI] = useState(initShop);
  const [lastSi, setLastSi] = useState(si);
  const [active, setActive] = useState<ActiveCell | null>(null);
  const [hdr, setHdr] = useState<Hdr>({
    co: "义乌波润贸易有限公司",
    addr: "义乌财富大厦A座402室",
    contact: "联系人：Danny 联系电话：18966038727",
    delTime: "2026.1.31号收货 收货时间：11:00-16:00",
    delAddr: "浙江义乌阳光大道义乌深国际一楼A6-1-4",
    pay: "7-10天付款",
  });
  const [notes, setNotes] = useState<Note[]>(() =>
    DEFAULT_NOTES.map((n) => ({ ...n }))
  );
  const [label, setLabel] = useState("璜头一正一侧");

  const shopCode = String(si + 1).padStart(2, "0");
  const getRows = useCallback(() => {
    const sp = mtRows.filter((p) => p.sc === shopCode);
    return sp.length ? sp.map((p) => ({ ...p })) : mtRows.filter((p) => p.sc === "01").map((p) => ({ ...p }));
  }, [mtRows, shopCode]);

  const [rows, setRows] = useState<Product[]>(getRows);

  if (lastSi !== si) {
    setRows(getRows());
    setActive(null);
    setLastSi(si);
  }

  const commitCell = useCallback(
    (ri: number, field: string, val: string) => {
      setRows((prev) =>
        prev.map((row, i) => {
          if (i !== ri) return row;
          const v = ["ds", "u"].includes(field)
            ? val
            : isNaN(Number(val)) || val === ""
              ? val
              : Number(val);
          const up = { ...row, [field]: v } as Product;
          if (["c", "pk"].includes(field)) up.tq = up.c * up.pk;
          if (["c", "pk", "p"].includes(field)) up.tc = up.c * up.pk * up.p;
          return up;
        })
      );
    },
    []
  );

  const navigateCell = useCallback(
    (ri: number, field: string, shift: boolean, save?: boolean, val?: string) => {
      if (save && val !== undefined) commitCell(ri, field, val);
      const fi = ROW_FIELDS.indexOf(field as RowField);
      let nfi = fi + (shift ? -1 : 1);
      let nri = ri;
      if (nfi >= ROW_FIELDS.length) {
        nfi = 0;
        nri = ri + 1;
      } else if (nfi < 0) {
        nfi = ROW_FIELDS.length - 1;
        nri = ri - 1;
      }
      if (nri >= 0 && nri < rows.length) {
        setActive({ ri: nri, field: ROW_FIELDS[nfi] });
      } else {
        setActive(null);
      }
    },
    [commitCell, rows.length]
  );

  const tCTN = rows.reduce((s, r) => s + r.c, 0);
  const tAmt = rows.reduce((s, r) => s + r.tc, 0);
  const tCBM = rows.reduce((s, r) => s + r.tcb, 0);
  const tGW = rows.reduce((s, r) => s + r.tgw, 0);

  const th: React.CSSProperties = {
    border: "1px solid #ccc",
    padding: "3px 4px",
    fontSize: 8,
    fontWeight: 700,
    textAlign: "center",
    background: "#FFFF00",
  };
  const td0: React.CSSProperties = {
    border: "1px solid #ccc",
    padding: "2px 3px",
    fontSize: 9,
    verticalAlign: "middle",
  };

  /* Editable header field */
  const EH = ({
    fld,
    style,
    inputStyle,
  }: {
    fld: HdrField;
    style?: React.CSSProperties;
    inputStyle?: React.CSSProperties;
  }) => {
    const isAct = active?.ri === "hdr" && active?.fld === fld;
    const commit = (v: string) => {
      setHdr((h) => ({ ...h, [fld]: v }));
      setActive(null);
    };
    const baseStyle: React.CSSProperties = {
      cursor: "pointer",
      outline: isAct ? "2px solid #f59e0b" : "none",
      background: isAct ? "#fffbeb" : "transparent",
      borderRadius: 2,
      ...style,
    };
    if (isAct)
      return (
        <input
          autoFocus
          defaultValue={hdr[fld]}
          style={{
            ...baseStyle,
            border: "none",
            fontSize: "inherit",
            fontWeight: "inherit",
            width: "100%",
            padding: "1px 3px",
            boxSizing: "border-box",
            ...inputStyle,
          }}
          onBlur={(e) => commit(e.target.value)}
          onKeyDown={(e) => {
            const v = (e.target as HTMLInputElement).value;
            if (e.key === "Enter") commit(v);
            if (e.key === "Escape") setActive(null);
            if (e.key === "Tab") {
              e.preventDefault();
              commit(v);
              const ci = HDR_FIELDS.indexOf(fld);
              const ni = ci + (e.shiftKey ? -1 : 1);
              if (ni >= 0 && ni < HDR_FIELDS.length)
                setActive({ ri: "hdr", fld: HDR_FIELDS[ni] });
              else setActive(null);
            }
          }}
        />
      );
    return (
      <span
        style={baseStyle}
        onClick={() => setActive({ ri: "hdr", fld })}
        title="Click to edit"
      >
        {hdr[fld]}
      </span>
    );
  };

  /* Editable table cell */
  const EC = ({
    ri,
    field,
    val,
    numeric,
    wide,
    center,
  }: {
    ri: number;
    field: RowField;
    val: string | number;
    numeric?: boolean;
    wide?: boolean;
    center?: boolean;
  }) => {
    const isAct =
      typeof active?.ri === "number" &&
      active.ri === ri &&
      active.field === field;
    const tdStyle: React.CSSProperties = {
      border: "1px solid #ccc",
      padding: 0,
      textAlign: center ? "center" : "left",
      cursor: "pointer",
      background: isAct ? "#fffbeb" : "transparent",
      minWidth: wide ? 160 : 38,
    };
    if (isAct)
      return (
        <td style={tdStyle}>
          <input
            autoFocus
            type={numeric ? "number" : "text"}
            defaultValue={String(val)}
            style={{
              width: "100%",
              border: "none",
              outline: "2px solid #f59e0b",
              fontSize: 9,
              padding: "2px 4px",
              background: "#fffbeb",
              boxSizing: "border-box",
              textAlign: center ? "center" : "left",
            }}
            onBlur={(e) => {
              commitCell(ri, field, e.target.value);
              setActive(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter")
                navigateCell(
                  ri,
                  field,
                  false,
                  true,
                  (e.target as HTMLInputElement).value
                );
              if (e.key === "Tab") {
                e.preventDefault();
                navigateCell(
                  ri,
                  field,
                  e.shiftKey,
                  true,
                  (e.target as HTMLInputElement).value
                );
              }
              if (e.key === "Escape") setActive(null);
            }}
          />
        </td>
      );
    return (
      <td
        style={tdStyle}
        onClick={() => setActive({ ri, field })}
        title="Click to edit"
      >
        <span
          style={{
            padding: "2px 4px",
            fontSize: 9,
            display: "block",
            minHeight: 18,
          }}
        >
          {val}
        </span>
      </td>
    );
  };

  /* Editable note */
  const EN = ({ ni }: { ni: number }) => {
    const isAct = active?.ri === "note" && active?.ni === ni;
    const commit = (v: string) => {
      setNotes((ns) => ns.map((n, i) => (i === ni ? { ...n, tx: v } : n)));
      setActive(null);
    };
    if (isAct)
      return (
        <input
          autoFocus
          defaultValue={notes[ni].tx}
          style={{
            border: "none",
            outline: "2px solid #f59e0b",
            background: "#fffbeb",
            fontSize: 10,
            width: "100%",
            padding: "1px 3px",
            boxSizing: "border-box",
            color: NOTE_COLORS[notes[ni].co] || "#0f172a",
            fontWeight: notes[ni].df ? 700 : 500,
          }}
          onBlur={(e) => commit(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") commit((e.target as HTMLInputElement).value);
            if (e.key === "Escape") setActive(null);
            if (e.key === "Tab") {
              e.preventDefault();
              commit((e.target as HTMLInputElement).value);
              const nn = ni + (e.shiftKey ? -1 : 1);
              if (nn >= 0 && nn < notes.length)
                setActive({ ri: "note", ni: nn });
              else setActive(null);
            }
          }}
        />
      );
    return (
      <div
        style={{
          padding: "2px 0",
          color: NOTE_COLORS[notes[ni].co] || "#0f172a",
          fontWeight: notes[ni].df ? 700 : 500,
          fontSize: 10,
          cursor: "pointer",
          borderRadius: 2,
        }}
        onClick={() => setActive({ ri: "note", ni })}
        title="Click to edit"
      >
        {notes[ni].tx}
      </div>
    );
  };

  /* Editable label */
  const EL = () => {
    const isAct = active?.ri === "label";
    const commit = (v: string) => {
      setLabel(v);
      setActive(null);
    };
    if (isAct)
      return (
        <input
          autoFocus
          defaultValue={label}
          style={{
            border: "none",
            outline: "2px solid #f59e0b",
            background: "#fffbeb",
            fontSize: 11,
            fontWeight: 600,
            width: "100%",
            padding: "1px 3px",
            boxSizing: "border-box",
          }}
          onBlur={(e) => commit(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === "Escape")
              commit((e.target as HTMLInputElement).value);
          }}
        />
      );
    return (
      <div
        style={{ fontSize: 11, fontWeight: 600, cursor: "pointer", borderRadius: 2 }}
        onClick={() => setActive({ ri: "label" })}
        title="Click to edit"
      >
        {label}
      </div>
    );
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 mb-3 text-[11px] text-slate-400">
        <span
          className="cursor-pointer text-blue-500 hover:underline"
          onClick={() => router.push(`/sessions/${id}`)}
        >
          Session
        </span>
        <ChevronRight size={10} />
        <span className="font-semibold text-slate-900">Shop Order</span>
      </div>

      {/* Shop nav */}
      <div className="flex items-center justify-center gap-2 mb-2">
        <Button size="sm" disabled={si === 0} onClick={() => setSI(si - 1)}>
          <ArrowLeft size={10} />
          Prev
        </Button>
        <span className="text-[12px] font-bold">Shop {SHOPS[si]}</span>
        <Button
          size="sm"
          disabled={si >= SHOPS.length - 1}
          onClick={() => setSI(si + 1)}
        >
          Next
          <ArrowRight size={10} />
        </Button>
      </div>

      <div className="flex justify-center gap-1.5 mb-3 flex-wrap">
        {SHOPS.map((_, i) => (
          <button
            key={i}
            onClick={() => setSI(i)}
            className="w-6 h-6 rounded text-[10px] font-bold cursor-pointer transition-colors"
            style={{
              border: i === si ? "2px solid #3b82f6" : "1px solid #e2e8f0",
              background: i === si ? "#eff6ff" : "white",
              color: i === si ? "#3b82f6" : "#64748b",
            }}
          >
            {String(i + 1).padStart(2, "0")}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-3 flex-wrap items-center">
        <Button
          size="sm"
          onClick={() => {
            showToast("Generating PDF...");
          }}
        >
          <Download size={10} />
          PDF
        </Button>
        <Button
          size="sm"
          variant="primary"
          onClick={() => showToast("Exporting all shop orders as ZIP...")}
        >
          <Download size={10} />
          Export All
        </Button>
        <span className="text-[9px] text-slate-400 ml-1">
          💡 Click any field to edit · Tab to advance
        </span>
      </div>

      <Card
        className="p-0 overflow-x-auto"
        style={{
          fontFamily: "Arial,sans-serif",
          fontSize: 10,
          border: "1px solid #999",
        }}
      >
        <div style={{ minWidth: 860 }}>
          {/* Row 1: Company name + address */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 14px",
              borderBottom: "1px solid #ccc",
            }}
          >
            <EH
              fld="co"
              style={{ fontSize: 16, fontWeight: 800 }}
              inputStyle={{ fontSize: 16, fontWeight: 800 }}
            />
            <EH
              fld="addr"
              style={{ fontSize: 12, fontWeight: 700 }}
              inputStyle={{
                fontSize: 12,
                fontWeight: 700,
                textAlign: "right",
                width: 200,
              }}
            />
          </div>

          {/* Row 2: Contact centered bold */}
          <div
            style={{
              textAlign: "center",
              padding: "6px 14px",
              borderBottom: "1px solid #ccc",
            }}
          >
            <EH
              fld="contact"
              style={{ fontSize: 13, fontWeight: 800 }}
              inputStyle={{
                fontSize: 13,
                fontWeight: 800,
                textAlign: "center",
                width: "80%",
              }}
            />
          </div>

          {/* Row 3: empty spacer */}
          <div style={{ borderBottom: "1px solid #ccc", height: 6 }} />

          {/* Row 4: Delivery info left | Payment terms right */}
          <div
            style={{
              display: "flex",
              padding: "6px 14px",
              borderBottom: "2px solid #999",
              gap: 24,
            }}
          >
            <div style={{ flex: 1, fontSize: 9, lineHeight: 1.8 }}>
              <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
                <span style={{ fontWeight: 700, flexShrink: 0 }}>
                  送货时间地址：
                </span>
                <EH fld="delTime" style={{ flex: 1 }} inputStyle={{ width: "100%" }} />
              </div>
              <div style={{ display: "flex", gap: 3 }}>
                <EH fld="delAddr" style={{ flex: 1 }} inputStyle={{ width: "100%" }} />
              </div>
            </div>
            <div
              style={{
                fontSize: 9,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span style={{ fontWeight: 700 }}>付款方式：</span>
              <EH fld="pay" inputStyle={{ width: 100 }} />
            </div>
          </div>

          {/* Table */}
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, width: 52 }}>
                  Shop
                  <br />
                  Address
                </th>
                <th style={{ ...th, width: 58 }}>ITEM NO.</th>
                <th style={{ ...th, width: 70 }}>Picture</th>
                <th style={{ ...th, minWidth: 110 }}>Product Description</th>
                <th style={{ ...th, width: 36 }}>CTN</th>
                <th style={{ ...th, width: 32 }}>unit</th>
                <th style={{ ...th, width: 38 }}>PACK</th>
                <th style={{ ...th, width: 42 }}>T. Qty*</th>
                <th style={{ ...th, width: 52 }}>Price</th>
                <th style={{ ...th, width: 56 }}>
                  Total
                  <br />
                  /Amount
                </th>
                <th style={{ ...th, width: 44 }}>CTN/Size</th>
                <th style={{ ...th, width: 52 }}>Total/CBM</th>
                <th style={{ ...th, width: 38 }}>G.W</th>
                <th style={{ ...th, width: 52 }}>
                  TOTAL
                  <br />
                  G.W
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p, i) => (
                <tr
                  key={p.id}
                  style={{
                    background:
                      typeof active?.ri === "number" && active.ri === i
                        ? "#fefce8"
                        : "transparent",
                  }}
                >
                  <td
                    style={{
                      ...td0,
                      fontSize: 8,
                      color: "#555",
                      textAlign: "center",
                    }}
                  >
                    {i === 0 ? "义乌国际商贸城" : ""}
                  </td>
                  <td style={{ ...td0, fontWeight: 700 }}>{p.ic}</td>
                  <td style={{ ...td0, textAlign: "center", height: 48 }}>
                    <div style={{ margin: "0 auto", width: 62 }}>
                      <ProdImg p={p} setMtRows={setMtRows} size={62} large />
                    </div>
                  </td>
                  <EC ri={i} field="ds" val={p.ds} wide />
                  <EC ri={i} field="c" val={p.c} numeric center />
                  <EC ri={i} field="u" val={p.u} center />
                  <EC ri={i} field="pk" val={p.pk} numeric center />
                  <EC ri={i} field="tq" val={p.tq} numeric center />
                  <EC ri={i} field="p" val={`¥ ${p.p}`} center />
                  <td style={{ ...td0, textAlign: "center" }}>
                    {p.tc || p.c * p.pk * p.p}
                  </td>
                  <td style={{ ...td0, textAlign: "center" }}>{p.cb}</td>
                  <td style={{ ...td0, textAlign: "center" }}>{fd(p.tcb)}</td>
                  <td style={{ ...td0, textAlign: "center" }}>{p.gw}</td>
                  <td style={{ ...td0, textAlign: "center" }}>{p.tgw}</td>
                </tr>
              ))}
              {/* Totals row */}
              <tr style={{ background: "#f8fafc", fontWeight: 700 }}>
                <td style={td0} colSpan={4} />
                <td style={{ ...td0, textAlign: "center", fontWeight: 700 }}>
                  {tCTN}
                </td>
                <td style={td0} colSpan={3} />
                <td style={td0} />
                <td style={{ ...td0, textAlign: "center", fontWeight: 700 }}>
                  {tAmt}
                </td>
                <td style={td0} />
                <td style={{ ...td0, textAlign: "center", fontWeight: 700 }}>
                  {tCBM.toFixed(2)}
                </td>
                <td style={td0} />
                <td style={{ ...td0, textAlign: "center", fontWeight: 700 }}>
                  {tGW}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Notes — click to edit */}
          <div style={{ padding: "5px 10px", borderTop: "1px solid #ccc" }}>
            {notes.map((_, ni) => (
              <EN key={ni} ni={ni} />
            ))}
          </div>

          {/* Footer: label | triangle + legend */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "220px 1fr",
              borderTop: "2px solid #999",
            }}
          >
            <div
              style={{
                padding: "8px 12px",
                borderRight: "1px solid #ccc",
              }}
            >
              <EL />
            </div>
            <div
              style={{
                padding: "8px 12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <svg width="80" height="62" viewBox="0 0 160 120">
                <polygon
                  points="80,6 154,114 6,114"
                  fill="none"
                  stroke="#000"
                  strokeWidth="2.5"
                />
                <text
                  x="80"
                  y="82"
                  textAnchor="middle"
                  fontSize="28"
                  fontWeight="bold"
                  fontFamily="Arial"
                >
                  {cx}
                </text>
              </svg>
              <div style={{ fontSize: 9, lineHeight: 1.9, textAlign: "left" }}>
                <div>
                  <b>ITEM NO.:</b>{" "}
                  <span style={{ color: "#ef4444" }}>货号</span>
                </div>
                <div>
                  <b>QTY:</b>{" "}
                  <span style={{ color: "#ef4444" }}>装箱数</span>
                </div>
                <div>
                  <b>CTN:</b>{" "}
                  <span style={{ color: "#ef4444" }}>单款件数</span>
                </div>
                <div>
                  <b>MADE IN CHINA</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
