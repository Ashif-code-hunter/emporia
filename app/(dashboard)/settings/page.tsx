"use client";

import { useState } from "react";
import { Plus, Edit3, Trash2, Shield, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useApp } from "@/providers/app-provider";

const USERS = [
  { id: "u1", name: "Danny Admin", email: "danny@skyway.com",  role: "admin",    active: true,  last: "2026-02-28" },
  { id: "u2", name: "Sarah Ops",   email: "sarah@skyway.com",  role: "operator", active: true,  last: "2026-02-27" },
  { id: "u3", name: "Tom Finance", email: "tom@skyway.com",    role: "finance",  active: true,  last: "2026-02-25" },
  { id: "u4", name: "Alice View",  email: "alice@skyway.com",  role: "viewer",   active: false, last: "2026-01-15" },
];

const ROLE_COLORS: Record<string, { c: string; b: string }> = {
  admin:    { c: "#ef4444", b: "#fef2f2" },
  operator: { c: "#3b82f6", b: "#eff6ff" },
  finance:  { c: "#10b981", b: "#ecfdf5" },
  viewer:   { c: "#94a3b8", b: "#f1f5f9" },
};

export default function SettingsPage() {
  const { openModal, showToast } = useApp();

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-[17px] font-bold m-0">Settings</h1>
          <p className="text-[11px] text-slate-400 m-0">Manage users, roles, and system settings</p>
        </div>
      </div>

      {/* Users section */}
      <Card className="p-0 overflow-hidden mb-4">
        <div className="px-3 py-2.5 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <User size={13} color="#64748b" />
            <span className="text-[11px] font-bold">Users & Roles</span>
          </div>
          <Button size="sm" variant="primary" onClick={() => openModal("add-user")}>
            <Plus size={10} /> Add User
          </Button>
        </div>

        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              {["Name", "Email", "Role", "Status", "Last Login", "Actions"].map((h) => (
                <th key={h} className="text-left px-3 py-2 text-[9px] font-semibold text-slate-400 uppercase">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {USERS.map((u) => {
              const rc = ROLE_COLORS[u.role] || ROLE_COLORS.viewer;
              return (
                <tr key={u.id} className="border-b border-slate-50 hover:bg-slate-50">
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-[9px] font-bold shrink-0">
                        {u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="font-semibold">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-slate-500">{u.email}</td>
                  <td className="px-3 py-2.5">
                    <Badge t={u.role} c={rc.c} b={rc.b} />
                  </td>
                  <td className="px-3 py-2.5">
                    <Badge
                      t={u.active ? "Active" : "Inactive"}
                      c={u.active ? "#10b981" : "#94a3b8"}
                      b={u.active ? "#ecfdf5" : "#f1f5f9"}
                    />
                  </td>
                  <td className="px-3 py-2.5 text-slate-400">{u.last}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex gap-1.5">
                      <Button size="sm" onClick={() => showToast("Editing " + u.name)}>
                        <Edit3 size={10} />
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => showToast("User removed", "error")}>
                        <Trash2 size={10} />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {/* System settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card className="p-3">
          <div className="flex items-center gap-1.5 mb-3">
            <Shield size={13} color="#6366f1" />
            <h3 className="text-[12px] font-bold m-0">Role Permissions</h3>
          </div>
          <div className="flex flex-col gap-2 text-[10px]">
            {[
              { r: "Admin",    p: ["All features", "User management", "Delete records"] },
              { r: "Operator", p: ["Sessions", "Products", "Containers", "Documents"] },
              { r: "Finance",  p: ["Accounting", "Payments", "Reports"] },
              { r: "Viewer",   p: ["Read-only access to all pages"] },
            ].map((row, i) => (
              <div key={i} className="py-1.5 border-b border-slate-50">
                <div className="font-bold text-[11px] mb-0.5">{row.r}</div>
                <div className="text-slate-400">{row.p.join(" · ")}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-3">
          <h3 className="text-[12px] font-bold mb-3">General Settings</h3>
          <div className="flex flex-col gap-3">
            {[
              { l: "Company Name",        v: "SKYWAY GROUP INTERNATIONAL LIMITED" },
              { l: "Default Currency",    v: "CNY" },
              { l: "Exchange Rate (¥/USD)", v: "0.137" },
              { l: "Default Commission",  v: "3%" },
            ].map((s, i) => (
              <div key={i}>
                <label className="block text-[9px] font-semibold text-slate-400 uppercase mb-0.5">{s.l}</label>
                <input
                  defaultValue={s.v}
                  className="w-full px-2.5 py-1.5 rounded-md border border-slate-200 text-[11px] outline-none focus:border-blue-400"
                />
              </div>
            ))}
            <Button variant="primary" className="mt-1" onClick={() => showToast("Settings saved!")}>
              Save Settings
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
