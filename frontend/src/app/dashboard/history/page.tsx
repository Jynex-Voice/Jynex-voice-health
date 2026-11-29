"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Mic, MessageSquare, Clock, ArrowRight } from "lucide-react";

const demoConsultations = [
  { id: "c1", date: "2026-11-26", time: "06:15 PM", type: "Voice", duration: "4m 12s", summary: "Mild seasonal headache and throat irritation; hydration & physician follow-up suggested." },
  { id: "c2", date: "2026-11-20", time: "11:05 AM", type: "Text", duration: "3m 40s", summary: "General wellness inquiry regarding sleep hygiene and morning fatigue." },
];

export default function ChatHistoryPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const filtered = demoConsultations.filter(
    (c) =>
      (typeFilter === "All" || c.type === typeFilter) &&
      c.summary.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#18213A]">Consultation History</h1>
        <p className="text-xs text-slate-500">Review past voice and text health conversations (Demo Records)</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search consultation summaries..."
            className="w-full rounded-xl border border-indigo-100 bg-white py-2 pl-9 pr-4 text-xs text-[#18213A]"
          />
        </div>
        {["All", "Voice", "Text"].map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`rounded-xl px-4 py-2 text-xs font-bold ${
              typeFilter === t ? "bg-[#6554F0] text-white" : "bg-white text-slate-600 border border-indigo-100"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((item) => (
          <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
            <div className="space-y-1 max-w-2xl">
              <div className="flex items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF1FF] px-2.5 py-0.5 font-bold text-[#6554F0]">
                  {item.type === "Voice" ? <Mic className="h-3 w-3" /> : <MessageSquare className="h-3 w-3" />}
                  {item.type} Consultation
                </span>
                <span className="text-slate-500">{item.date} • {item.time}</span>
                <span className="inline-flex items-center gap-1 text-slate-400"><Clock className="h-3 w-3" /> {item.duration}</span>
              </div>
              <p className="text-sm font-semibold text-[#18213A]">{item.summary}</p>
            </div>
            <Link
              href="/dashboard/summary"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F8F9FF] px-4 py-2 text-xs font-bold text-[#6554F0] hover:bg-[#EAF1FF]"
            >
              View Details <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}