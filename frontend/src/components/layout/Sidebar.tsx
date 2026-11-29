"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Mic,
  FileText,
  Activity,
  History,
  User,
  Settings,
  LogOut,
  HeartPulse,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
}

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "AI Voice Consult", href: "/dashboard/voice", icon: Mic },
  { label: "Health Records", href: "/dashboard/records", icon: FileText },
  { label: "Health Insights", href: "/dashboard/insights", icon: Activity },
  { label: "Chat History", href: "/dashboard/history", icon: History },
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useApp();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside
      className={`spatial-glass fixed left-3 top-3 z-30 flex h-[calc(100vh-1.5rem)] flex-col rounded-3xl transition-all duration-300 ${
        collapsed ? "w-20" : "w-60"
      }`}
    >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-white/60 px-4">
        <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
          <div className="liquid-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white">
            <HeartPulse className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div>
              <span className="block text-base font-extrabold tracking-tight text-[#18213A]">
                JYNEX
              </span>
              <span className="block text-[10px] font-semibold text-[#6554F0]">
                Spatial Clinic
              </span>
            </div>
          )}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-xl bg-white/70 p-1.5 text-slate-500 hover:bg-white hover:text-[#6554F0]"
          aria-label="Toggle Sidebar"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-bold transition-all ${
                isActive
                  ? "liquid-pill text-white"
                  : "text-slate-600 hover:bg-white/75 hover:text-[#6554F0]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Spatial User Card & Logout */}
      <div className="border-t border-white/60 p-3 space-y-2">
        {!collapsed && (
          <div className="rounded-2xl border border-white/80 bg-white/60 px-3 py-2.5 backdrop-blur-md">
            <p className="truncate text-xs font-extrabold text-[#18213A]">
              {user?.name || "Registered Patient"}
            </p>
            <p className="truncate text-[10px] text-slate-500">
              {user?.email || "Active Session"}
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-rose-600 transition hover:bg-rose-500/10"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}