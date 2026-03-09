"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Ship, AlertCircle } from "lucide-react";
import { useApp } from "@/providers/app-provider";

export default function LoginPage() {
  const router = useRouter();
  const { showToast } = useApp();
  const [loginError, setLoginError] = useState(false);

  const handleLogin = () => {
    router.push("/dashboard");
    showToast("Welcome back!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-slate-800">
      <div className="w-[360px] bg-white rounded-2xl p-7 shadow-2xl">
        <div className="text-center mb-6">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-blue-500 to-violet-500 inline-flex items-center justify-center mb-2">
            <Ship size={18} color="white" />
          </div>
          <h1 className="text-lg font-bold text-slate-900 mt-0 mb-1">SKYWAY Sourcing Hub</h1>
          <p className="text-[11px] text-slate-600 m-0">Sign in to your account</p>
        </div>

        {loginError && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-red-50 border border-red-200 rounded-md mb-3 text-[11px] text-red-600">
            <AlertCircle size={13} />
            Invalid email or password.
          </div>
        )}

        <div className="mb-2.5">
          <label className="block text-[10px] font-semibold text-slate-700 mb-0.5">Email</label>
          <input
            type="email"
            placeholder="danny@skyway.com"
            className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 text-[11px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-400"
          />
        </div>
        <div className="mb-4">
          <label className="block text-[10px] font-semibold text-slate-700 mb-0.5">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-2.5 py-1.5 rounded-md border border-slate-300 text-[11px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-400"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full py-2.5 rounded-lg bg-linear-to-br from-blue-500 to-blue-600 text-white border-none text-[12px] font-bold cursor-pointer hover:opacity-90 transition-opacity"
        >
          Sign In
        </button>

        <div className="text-center mt-3">
          <span
            className="text-[11px] text-blue-500 cursor-pointer hover:underline"
            onClick={() => setLoginError(true)}
          >
            Forgot password?
          </span>
        </div>
      </div>
    </div>
  );
}
