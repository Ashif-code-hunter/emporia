"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Product, DocHeader, ModalKey, Toast } from "@/lib/types";
import { PRODUCTS } from "@/lib/constants/data";

interface AppContextValue {
  mtRows: Product[];
  setMtRows: (fn: (prev: Product[]) => Product[]) => void;
  docHdr: DocHeader | null;
  setDocHdr: (h: DocHeader | null) => void;
  genDocTy: "pl" | "ci";
  setGenDocTy: (t: "pl" | "ci") => void;
  er: number | null;
  setER: (r: number | null) => void;
  activeModal: ModalKey;
  openModal: (key: ModalKey) => void;
  closeModal: () => void;
  toast: Toast | null;
  showToast: (m: string, y?: "success" | "error") => void;
  viewerFile: { name: string; url?: string } | null;
  openFileViewer: (name: string, url?: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [mtRows, setMtRowsState] = useState<Product[]>(() =>
    PRODUCTS.map((p) => ({ ...p }))
  );
  const [docHdr, setDocHdr] = useState<DocHeader | null>(null);
  const [genDocTy, setGenDocTy] = useState<"pl" | "ci">("pl");
  const [er, setER] = useState<number | null>(null);
  const [activeModal, setActiveModal] = useState<ModalKey>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [viewerFile, setViewerFile] = useState<{ name: string; url?: string } | null>(null);

  const setMtRows = useCallback((fn: (prev: Product[]) => Product[]) => {
    setMtRowsState(fn);
  }, []);

  const openModal = useCallback((key: ModalKey) => {
    setActiveModal(key);
  }, []);

  const openFileViewer = useCallback((name: string, url?: string) => {
    setViewerFile({ name, url });
    setActiveModal("file-viewer");
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const showToast = useCallback((m: string, y: "success" | "error" = "success") => {
    setToast({ m, y });
    setTimeout(() => setToast(null), 2500);
  }, []);

  return (
    <AppContext.Provider
      value={{
        mtRows,
        setMtRows,
        docHdr,
        setDocHdr,
        genDocTy,
        setGenDocTy,
        er,
        setER,
        activeModal,
        openModal,
        closeModal,
        toast,
        showToast,
        viewerFile,
        openFileViewer,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
