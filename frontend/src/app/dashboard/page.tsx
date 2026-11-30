"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sparkles,
  Mic,
  User,
  FileText,
  Activity,
  History,
  ArrowUpRight,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

const featureCards = [
  {
    title: "AI Voice Consultation",
    description:
      "Talk live with Dr. Jynex in English, Hindi, or Gujarati with real-time waveform & photo upload.",
    badge: "Live Audio + Vision",
    href: "/dashboard/voice",
    icon: Mic,
  },
  {
    title: "Health Records & Reports",
    description:
      "View saved clinical intake summaries, uploaded lab reports, and medicine guides.",
    badge: "Synced Vault",
    href: "/dashboard/records",
    icon: FileText,
  },
  {
    title: "Health Insights",
    description:
      "Track hydration, rest recovery, and wellness trends from your intake history.",
    badge: "Wellness Trends",
    href: "/dashboard/insights",
    icon: Activity,
  },
  {
    title: "Consultation History",
    description:
      "Revisit past symptom transcripts and Dr. Jynex care recommendations.",
    badge: "Session Archive",
    href: "/dashboard/history",
    icon: History,
  },
];

export default function DashboardHomePage() {
  const [patientName, setPatientName] = useState("Patient");
  const [bloodGroup, setBloodGroup] = useState("Not set");
  const [age, setAge] = useState("Not set");

  useEffect(() => {
    const storedName = localStorage.getItem("jynex_user");
    if (storedName) setPatientName(storedName);

    const profileStr = localStorage.getItem("jynex_health_profile");
    if (profileStr) {
      try {
        const profile = JSON.parse(profileStr);
        if (profile.bloodGroup) setBloodGroup(profile.bloodGroup);
        if (profile.age) setAge(profile.age);
      } catch {
        // Ignore parse error
      }
    }
  }, []);

  return (
    <div className="space-y-6 text-white">
      {/* Main Hero Card */}
      <div className="rounded-3xl border border-[#DC143C]/35 bg-gradient-to-br from-[#130C11] via-[#0D0B0E] to-[#160B10] p-6 sm:p-8 shadow-[0_14px_40px_rgba(0,0,0,0.85)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DC143C]/35 bg-[#DC143C]/15 px-3 py-1 text-xs font-bold text-[#FF4D6D]">
            <Sparkles className="h-3.5 w-3.5" />
            Spatial Health Workspace
          </span>

          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Hello, {patientName}
          </h1>

          <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
            Start an instant voice consultation with Dr. Jynex, upload lab
            reports or symptom photos, and generate structured clinical intake
            summaries.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/dashboard/voice"
              className="inline-flex items-center gap-2 rounded-xl border border-[#FF4D6D]/40 bg-gradient-to-r from-[#DC143C] to-[#8B001C] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(220,20,60,0.45)] hover:from-[#FF1E4D] hover:to-[#DC143C] transition"
            >
              <Mic className="h-4 w-4" />
              <span>Start Voice Consultation</span>
            </Link>

            <Link
              href="/dashboard/profile"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#151117] hover:border-[#DC143C]/45 hover:bg-[#1E141A] px-5 py-3 text-sm font-semibold text-zinc-200 transition"
            >
              <User className="h-4 w-4 text-[#FF4D6D]" />
              <span>Update Health Profile</span>
            </Link>
          </div>
        </div>

        {/* Right Patient Profile Widget */}
        <div className="w-full lg:w-80 rounded-2xl border border-[#DC143C]/30 bg-[#0A080C]/95 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF1E4D] to-[#8B001C] text-white shadow-[0_0_18px_rgba(220,20,60,0.45)]">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#FF4D6D]">
                PATIENT PROFILE
              </div>
              <div className="text-sm font-extrabold text-white">
                Registered User
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.06] bg-[#120E14] p-3">
              <div className="text-[11px] text-zinc-400">Blood Group</div>
              <div className="mt-0.5 text-xs font-bold text-white">
                {bloodGroup}
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-[#120E14] p-3">
              <div className="text-[11px] text-zinc-400">Age</div>
              <div className="mt-0.5 text-xs font-bold text-white">{age}</div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Private Local Session Active</span>
          </div>
        </div>
      </div>

      {/* Bottom 2x2 Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {featureCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="group rounded-3xl border border-white/[0.08] hover:border-[#DC143C]/45 bg-[#0D0B0E]/95 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.8)] transition flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DC143C]/35 bg-[#DC143C]/15 text-[#FF1E4D] group-hover:bg-[#DC143C] group-hover:text-white transition">
                  <Icon className="h-5 w-5" />
                </div>

                <span className="rounded-full border border-[#DC143C]/30 bg-[#180E13] px-3 py-1 text-[11px] font-bold text-[#FF4D6D]">
                  {card.badge}
                </span>
              </div>

              <div className="mt-5">
                <h2 className="inline-flex items-center gap-1.5 text-lg font-extrabold text-white group-hover:text-[#FF4D6D] transition">
                  <span>{card.title}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#FF1E4D]" />
                </h2>
                <p className="mt-1.5 text-sm text-zinc-400 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}