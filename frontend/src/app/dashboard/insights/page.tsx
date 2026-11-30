"use client";

import React from "react";
import {
  Activity,
  Droplets,
  Moon,
  HeartPulse,
  Flame,
  TrendingUp,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const wellnessMetrics = [
  {
    label: "Daily Hydration",
    value: "2.4 L",
    target: "Target: 2.8 L",
    progress: 86,
    icon: Droplets,
  },
  {
    label: "Sleep Recovery",
    value: "7h 40m",
    target: "Consistent 7-day average",
    progress: 92,
    icon: Moon,
  },
  {
    label: "Resting Heart Rate",
    value: "68 bpm",
    target: "Optimal resting zone",
    progress: 88,
    icon: HeartPulse,
  },
  {
    label: "Active Energy",
    value: "480 kcal",
    target: "Daily movement goal",
    progress: 78,
    icon: Flame,
  },
];

const weeklyScores = [
  { day: "Mon", score: 74 },
  { day: "Tue", score: 80 },
  { day: "Wed", score: 78 },
  { day: "Thu", score: 85 },
  { day: "Fri", score: 89 },
  { day: "Sat", score: 91 },
  { day: "Sun", score: 88 },
];

export default function HealthInsightsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 py-2 text-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Health Insights & Wellness Trends
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Personalized recovery, hydration, and symptom stability metrics from your intake sessions
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DC143C]/40 bg-[#DC143C]/15 px-3.5 py-1.5 text-xs font-bold text-[#FF4D6D]">
          <Sparkles className="h-3.5 w-3.5" />
          Wellness Index: 88 / 100
        </span>
      </div>

      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {wellnessMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="rounded-3xl border border-[#DC143C]/30 bg-[#0D0B0E]/95 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.8)] space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-400">
                  {metric.label}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DC143C]/35 bg-[#DC143C]/15 text-[#FF1E4D]">
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              <div>
                <div className="text-2xl font-extrabold text-white">
                  {metric.value}
                </div>
                <div className="text-[11px] text-zinc-400 mt-0.5">
                  {metric.target}
                </div>
              </div>

              <div className="w-full h-2 rounded-full bg-[#19131B] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#DC143C] to-[#FF1E4D] shadow-[0_0_12px_rgba(220,20,60,0.6)]"
                  style={{ width: `${metric.progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly Readiness Chart + AI Care Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 7-Day Recovery Bar Chart */}
        <div className="lg:col-span-2 rounded-3xl border border-[#DC143C]/35 bg-[#0D0B0E]/95 p-6 sm:p-7 shadow-[0_14px_40px_rgba(0,0,0,0.85)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Activity className="h-5 w-5 text-[#FF1E4D]" />
                7-Day Wellness Stability Score
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Calculated from symptom check-ins, sleep duration, and hydration logs
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
              <TrendingUp className="h-4 w-4" /> +14% this week
            </span>
          </div>

          <div className="grid grid-cols-7 gap-3 items-end h-48 pt-4 px-2">
            {weeklyScores.map((item) => (
              <div
                key={item.day}
                className="flex flex-col items-center gap-2 h-full justify-end"
              >
                <span className="text-[11px] font-bold text-zinc-300">
                  {item.score}
                </span>
                <div className="w-full max-w-[38px] h-36 rounded-xl bg-[#161118] border border-white/[0.06] flex items-end overflow-hidden">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#8B001C] via-[#DC143C] to-[#FF4D6D] shadow-[0_0_18px_rgba(220,20,60,0.45)] transition-all duration-500"
                    style={{ height: `${item.score}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-zinc-400">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Dr. Jynex Actionable Insights */}
        <div className="rounded-3xl border border-[#DC143C]/35 bg-gradient-to-b from-[#130B10] to-[#0D0B0E] p-6 shadow-[0_14px_40px_rgba(0,0,0,0.85)] space-y-4">
          <h2 className="text-lg font-extrabold text-white">
            Dr. Jynex Care Takeaways
          </h2>
          <p className="text-xs text-zinc-400">
            Automated preventive guidance based on your recent voice sessions:
          </p>

          <div className="space-y-3 pt-1">
            <div className="rounded-2xl border border-white/[0.07] bg-[#140F15] p-3.5 flex items-start gap-3">
              <CheckCircle2 className="h-4 w-4 text-[#FF1E4D] shrink-0 mt-0.5" />
              <div className="text-xs text-zinc-300 leading-relaxed">
                <strong className="text-white block mb-0.5">
                  Morning Electrolyte Routine
                </strong>
                Add 400 ml water within 30 minutes of waking to close your 0.4 L hydration gap.
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-[#140F15] p-3.5 flex items-start gap-3">
              <CheckCircle2 className="h-4 w-4 text-[#FF1E4D] shrink-0 mt-0.5" />
              <div className="text-xs text-zinc-300 leading-relaxed">
                <strong className="text-white block mb-0.5">
                  Consistent Sleep Window
                </strong>
                Maintaining a 11:00 PM bedtime improved your recovery score to 92%.
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.07] bg-[#140F15] p-3.5 flex items-start gap-3">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-xs text-zinc-300 leading-relaxed">
                <strong className="text-white block mb-0.5">
                  Zero Acute Symptom Flags
                </strong>
                No recurring respiratory or fever indicators logged over the past 14 days.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}