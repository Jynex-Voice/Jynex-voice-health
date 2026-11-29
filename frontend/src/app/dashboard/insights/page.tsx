"use client";
import React, { useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, CartesianGrid } from "recharts";
import { Activity, Calculator, Heart } from "lucide-react";

const demoActivityData = [
  { day: "Mon", checkIns: 1, symptomScore: 3 },
  { day: "Tue", checkIns: 2, symptomScore: 4 },
  { day: "Wed", checkIns: 1, symptomScore: 2 },
  { day: "Thu", checkIns: 1, symptomScore: 2 },
  { day: "Fri", checkIns: 2, symptomScore: 1 },
  { day: "Sat", checkIns: 1, symptomScore: 1 },
  { day: "Sun", checkIns: 1, symptomScore: 1 },
];

export default function HealthInsightsPage() {
  const [weight, setWeight] = useState("68");
  const [height, setHeight] = useState("172");
  const w = parseFloat(weight);
  const h = parseFloat(height) / 100;
  const bmi = w > 0 && h > 0 ? (w / (h * h)).toFixed(1) : null;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-[#18213A]">Health Insights & Wellness Tools</h1>
          <p className="text-xs text-slate-500">Illustrative self-reported check-in trends (Demo Wellness Visualization)</p>
        </div>
        <span className="rounded-full bg-[#EAF1FF] px-3 py-1 text-xs font-bold text-[#6554F0]">Demo Wellness Visualization</span>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-[#18213A]"><Activity className="h-4 w-4 text-[#6554F0]" /> Self-Reported Symptom Comfort Trend (Demo)</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={demoActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FF" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="symptomScore" stroke="#6554F0" fill="#EAF1FF" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-[#18213A]"><Heart className="h-4 w-4 text-emerald-600" /> Weekly Voice Check-In Frequency (Demo)</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demoActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EEF2FF" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="checkIns" fill="#6554F0" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#18213A]"><Calculator className="h-5 w-5 text-[#6554F0]" /> Quick BMI Calculator</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 items-end">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Weight (kg)</label>
            <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full rounded-xl border border-indigo-100 bg-[#F8F9FF] px-3.5 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Height (cm)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full rounded-xl border border-indigo-100 bg-[#F8F9FF] px-3.5 py-2.5 text-sm" />
          </div>
          <div className="rounded-2xl bg-[#EAF1FF] p-3.5 text-center">
            <span className="text-xs font-semibold text-[#6554F0]">Calculated BMI</span>
            <p className="text-2xl font-extrabold text-[#18213A]">{bmi || "—"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
