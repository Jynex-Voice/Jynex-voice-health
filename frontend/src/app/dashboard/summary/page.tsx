"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileText,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Pill,
  Stethoscope,
  ArrowLeft,
  Download,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function ConsultationSummaryPage() {
  const { user } = useApp();
  const [consultDate, setConsultDate] = useState("Recent Consultation");

  useEffect(() => {
    setConsultDate(
      new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    );
  }, []);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard/voice"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6554F0] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Voice Consultation
          </Link>
          <h1 className="mt-1 text-2xl font-extrabold text-[#18213A]">
            Clinical Consultation Summary
          </h1>
          <p className="text-xs text-slate-500">
            Structured AI intake report generated for patient records & physician review
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-[#6554F0] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-indigo-700"
        >
          <Download className="h-4 w-4" /> Print / Save PDF
        </button>
      </div>

      {/* Patient & Session Metadata */}
      <div className="grid grid-cols-1 gap-4 rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm sm:grid-cols-3">
        <div>
          <span className="text-[11px] font-bold uppercase text-slate-400">Patient Name</span>
          <p className="mt-0.5 text-sm font-bold text-[#18213A]">
            {user?.name || "Registered Patient"}
          </p>
        </div>
        <div>
          <span className="text-[11px] font-bold uppercase text-slate-400">Consultation Date</span>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm font-bold text-[#18213A]">
            <Calendar className="h-4 w-4 text-[#6554F0]" /> {consultDate}
          </p>
        </div>
        <div>
          <span className="text-[11px] font-bold uppercase text-slate-400">Triage Status</span>
          <p className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" /> Routine Home Care & Monitoring
          </p>
        </div>
      </div>

      {/* Reported Symptoms & Assessment */}
      <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm space-y-4">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#18213A]">
          <FileText className="h-5 w-5 text-[#6554F0]" /> Reported Symptoms & Chief Complaint
        </h2>
        <div className="rounded-2xl bg-[#F8F9FF] p-4 text-xs leading-relaxed text-slate-700">
          Patient reported mild seasonal throat irritation, fatigue, and intermittent headache over the past 2 days. No high-grade fever or acute respiratory distress reported during voice intake.
        </div>

        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-2">
          <div className="rounded-2xl border border-indigo-100 p-4 space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-bold text-[#18213A]">
              <Pill className="h-4 w-4 text-[#6554F0]" /> General Care & Guidance
            </h3>
            <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600">
              <li>Maintain adequate warm fluid intake and vocal rest.</li>
              <li>Monitor body temperature twice daily.</li>
              <li>Consult a licensed physician before starting any medication.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
              <AlertTriangle className="h-4 w-4 text-amber-600" /> When to Seek Urgent Care
            </h3>
            <ul className="list-disc pl-4 space-y-1 text-xs text-amber-900">
              <li>Persistent fever above 101°F (38.3°C).</li>
              <li>Difficulty breathing, swallowing, or severe chest discomfort.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Next Step CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-indigo-100 bg-[#EAF1FF]/70 p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6554F0] text-white">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#18213A]">Review Your Health Records & Medicine Guide</h3>
            <p className="text-xs text-slate-600">
              Access saved consultation notes, uploaded reports, and visual medicine guides.
            </p>
          </div>
        </div>
        <Link
          href="/dashboard/records"
          className="rounded-xl bg-[#6554F0] px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
        >
          View Health Records →
        </Link>
      </div>
    </div>
  );
}