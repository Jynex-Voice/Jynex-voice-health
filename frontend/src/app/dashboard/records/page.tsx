"use client";

import React, { useState } from "react";
import {
  FileText,
  Upload,
  Search,
  Download,
  Eye,
  Trash2,
  ShieldCheck,
  Calendar,
  Tag,
  Plus,
} from "lucide-react";

interface HealthRecord {
  id: string;
  title: string;
  category: "Lab Report" | "Clinical Intake" | "Prescription" | "Scan";
  date: string;
  summary: string;
  fileSize: string;
}

const initialRecords: HealthRecord[] = [
  {
    id: "REC-104",
    title: "AI Clinical Intake Summary — General Wellness",
    category: "Clinical Intake",
    date: "28 Nov 2026",
    summary:
      "Mild seasonal fatigue reported; hydration and sleep schedule optimization recommended.",
    fileSize: "142 KB",
  },
  {
    id: "REC-103",
    title: "Complete Blood Count (CBC) Panel",
    category: "Lab Report",
    date: "19 Nov 2026",
    summary:
      "Hemoglobin, WBC, and platelet counts within normal reference range.",
    fileSize: "1.2 MB",
  },
  {
    id: "REC-102",
    title: "Vitamin D3 & B12 Profile",
    category: "Lab Report",
    date: "04 Nov 2026",
    summary:
      "Borderline Vitamin D3 levels; daily morning sunlight and dietary supplementation noted.",
    fileSize: "890 KB",
  },
];

export default function HealthRecordsPage() {
  const [records, setRecords] = useState<HealthRecord[]>(initialRecords);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeRecord, setActiveRecord] = useState<HealthRecord | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newRec: HealthRecord = {
      id: `REC-${Math.floor(105 + Math.random() * 890)}`,
      title: file.name.replace(/\.[^/.]+$/, ""),
      category: "Lab Report",
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      summary:
        "Uploaded document ready for Dr. Jynex contextual symptom analysis.",
      fileSize: `${Math.max(1, Math.round(file.size / 1024))} KB`,
    };

    setRecords((prev) => [newRec, ...prev]);
    e.target.value = "";
  };

  const handleDelete = (id: string) => {
    setRecords((prev) => prev.filter((item) => item.id !== id));
    if (activeRecord?.id === id) setActiveRecord(null);
  };

  const filteredRecords = records.filter((rec) => {
    const matchesSearch =
      rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || rec.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6 py-2 text-white">
      {/* Header + Upload CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Health Records & Reports
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Synced vault for clinical intake summaries, lab reports, and prescriptions
          </p>
        </div>

        <label className="inline-flex items-center gap-2 rounded-xl border border-[#FF4D6D]/40 bg-gradient-to-r from-[#DC143C] via-[#B80D2F] to-[#8B001C] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(220,20,60,0.45)] hover:from-[#FF1E4D] hover:to-[#DC143C] transition cursor-pointer w-fit">
          <Upload className="h-4 w-4" />
          <span>Upload Report</span>
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="rounded-2xl border border-[#DC143C]/25 bg-[#0D0B0E]/95 p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search reports, intake notes, or biomarkers..."
            className="w-full rounded-xl border border-white/10 bg-[#08070A] pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#DC143C] focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["All", "Clinical Intake", "Lab Report", "Prescription"].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#DC143C] text-white shadow-[0_0_16px_rgba(220,20,60,0.45)]"
                  : "border border-white/10 bg-[#141016] text-zinc-400 hover:border-[#DC143C]/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredRecords.map((rec) => (
          <div
            key={rec.id}
            className="rounded-3xl border border-white/[0.08] hover:border-[#DC143C]/45 bg-[#0D0B0E]/95 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.8)] flex flex-col justify-between transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DC143C]/35 bg-[#DC143C]/15 px-3 py-1 text-[11px] font-bold text-[#FF4D6D]">
                  <Tag className="h-3 w-3" />
                  {rec.category}
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  {rec.id}
                </span>
              </div>

              <h2 className="mt-4 text-base font-extrabold text-white leading-snug">
                {rec.title}
              </h2>

              <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                {rec.summary}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                <Calendar className="h-3.5 w-3.5 text-[#FF4D6D]" />
                <span>{rec.date}</span>
                <span>•</span>
                <span>{rec.fileSize}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveRecord(rec)}
                  title="Preview Summary"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#151117] text-zinc-300 hover:border-[#DC143C]/50 hover:text-white transition cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(rec.id)}
                  title="Delete Record"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#151117] text-zinc-400 hover:border-[#DC143C]/50 hover:text-[#FF4D6D] transition cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Drawer / Modal */}
      {activeRecord && (
        <div className="rounded-3xl border border-[#DC143C]/40 bg-[#110C10] p-6 shadow-[0_0_35px_rgba(220,20,60,0.2)] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <FileText className="h-5 w-5 text-[#FF1E4D]" />
              <h3 className="text-lg font-extrabold text-white">
                {activeRecord.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveRecord(null)}
              className="rounded-lg border border-white/10 bg-[#181219] px-3 py-1 text-xs font-semibold text-zinc-300 hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            {activeRecord.summary}
          </p>
          <div className="flex items-center justify-between pt-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <ShieldCheck className="h-4 w-4" /> Encrypted Local Session Vault
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#DC143C] px-4 py-2 font-semibold text-white hover:bg-[#FF1E4D] transition cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> Print / Export PDF
            </button>
          </div>
        </div>
      )}

      {filteredRecords.length === 0 && (
        <div className="rounded-3xl border border-white/[0.08] bg-[#0D0B0E] p-10 text-center space-y-3">
          <Plus className="h-8 w-8 text-[#FF4D6D] mx-auto" />
          <div className="text-base font-bold text-white">
            No matching health records found
          </div>
          <p className="text-xs text-zinc-400">
            Upload a new lab report or clear your active search filter.
          </p>
        </div>
      )}
    </div>
  );
}