"use client";

import React, { useState } from "react";
import { Bell, Globe, Sparkles } from "lucide-react";
import { useApp, LanguageCode } from "@/context/AppContext";

export default function Topbar() {
  const { user, language, setLanguage, notifications, markAllRead } = useApp();
  const [showNotif, setShowNotif] = useState(false);

  const unreadCount = (notifications || []).filter((n) => !n.read).length;

  return (
    <header className="spatial-glass sticky top-3 z-20 mx-4 mt-3 flex h-14 items-center justify-between rounded-2xl px-5">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold text-[#6554F0] shadow-sm">
          <Sparkles className="h-3.5 w-3.5" /> JYNEX AI Virtual Clinic
        </span>
        <span className="hidden text-xs font-medium text-slate-500 md:inline">
          Welcome back, <strong className="text-[#18213A]">{user?.name || "Patient"}</strong>
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Language Pill */}
        <div className="flex items-center gap-1.5 rounded-xl border border-white/80 bg-white/70 px-3 py-1.5 text-xs font-bold text-[#18213A]">
          <Globe className="h-3.5 w-3.5 text-[#6554F0]" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode)}
            className="bg-transparent focus:outline-none"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="gu">ગુજરાતી</option>
          </select>
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/80 bg-white/75 text-[#18213A] hover:bg-white"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4 text-[#6554F0]" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotif && (
            <div className="spatial-glass absolute right-0 mt-2 w-72 rounded-2xl p-3.5 text-xs">
              <div className="mb-2 flex items-center justify-between border-b border-white/60 pb-2">
                <span className="font-extrabold text-[#18213A]">Clinic Updates</span>
                <button
                  onClick={markAllRead}
                  className="text-[11px] font-bold text-[#6554F0] hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="space-y-2">
                {(notifications || []).map((n) => (
                  <div key={n.id} className="rounded-xl bg-white/75 p-2.5">
                    <p className="font-semibold text-[#18213A]">{n.title}</p>
                    <p className="mt-0.5 text-[10px] text-slate-400">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}