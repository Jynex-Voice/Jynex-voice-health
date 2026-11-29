"use client";

import React from "react";
import Link from "next/link";
import {
  Mic,
  FileText,
  Activity,
  History,
  User,
  Sparkles,
  HeartPulse,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function DashboardHomePage() {
  const { user } = useApp();

  const modules = [
    {
      title: "AI Voice Consultation",
      desc: "Talk live with Dr. Jynex in English, Hindi, or Gujarati with real-time waveform & photo upload.",
      href: "/dashboard/voice",
      icon: Mic,
      badge: "Live Audio + Vision",
    },
    {
      title: "Health Records & Reports",
      desc: "View saved clinical intake summaries, uploaded lab reports, and medicine guides.",
      href: "/dashboard/records",
      icon: FileText,
      badge: "Synced Vault",
    },
    {
      title: "Health Insights",
      desc: "Track hydration, rest recovery, and wellness trends from your intake history.",
      href: "/dashboard/insights",
      icon: Activity,
      badge: "Wellness Trends",
    },
    {
      title: "Consultation History",
      desc: "Revisit past symptom transcripts and Dr. Jynex care recommendations.",
      href: "/dashboard/history",
      icon: History,
      badge: "Session Archive",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      {/* Liquid Spatial Hero Banner */}
      <div className="spatial-glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-gradient-to-br from-[#6554F0]/25 to-cyan-400/25 blur-2xl" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/80 px-3 py-1 text-[11px] font-extrabold text-[#6554F0]">
              <Sparkles className="h-3.5 w-3.5" /> Spatial Health Workspace
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#18213A] sm:text-3xl">
              Hello, {user?.name || "Patient"} 👋
            </h1>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              Start an instant voice consultation with Dr. Jynex, upload lab reports or symptom photos, and generate structured clinical intake summaries.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard/voice"
                className="liquid-pill inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold text-white"
              >
                <Mic className="h-4 w-4" /> Start Voice Consultation
              </Link>
              <Link
                href="/dashboard/profile"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/90 bg-white/80 px-4 py-3 text-xs font-bold text-[#18213A] hover:bg-white"
              >
                <User className="h-4 w-4 text-[#6554F0]" /> Update Health Profile
              </Link>
            </div>
          </div>

          {/* Floating Patient Status Capsule */}
          <div className="liquid-card w-full rounded-3xl p-5 sm:w-72">
            <div className="flex items-center gap-3">
              <div className="liquid-pill flex h-11 w-11 items-center justify-center rounded-2xl text-white">
                <HeartPulse className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase text-slate-400">Patient Profile</p>
                <p className="text-sm font-extrabold text-[#18213A]">
                  {user?.name || "Registered User"}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-2xl bg-white/75 p-2.5">
                <span className="block text-[10px] text-slate-400">Blood Group</span>
                <span className="font-extrabold text-[#18213A]">
                  {user?.bloodGroup || "Not set"}
                </span>
              </div>
              <div className="rounded-2xl bg-white/75 p-2.5">
                <span className="block text-[10px] text-slate-400">Age</span>
                <span className="font-extrabold text-[#18213A]">
                  {user?.age ? `${user.age} yrs` : "Not set"}
                </span>
              </div>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
              <ShieldCheck className="h-4 w-4 shrink-0" /> Private Local Session Active
            </p>
          </div>
        </div>
      </div>

      {/* Spatial Glass Module Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {modules.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="liquid-card group flex flex-col justify-between rounded-3xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6554F0]/10 text-[#6554F0] transition group-hover:bg-[#6554F0] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/90 bg-white/80 px-3 py-1 text-[10px] font-extrabold text-[#6554F0]">
                    {item.badge}
                  </span>
                </div>

                <h2 className="mt-4 flex items-center gap-1.5 text-base font-extrabold text-[#18213A]">
                  {item.title}
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#6554F0]" />
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}