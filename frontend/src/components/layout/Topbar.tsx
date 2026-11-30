"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Globe, Bell, ChevronDown } from "lucide-react";

export default function Topbar() {
  const [userName, setUserName] = useState("Patient");
  const [lang, setLang] = useState("English");

  useEffect(() => {
    const storedName = localStorage.getItem("jynex_user");
    if (storedName) setUserName(storedName);
  }, []);

  return (
    <header className="w-full rounded-2xl border border-[#DC143C]/30 bg-[#0D0B0E]/95 px-4 sm:px-6 py-3 backdrop-blur-xl shadow-[0_8px_28px_rgba(0,0,0,0.8)] flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DC143C]/40 bg-[#DC143C]/15 px-3 py-1 text-xs font-bold text-[#FF4D6D]">
          <Sparkles className="h-3.5 w-3.5" />
          JYNEX AI Virtual Clinic
        </span>
        <span className="text-xs sm:text-sm text-zinc-400">
          Welcome back, <strong className="text-white">{userName}</strong>
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex items-center">
          <Globe className="h-3.5 w-3.5 text-[#FF4D6D] absolute left-3 pointer-events-none" />
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="appearance-none rounded-xl border border-white/10 bg-[#141016] pl-8 pr-7 py-1.5 text-xs font-semibold text-zinc-200 hover:border-[#DC143C]/45 focus:outline-none cursor-pointer"
          >
            <option value="English" className="bg-[#0D0B0E]">
              English
            </option>
            <option value="Hindi" className="bg-[#0D0B0E]">
              हिन्दी
            </option>
            <option value="Gujarati" className="bg-[#0D0B0E]">
              ગુજરાતી
            </option>
          </select>
          <ChevronDown className="h-3.5 w-3.5 text-zinc-400 absolute right-2.5 pointer-events-none" />
        </div>

        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#141016] text-zinc-300 hover:border-[#DC143C]/45 hover:text-white transition cursor-pointer"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#DC143C] text-[10px] font-bold text-white shadow-[0_0_10px_rgba(220,20,60,0.8)]">
            2
          </span>
        </button>
      </div>
    </header>
  );
}