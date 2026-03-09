"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { useApp } from "@/providers/app-provider";
import { CONTAINER_CAPACITIES } from "@/lib/constants/data";

export function ContainerCreateForm() {
  const { closeModal, showToast } = useApp();
  const [ty, setTy] = useState("40ft_hc");
  const [mode, setMode] = useState("fcl");
  const [autoAssign, setAutoAssign] = useState(true);
  const cap = CONTAINER_CAPACITIES[ty] ?? 68;

  const MODES = [
    { v: "fcl",     l: "FCL — Full Container Load" },
    { v: "lcl_sea", l: "LCL Sea — Less than Container (Sea)" },
    { v: "lcl_air", l: "LCL Air — Air Freight" },
  ];

  const TYPES_FCL = [
    { v: "20ft",    l: "20ft (28 CBM)" },
    { v: "40ft",    l: "40ft (58 CBM)" },
    { v: "40ft_hc", l: "40ft HC (68 CBM)" },
  ];

  const TYPES_LCL = [{ v: "lcl", l: "LCL Box" }];
  const TYPES_AIR = [{ v: "air", l: "Air Box" }];

  const typeOptions =
    mode === "fcl"     ? TYPES_FCL :
    mode === "lcl_sea" ? TYPES_LCL :
    TYPES_AIR;

  return (
    <Modal title="Create Container / Box" onClose={closeModal}>
      <Select
        label="Shipment Mode"
        value={mode}
        onChange={(e) => { setMode(e.target.value); setTy(e.target.value === "fcl" ? "40ft_hc" : e.target.value === "lcl_sea" ? "lcl" : "air"); }}
        options={MODES}
      />

      {mode === "fcl" && (
        <Select
          label="Container Type"
          value={ty}
          onChange={(e) => setTy(e.target.value)}
          options={typeOptions}
        />
      )}

      {mode === "fcl" && (
        <>
          <div className="mb-2.5">
            <label className="block text-[10px] font-semibold text-slate-500 mb-0.5">Capacity Preview</label>
            <ProgressBar used={0} capacity={cap} unit="CBM" />
          </div>
          <Input label="Container Number" placeholder="GCXU6014339" />
          <Input label="Label" placeholder="Container 1" />
          <div className="grid grid-cols-2 gap-x-3">
            <Input label="Port of Loading" placeholder="Ningbo" />
            <Input label="Port of Destination" placeholder="Dubai" />
            <Input label="ETD" type="date" />
            <Input label="ETA" type="date" />
          </div>
        </>
      )}

      {mode === "lcl_sea" && (
        <>
          <Input label="Box Label" placeholder="Box 1" />
          <div className="grid grid-cols-2 gap-x-3">
            <Input label="Capacity (CBM)" type="number" placeholder="15.5" />
            <Input label="Port of Loading" placeholder="Ningbo" />
            <Input label="Port of Destination" placeholder="Dubai" />
          </div>
        </>
      )}

      {mode === "lcl_air" && (
        <>
          <Input label="Box Label" placeholder="Air Box 1" />
          <div className="grid grid-cols-2 gap-x-3">
            <Input label="Max Weight (kg)" type="number" placeholder="200" />
            <Input label="Port of Loading" placeholder="Yiwu" />
            <Input label="Port of Destination" placeholder="Dubai" />
          </div>
        </>
      )}

      <div className="flex items-center gap-2 mb-3 mt-1">
        <input
          id="auto-assign"
          type="checkbox"
          checked={autoAssign}
          onChange={(e) => setAutoAssign(e.target.checked)}
          className="cursor-pointer"
        />
        <label htmlFor="auto-assign" className="text-[11px] text-slate-600 cursor-pointer">
          Auto-assign unassigned products
        </label>
      </div>

      <div className="flex justify-end gap-2 mt-1">
        <Button onClick={closeModal}>Cancel</Button>
        <Button
          variant="primary"
          onClick={() => {
            showToast("Container created!");
            closeModal();
          }}
        >
          Create
        </Button>
      </div>
    </Modal>
  );
}
