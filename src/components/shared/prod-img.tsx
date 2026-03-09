"use client";

import { useRef } from "react";
import { Image } from "lucide-react";
import type { Product } from "@/lib/types";

interface ProdImgProps {
  p: Product;
  setMtRows?: (fn: (prev: Product[]) => Product[]) => void;
  size?: number;
  large?: boolean;
}

export function ProdImg({ p, setMtRows, size = 20, large = false }: ProdImgProps) {
  const ref = useRef<HTMLInputElement>(null);
  const isUrl = typeof p.ph === "string" && p.ph.length > 4;
  const w = large ? 64 : size;
  const h = large ? 64 : size;

  const upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (setMtRows && ev.target?.result) {
        setMtRows((prev) =>
          prev.map((r) =>
            r.id === p.id ? { ...r, ph: ev.target!.result as string } : r
          )
        );
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      style={{ width: w, height: h }}
      className="rounded-sm overflow-hidden shrink-0 cursor-pointer relative"
      onClick={() => ref.current?.click()}
      title={isUrl ? "Click to replace image" : "Click to upload image"}
    >
      <input
        ref={ref}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={upload}
      />
      {isUrl ? (
        <img
          src={p.ph as string}
          alt={p.ic}
          className="w-full h-full object-cover block"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center border border-dashed border-slate-300"
          style={{ background: large ? "#f1f5f9" : "#e2e8f0", borderRadius: large ? 6 : 2 }}
        >
          {large ? (
            <div className="text-center">
              <Image size={20} color="#94a3b8" />
              <div className="text-[9px] text-slate-400 mt-1">Upload</div>
            </div>
          ) : (
            <Image size={Math.max(8, size - 8)} color="#94a3b8" />
          )}
        </div>
      )}
    </div>
  );
}
