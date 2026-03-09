"use client";

import { useState } from "react";
import { Search, AlertCircle } from "lucide-react";
import { useApp } from "@/providers/app-provider";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ProgressBar } from "@/components/ui/progress-bar";
import { DocPreview } from "@/components/documents/doc-preview";
import { GenDocForm } from "@/components/documents/gen-doc-form";
import { ContainerCreateForm } from "@/components/containers/container-create-form";
import { fd } from "@/lib/utils/formatters";

const CONTAINER_CAP = 68;

export function ModalsRoot() {
  const { activeModal, closeModal, showToast, mtRows, setMtRows } = useApp();

  if (!activeModal) return null;

  // Document preview/generation
  if (activeModal === "gen-doc")          return <GenDocForm />;
  if (activeModal === "doc-pl")           return <DocPreview type="pl" />;
  if (activeModal === "doc-ci")           return <DocPreview type="ci" />;
  if (activeModal === "create-container") return <ContainerCreateForm />;
  if (activeModal === "file-viewer")      return <FileViewerModal />;

  // --- Add Customer ---
  if (activeModal === "add-customer") return (
    <Modal title="Add Customer" onClose={closeModal}>
      <Input label="Company Name" placeholder="e.g. EMARES GOODS LLC" />
      <Input label="Prefix Code" placeholder="e.g. MB" />
      <Input label="Contact Person" placeholder="Mohammed" />
      <Input label="Address" placeholder="Dubai, UAE" />
      <Select label="Currency" options={[{ v: "CNY", l: "CNY" }, { v: "AED", l: "AED" }, { v: "USD", l: "USD" }]} />
      <Select label="Status" options={[{ v: "active", l: "Active" }, { v: "inactive", l: "Inactive" }]} />
      <div className="flex justify-end gap-2 mt-3">
        <Button onClick={closeModal}>Cancel</Button>
        <Button variant="primary" onClick={() => { showToast("Customer added!"); closeModal(); }}>Save</Button>
      </div>
    </Modal>
  );

  // --- Create Session ---
  if (activeModal === "create-session") return (
    <Modal title="New Session" onClose={closeModal}>
      <Select label="Customer" options={[{ v: "c1", l: "MB — EMARES GOODS" }, { v: "c2", l: "IB — INTLMART" }, { v: "c3", l: "AL — AL RAYA" }]} />
      <Input label="Session Date" type="date" defaultValue={new Date().toISOString().slice(0,10)} />
      <Select label="Shipment Mode" options={[{ v: "", l: "Not set" }, { v: "fcl", l: "FCL" }, { v: "lcl_sea", l: "LCL Sea" }, { v: "lcl_air", l: "LCL Air" }]} />
      <div className="flex justify-end gap-2 mt-3">
        <Button onClick={closeModal}>Cancel</Button>
        <Button variant="primary" onClick={() => { showToast("Session created!"); closeModal(); }}>Create</Button>
      </div>
    </Modal>
  );

  // --- Add Product ---
  if (activeModal === "add-product") return (
    <Modal title="Add Product" onClose={closeModal}>
      <div className="grid grid-cols-2 gap-x-3">
        <Input label="Item Code" placeholder="MB01-1" />
        <Input label="Shop Code" placeholder="01" />
        <Input label="Shop Name" placeholder="Danny Blankets" />
        <Input label="Description" placeholder="150*200cm 2kg..." />
        <Input label="CTN" type="number" placeholder="3" />
        <Input label="Unit" placeholder="pc" />
        <Input label="Pack/CTN" type="number" placeholder="35" />
        <Input label="Price ¥" type="number" placeholder="31" />
        <Input label="CBM/CTN" type="number" placeholder="0.35" />
        <Input label="G.W/CTN" type="number" placeholder="15" />
        <Input label="USD Price" type="number" placeholder="0.51" />
      </div>
      <div className="flex justify-end gap-2 mt-3">
        <Button onClick={closeModal}>Cancel</Button>
        <Button variant="primary" onClick={() => { showToast("Product added!"); closeModal(); }}>Add</Button>
      </div>
    </Modal>
  );

  // --- Add Shop ---
  if (activeModal === "add-shop") return (
    <Modal title="Add Shop" onClose={closeModal}>
      <Input label="Shop Code" placeholder="01" />
      <Input label="Shop Name" placeholder="Danny Blankets" />
      <Input label="Address" placeholder="义乌国际商贸城1区..." />
      <Input label="Contact Person" placeholder="张三" />
      <Input label="Phone" placeholder="18966038727" />
      <Input label="Bank Account" placeholder="622848****789" />
      <Input label="Account Name" placeholder="张伟" />
      <div className="flex justify-end gap-2 mt-3">
        <Button onClick={closeModal}>Cancel</Button>
        <Button variant="primary" onClick={() => { showToast("Shop added!"); closeModal(); }}>Save</Button>
      </div>
    </Modal>
  );

  // --- Add User ---
  if (activeModal === "add-user") return (
    <Modal title="Add User" onClose={closeModal}>
      <Input label="Full Name" placeholder="John Smith" />
      <Input label="Email" type="email" placeholder="john@skyway.com" />
      <Input label="Password" type="password" placeholder="••••••••" />
      <Select label="Role" options={[{ v: "admin", l: "Admin" }, { v: "operator", l: "Operator" }, { v: "finance", l: "Finance" }, { v: "viewer", l: "Viewer" }]} />
      <div className="flex justify-end gap-2 mt-3">
        <Button onClick={closeModal}>Cancel</Button>
        <Button variant="primary" onClick={() => { showToast("User added!"); closeModal(); }}>Save</Button>
      </div>
    </Modal>
  );

  // --- Close Session ---
  if (activeModal === "close-session") return (
    <Modal title="Close Session" onClose={closeModal}>
      <div className="text-[12px] text-slate-700 mb-4">
        Are you sure you want to close this session? This action cannot be undone and will mark the session as <strong>Closed</strong>.
      </div>
      <div className="flex justify-end gap-2">
        <Button onClick={closeModal}>Cancel</Button>
        <Button variant="danger" onClick={() => { showToast("Session closed", "error"); closeModal(); }}>Close Session</Button>
      </div>
    </Modal>
  );

  // --- Record Payment ---
  if (activeModal === "record-payment") return (
    <Modal title="Record Payment" onClose={closeModal}>
      <Select label="Invoice" options={[{ v: "v1", l: "AMB01120226 — ¥2,835" }, { v: "v3", l: "IB20060226 — ¥5,245" }]} />
      <Input label="Payment Amount" type="number" placeholder="1000" />
      <Input label="Payment Date" type="date" defaultValue={new Date().toISOString().slice(0,10)} />
      <Select label="Method" options={[{ v: "tt", l: "Bank Transfer (TT)" }, { v: "cash", l: "Cash" }, { v: "cheque", l: "Cheque" }]} />
      <Input label="Reference" placeholder="TT-0302" />
      <div className="flex justify-end gap-2 mt-3">
        <Button onClick={closeModal}>Cancel</Button>
        <Button variant="primary" onClick={() => { showToast("Payment recorded!"); closeModal(); }}>Record</Button>
      </div>
    </Modal>
  );

  // --- Add Expense ---
  if (activeModal === "add-expense") return (
    <Modal title="Add Expense" onClose={closeModal}>
      <Select label="Type" options={[{ v: "Freight", l: "Freight" }, { v: "Customs", l: "Customs" }, { v: "Commission", l: "Commission" }, { v: "Insurance", l: "Insurance" }, { v: "Inspection", l: "Inspection" }, { v: "Warehouse", l: "Warehouse" }]} />
      <Input label="Description" placeholder="Sea freight GCXU..." />
      <Input label="Amount" type="number" placeholder="12500" />
      <Select label="Currency" options={[{ v: "CNY", l: "CNY" }, { v: "USD", l: "USD" }, { v: "AED", l: "AED" }]} />
      <Input label="Date" type="date" defaultValue={new Date().toISOString().slice(0,10)} />
      <Select label="Customer" options={[{ v: "MB", l: "MB" }, { v: "IB", l: "IB" }, { v: "AL", l: "AL" }]} />
      <div className="flex justify-end gap-2 mt-3">
        <Button onClick={closeModal}>Cancel</Button>
        <Button variant="primary" onClick={() => { showToast("Expense added!"); closeModal(); }}>Save</Button>
      </div>
    </Modal>
  );

  // --- Edit Container ---
  if (activeModal === "edit-container") return (
    <Modal title="Edit Container" onClose={closeModal}>
      <Input label="Container Number" defaultValue="GCXU6014339" />
      <Select label="Type" options={[{ v: "20ft", l: "20ft" }, { v: "40ft", l: "40ft" }, { v: "40ft_hc", l: "40ft HC" }, { v: "lcl", l: "LCL" }, { v: "air", l: "Air" }]} defaultValue="40ft_hc" />
      <Input label="Port of Loading" defaultValue="Ningbo" />
      <Input label="Port of Destination" defaultValue="Dubai" />
      <Input label="ETD" type="date" defaultValue="2026-02-15" />
      <Input label="ETA" type="date" defaultValue="2026-03-10" />
      <Input label="BL Number" defaultValue="HASLC56260100835" />
      <Select label="Telex" options={[{ v: "pending", l: "Pending" }, { v: "released", l: "Released" }, { v: "not_required", l: "Not Required" }]} defaultValue="released" />
      <div className="flex justify-end gap-2 mt-3">
        <Button onClick={closeModal}>Cancel</Button>
        <Button variant="primary" onClick={() => { showToast("Container updated!"); closeModal(); }}>Save</Button>
      </div>
    </Modal>
  );

  // --- Assign Products (two-column split panel) ---
  if (activeModal === "assign-products") return <AssignProductsModal />;

  return null;
}

function FileViewerModal() {
  const { viewerFile, closeModal, showToast } = useApp();
  const f = viewerFile;

  const ext = f?.name.split(".").pop()?.toLowerCase() ?? "";
  const isImage = ["jpg", "jpeg", "png", "gif", "webp"].includes(ext);
  const isPdf   = ext === "pdf";

  const iconColor = isPdf ? "#ef4444" : isImage ? "#8b5cf6" : "#3b82f6";

  const DocIcon = () => (
    <div style={{
      width: 80, height: 100, background: "white", border: "1px solid #e2e8f0",
      borderRadius: 6, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 6,
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    }}>
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
      <span style={{ fontSize: 10, fontWeight: 700, color: iconColor, textTransform: "uppercase" }}>{ext}</span>
    </div>
  );

  return (
    <Modal title={f?.name ?? "File Viewer"} wide onClose={closeModal}>
      <div style={{ minHeight: 420, display: "flex", flexDirection: "column" }}>

        {/* If a real URL is provided and it's a PDF, embed it */}
        {f?.url && isPdf && (
          <iframe
            src={f.url}
            style={{ flex: 1, minHeight: 400, width: "100%", border: "none", borderRadius: 6 }}
            title={f.name}
          />
        )}

        {/* If a real URL is provided and it's an image, show it */}
        {f?.url && isImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={f.url}
            alt={f.name}
            style={{ maxWidth: "100%", maxHeight: 500, objectFit: "contain", margin: "0 auto", borderRadius: 6 }}
          />
        )}

        {/* Mock / no URL — show a styled document placeholder */}
        {!f?.url && (
          <div style={{
            flex: 1, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: 16,
            background: "#f8fafc", borderRadius: 8, border: "1px solid #e2e8f0",
          }}>
            <DocIcon />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{f?.name}</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>
                {isPdf ? "PDF Document" : isImage ? "Image File" : "Document"}
              </div>
            </div>

            {/* Mock document body */}
            <div style={{
              width: "80%", maxWidth: 480, background: "white",
              border: "1px solid #e2e8f0", borderRadius: 8, padding: "20px 24px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 800, color: "#0f172a" }}>SKYWAY GROUP INTERNATIONAL LIMITED</div>
                  <div style={{ fontSize: 9, color: "#64748b", marginTop: 2 }}>FLAT/RM 511 5/F MING SANG IND. BLDG, KWUN TONG HK</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: iconColor, textTransform: "uppercase" }}>
                    {f?.name.startsWith("BL_") ? "Bill of Lading" :
                     f?.name.startsWith("CO_") ? "Certificate of Origin" :
                     f?.name.startsWith("PLIST_") ? "Packing List" :
                     ext.toUpperCase() + " Document"}
                  </div>
                  <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 2 }}>{f?.name}</div>
                </div>
              </div>
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{
                  height: i === 0 ? 10 : 7,
                  background: i === 0 ? "#e2e8f0" : "#f1f5f9",
                  borderRadius: 3, marginBottom: 7,
                  width: i % 3 === 2 ? "60%" : "100%",
                }} />
              ))}
              <div style={{ marginTop: 16, padding: "8px 10px", background: "#f8fafc", borderRadius: 4, border: "1px solid #e2e8f0" }}>
                {[...Array(4)].map((_, i) => (
                  <div key={i} style={{
                    display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr",
                    gap: 4, marginBottom: 4,
                  }}>
                    {[...Array(4)].map((_, j) => (
                      <div key={j} style={{
                        height: 6, background: i === 0 ? "#cbd5e1" : "#e2e8f0", borderRadius: 2,
                      }} />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ fontSize: 10, color: "#94a3b8", textAlign: "center" }}>
              Connect to backend to display real file content
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-100">
        <Button onClick={closeModal}>Close</Button>
        <Button variant="primary" onClick={() => {
          if (f?.url) {
            const a = document.createElement("a");
            a.href = f.url;
            a.download = f.name;
            a.click();
          } else {
            showToast(`Downloading ${f?.name}...`);
          }
        }}>
          Download
        </Button>
      </div>
    </Modal>
  );
}

function AssignProductsModal() {
  const { mtRows, setMtRows, closeModal, showToast } = useApp();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const CONTAINER_ID = "GCXU6014339";

  const srFilter = (p: { ic: string; ds: string }) =>
    !search ||
    p.ic.toLowerCase().includes(search.toLowerCase()) ||
    p.ds.toLowerCase().includes(search.toLowerCase());

  const unassigned = mtRows.filter((p) => !p.ct && srFilter(p));
  const inContainer = mtRows.filter((p) => p.ct === CONTAINER_ID && srFilter(p));

  const newCbm = mtRows
    .filter((p) => p.ct === CONTAINER_ID)
    .reduce((s, p) => s + p.tcb, 0);
  const over = newCbm > CONTAINER_CAP;

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const handleAssign = () => {
    setMtRows((prev) =>
      prev.map((p) =>
        selected.includes(p.id) && !p.ct ? { ...p, ct: CONTAINER_ID } : p
      )
    );
    setSelected([]);
    showToast("Products assigned!");
  };

  const handleRemove = () => {
    setMtRows((prev) =>
      prev.map((p) =>
        selected.includes(p.id) && p.ct === CONTAINER_ID ? { ...p, ct: null } : p
      )
    );
    setSelected([]);
    showToast("Products removed!");
  };

  const Row = ({ p }: { p: { id: string; ic: string; ds: string; tcb: number } }) => (
    <div
      onClick={() => toggle(p.id)}
      className="flex items-center gap-1.5 px-2 py-1.5 border-b border-slate-50 cursor-pointer"
      style={{ background: selected.includes(p.id) ? "#eff6ff" : "transparent" }}
    >
      <input type="checkbox" checked={selected.includes(p.id)} readOnly className="shrink-0" />
      <span className="font-semibold text-blue-500 text-[10px] shrink-0">{p.ic}</span>
      <span className="flex-1 text-[10px] truncate">{p.ds.slice(0, 22)}</span>
      <span className="text-[9px] text-slate-400 shrink-0">{fd(p.tcb)} CBM</span>
    </div>
  );

  return (
    <Modal title="Assign Products" wide onClose={closeModal}>
      {/* Search */}
      <div className="flex items-center gap-2 px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white mb-3">
        <Search size={12} color="#94a3b8" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by item code or description..."
          className="border-none outline-none text-[10px] w-full bg-transparent"
        />
      </div>

      {/* Over-capacity warning */}
      {over && (
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-red-50 border border-red-200 rounded-md mb-3 text-[10px] text-red-600">
          <AlertCircle size={12} />
          Over capacity! {fd(newCbm, 1)} / {CONTAINER_CAP}.0 CBM
        </div>
      )}

      {/* Two-column split */}
      <div className="grid gap-2.5" style={{ gridTemplateColumns: "1fr auto 1fr" }}>
        {/* Unassigned */}
        <div>
          <div className="text-[11px] font-bold mb-1.5">Unassigned ({unassigned.length})</div>
          <div className="border border-slate-200 rounded-lg overflow-hidden" style={{ maxHeight: 260, overflowY: "auto" }}>
            {unassigned.map((p) => <Row key={p.id} p={p} />)}
            {!unassigned.length && (
              <div className="py-8 text-center text-slate-400 text-[10px]">All assigned</div>
            )}
          </div>
        </div>

        {/* Assign / Remove buttons */}
        <div className="flex flex-col justify-center gap-2 pt-6">
          <Button size="sm" variant="primary" onClick={handleAssign}>Assign →</Button>
          <Button size="sm" onClick={handleRemove}>← Remove</Button>
        </div>

        {/* In container */}
        <div>
          <div className="text-[11px] font-bold mb-1.5">Container ({inContainer.length})</div>
          <div className="border border-slate-200 rounded-lg overflow-hidden" style={{ maxHeight: 260, overflowY: "auto" }}>
            {inContainer.map((p) => <Row key={p.id} p={p} />)}
            {!inContainer.length && (
              <div className="py-8 text-center text-slate-400 text-[10px]">Empty</div>
            )}
          </div>
          <div className="mt-2">
            <ProgressBar used={newCbm} capacity={CONTAINER_CAP} unit="CBM" />
          </div>
        </div>
      </div>
    </Modal>
  );
}
