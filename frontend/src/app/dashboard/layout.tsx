"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="relative min-h-screen">
      {/* Ambient Spatial Background Orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="animate-float-slow absolute -left-24 top-16 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />
        <div className="animate-float-slow absolute right-10 top-1/3 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl" />
        <div className="animate-float-slow absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-purple-300/20 blur-3xl" />
      </div>

      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className={`transition-all duration-300 ${collapsed ? "pl-24" : "pl-64"}`}>
        <Topbar />
        <main className="p-4">{children}</main>
      </div>
    </div>
  );
}