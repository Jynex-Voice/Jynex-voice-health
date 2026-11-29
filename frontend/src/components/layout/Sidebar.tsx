"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutGrid,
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

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
}

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { name: "AI Voice Consult", href: "/dashboard/voice", icon: Mic },
  { name: "Health Records", href: "/dashboard/records", icon: FileText },
  { name: "Health Insights", href: "/dashboard/insights", icon: Activity },
  { name: "Chat History", href: "/dashboard/history", icon: History },
  { name: "Profile", href: "/dashboard/profile", icon: User },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("jynex_user");
    router.push("/login");
  };

  return (
    <aside
      className={`fixed left-0 top-0 z-30 h-screen ${
        collapsed ? "w-20" : "w-64"
      } border-r border-[#DC143C]/25 bg-[#09070B]/95 backdrop-blur-xl flex flex-col justify-between transition-all duration-300 text-white`}
    >
      {/* Top Brand + Nav Links */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-7 px-1">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF1E4D] to-[#8B001C] text-white shadow-[0_0_20px_rgba(220,20,60,0.45)]">
              <HeartPulse className="h-5 w-5" />
            </div>
            {!collapsed && (
              <div>
                <div className="text-base font-extrabold tracking-tight text-white leading-none">
                  JYNEX
                </div>
                <div className="text-[11px] font-medium text-zinc-400 mt-1">
                  Spatial Clinic
                </div>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[#141016] text-zinc-400 hover:border-[#DC143C]/50 hover:text-white transition cursor-pointer"
          >
            {collapsed ? (
              <ChevronRight className="h-3.5 w-3.5" />
            ) : (
              <ChevronLeft className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#DC143C] to-[#990A26] text-white shadow-[0_6px_20px_rgba(220,20,60,0.4)] border border-[#FF4D6D]/30"
                    : "text-zinc-400 hover:bg-[#161118] hover:text-white"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-white" : "text-zinc-400"
                  }`}
                />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Session Info + Logout */}
      <div className="p-4 border-t border-white/[0.08] space-y-3">
        {!collapsed && (
          <div className="px-2">
            <div className="text-xs font-bold text-white">
              Registered Patient
            </div>
            <div className="text-[11px] text-zinc-400">Active Session</div>
          </div>
        )}

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#120E14] hover:border-[#DC143C]/45 hover:bg-[#1D1117] px-3.5 py-2.5 text-xs font-bold text-[#FF4D6D] transition cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}