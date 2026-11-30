"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  History,
  Mic,
  Clock,
  Globe,
  ChevronRight,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

interface ConsultationSession {
  id: string;
  date: string;
  duration: string;
  language: string;
  topic: string;
  patientNote: string;
  aiSummary: string;
}

const pastSessions: ConsultationSession[] = [
  {
    id: "SES-908",
    date: "28 Nov 2026, 04:15 PM",
    duration: "04m 32s",
    language: "English",
    topic: "Evening Fatigue & Hydration Check",
    patientNote:
      "Feeling slightly tired after long screen hours and skipping afternoon water intake.",
    aiSummary:
      "Recommended 20-20-20 eye rest intervals, 500 ml electrolyte hydration, and light dinner before 8:30 PM.",
  },
  {
    id: "SES-904",
    date: "22 Nov 2026, 11:10 AM",
    duration: "06m 18s",
    language: "Hindi",
    topic: "Seasonal Throat Irritation Intake",
    patientNote:
      "Mild scratchy throat in the morning without fever or body ache.",
    aiSummary:
      "Advised warm saline gargles twice daily, steam inhalation, and avoiding chilled beverages for 48 hours.",
  },
  {
    id: "SES-899",
    date: "14 Nov 2026, 07:45 PM",
    duration: "05m 05s",
    language: "Gujarati",
    topic: "Lab Report Explanation (CBC & Vitamin D)",
    patientNote:
      "Uploaded recent blood work PDF to understand borderline Vitamin D3 values.",
    aiSummary:
      "Explained all normal CBC markers and suggested 15–20 minutes of morning sunlight exposure.",
  },
];

export default function ConsultationHistoryPage() {
  const [selectedId, setSelectedId] = useState<string>(pastSessions[0].id);

  const selectedSession =
    pastSessions.find((s) => s.id === selectedId) || pastSessions[0];

  return (
    <div className="mx-auto max-w-6xl space-y-6 py-2 text-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Consultation History
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Revisit past voice symptom transcripts and Dr. Jynex clinical recommendations
          </p>
        </div>

        <Link
          href="/dashboard/voice"
          className="inline-flex items-center gap-2 rounded-xl border border-[#FF4D6D]/40 bg-gradient-to-r from-[#DC143C] to-[#8B001C] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_22px_rgba(220,20,60,0.45)] hover:from-[#FF1E4D] hover:to-[#DC143C] transition"
        >
          <Mic className="h-4 w-4" />
          <span>New Voice Consult</span>
        </Link>
      </div>

      {/* Two-Column Session Archive + Transcript Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Session List */}
        <div className="lg:col-span-5 space-y-3">
          {pastSessions.map((session) => {
            const isSelected = session.id === selectedId;
            return (
              <button
                key={session.id}
                type="button"
                onClick={() => setSelectedId(session.id)}
                className={`w-full text-left rounded-2xl border p-4 transition cursor-pointer ${
                  isSelected
                    ? "border-[#DC143C] bg-gradient-to-r from-[#1A0D13] to-[#0E0B10] shadow-[0_0_25px_rgba(220,20,60,0.25)]"
                    : "border-white/[0.08] bg-[#0D0B0E]/95 hover:border-[#DC143C]/40"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-zinc-400">
                  <span className="font-mono text-[#FF4D6D] font-bold">
                    {session.id}
                  </span>
                  <span>{session.date}</span>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <h2 className="text-sm font-extrabold text-white">
                    {session.topic}
                  </h2>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? "text-[#FF1E4D]" : "text-zinc-500"
                    }`}
                  />
                </div>

                <div className="mt-3 flex items-center gap-3 text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-[#FF4D6D]" />
                    {session.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Globe className="h-3 w-3 text-[#FF4D6D]" />
                    {session.language}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Transcript & Summary Card */}
        <div className="lg:col-span-7 rounded-3xl border border-[#DC143C]/35 bg-[#0D0B0E]/95 p-6 sm:p-7 shadow-[0_14px_40px_rgba(0,0,0,0.85)] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DC143C]/35 bg-[#DC143C]/15 px-3 py-1 text-[11px] font-bold text-[#FF4D6D]">
                <History className="h-3 w-3" />
                Session Archive • {selectedSession.id}
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-white">
                {selectedSession.topic}
              </h3>
            </div>
            <div className="text-xs text-zinc-400">{selectedSession.date}</div>
          </div>

          {/* Patient Transcript Excerpt */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
              <MessageSquareText className="h-4 w-4 text-[#FF4D6D]" />
              <span>Patient Intake Note</span>
            </div>
            <div className="rounded-2xl border border-white/[0.07] bg-[#130F15] p-4 text-sm text-zinc-200 leading-relaxed">
              &ldquo;{selectedSession.patientNote}&rdquo;
            </div>
          </div>

          {/* AI Clinical Recommendation */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF4D6D]">
              <Sparkles className="h-4 w-4" />
              <span>Dr. Jynex Care Recommendation</span>
            </div>
            <div className="rounded-2xl border border-[#DC143C]/30 bg-[#170D12] p-4 text-sm text-zinc-200 leading-relaxed">
              {selectedSession.aiSummary}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}