"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#070709] text-white">
      {/* Ambient Crimson Spatial Background Orbs */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-float-slow absolute -left-24 top-16 h-80 w-80 rounded-full bg-[#DC143C]/20 blur-3xl" />
        <div className="animate-float-slow absolute right-10 top-1/3 h-96 w-96 rounded-full bg-[#8B001C]/20 blur-3xl" />
        <div className="animate-float-slow absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-[#FF1E4D]/15 blur-3xl" />
      </div>

      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div
        className={`relative z-10 transition-all duration-300 ${
          collapsed ? "pl-20" : "pl-64"
        }`}
      >
        <div className="p-4 sm:p-6 space-y-6">
          <Topbar />
          <main>{children}</main>
        </div>
      </div>
    </div>
  );
}