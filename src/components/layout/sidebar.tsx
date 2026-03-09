"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Users, FolderOpen, Store, Package,
  BookOpen, FileDown, Settings, Ship, X,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const NAV_ITEMS = [
  { label: "Dashboard",  icon: LayoutDashboard, path: "/dashboard" },
  { label: "Customers",  icon: Users,            path: "/customers" },
  { label: "Sessions",   icon: FolderOpen,       path: "/sessions" },
  { label: "Shops",      icon: Store,            path: "/shops" },
  { label: "Products",   icon: Package,          path: "/products" },
  { divider: true },
  { label: "Accounting", icon: BookOpen,         path: "/accounting" },
  { divider: true },
  { label: "Exports",    icon: FileDown,         path: "/exports" },
  { label: "Settings",   icon: Settings,         path: "/settings" },
] as const;

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 h-full w-[200px] bg-[#0f172a] flex flex-col z-50 transition-transform duration-200",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="px-3.5 py-3 flex items-center gap-2 border-b border-[#1e293b]">
          <div className="w-[26px] h-[26px] rounded-md bg-linear-to-br from-blue-500 to-violet-500 flex items-center justify-center shrink-0">
            <Ship size={12} color="white" />
          </div>
          <div>
            <div className="text-slate-100 text-[11px] font-bold tracking-wide">SKYWAY</div>
            <div className="text-slate-500 text-[8px] font-semibold tracking-[1px]">SOURCING HUB</div>
          </div>
          <button
            onClick={onClose}
            className="ml-auto text-slate-500 hover:text-slate-300 md:hidden"
          >
            <X size={14} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-1 px-1">
          {NAV_ITEMS.map((item, i) => {
            if ("divider" in item && item.divider) {
              return <div key={i} className="h-px bg-[#1e293b] my-1 mx-1.5" />;
            }
            const navItem = item as { label: string; icon: React.ElementType; path: string };
            const active = pathname.startsWith(navItem.path);
            return (
              <button
                key={navItem.path}
                onClick={() => { router.push(navItem.path); onClose(); }}
                className={cn(
                  "w-full flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium cursor-pointer transition-colors text-left",
                  active
                    ? "bg-blue-500/12 text-blue-400 font-semibold"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5",
                )}
              >
                <navItem.icon size={14} />
                {navItem.label}
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className="px-2.5 py-2.5 border-t border-[#1e293b] flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-full bg-linear-to-br from-amber-400 to-red-400 flex items-center justify-center text-white text-[8px] font-bold shrink-0">
            DA
          </div>
          <div>
            <div className="text-slate-200 text-[10px] font-semibold">Danny</div>
            <div className="text-slate-500 text-[9px]">Admin</div>
          </div>
        </div>
      </aside>
    </>
  );
}
