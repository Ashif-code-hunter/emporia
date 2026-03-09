"use client";

import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronRight, Menu } from "lucide-react";

interface TopbarProps {
  onMenuToggle: () => void;
}

function getPageLabel(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return "Dashboard";
  const last = segments[segments.length - 1];
  const labels: Record<string, string> = {
    dashboard: "Dashboard",
    customers: "Customers",
    sessions: "Sessions",
    shops: "Shops",
    products: "Products",
    accounting: "Accounting",
    exports: "Exports",
    settings: "Settings",
    containers: "Containers",
    "shop-order": "Shop Order",
  };
  return labels[last] ?? last.charAt(0).toUpperCase() + last.slice(1).replace(/-/g, " ");
}

function getBreadcrumbs(pathname: string): { label: string; path: string }[] {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length <= 1) return [];
  const crumbs: { label: string; path: string }[] = [];
  let acc = "";
  for (let i = 0; i < segments.length - 1; i++) {
    acc += "/" + segments[i];
    crumbs.push({
      label: segments[i].charAt(0).toUpperCase() + segments[i].slice(1).replace(/-/g, " "),
      path: acc,
    });
  }
  return crumbs;
}

export function Topbar({ onMenuToggle }: TopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const crumbs = getBreadcrumbs(pathname);
  const current = getPageLabel(pathname);

  return (
    <header className="h-[42px] bg-white border-b border-slate-200 flex items-center px-4 gap-2 shrink-0">
      <button
        onClick={onMenuToggle}
        className="bg-none border-none cursor-pointer text-slate-500 hover:text-slate-700 flex p-0.5"
      >
        <Menu size={16} />
      </button>

      <div className="flex items-center gap-1 text-[11px] text-slate-400">
        {crumbs.length > 0 && (
          <>
            <span
              className="cursor-pointer text-blue-500 hover:underline"
              onClick={() => router.push("/dashboard")}
            >
              Dashboard
            </span>
            <ChevronRight size={10} />
          </>
        )}
        {crumbs.map((c, i) => (
          <span key={i} className="flex items-center gap-1">
            <span
              className="cursor-pointer text-blue-500 hover:underline"
              onClick={() => router.push(c.path)}
            >
              {c.label}
            </span>
            <ChevronRight size={10} />
          </span>
        ))}
        <span className="text-slate-900 font-semibold">{current}</span>
      </div>

      <div className="flex-1" />

      <div className="relative">
        <Bell size={14} className="text-slate-500" />
        <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-red-500 flex items-center justify-center text-white text-[6px] font-bold">
          3
        </div>
      </div>
    </header>
  );
}
