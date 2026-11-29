"use client";

import React, { useState } from "react";
import { FileText, Upload, Trash2, Search, Pill, Sun, Sunset, Moon, Utensils, Volume2, ShieldAlert } from "lucide-react";
import { useApp } from "@/context/AppContext";

interface MedicalRecord {
  id: string;
  title: string;
  category: "Prescriptions" | "Blood Test Reports" | "X-Ray Reports" | "Medical History" | "Consultation Summaries";
  date: string;
  fileName: string;
}

const demoMedicines = [
  {
    name: "Paracetamol 650mg (Demo)",
    dosage: "1 Tablet",
    morning: true,
    afternoon: false,
    night: true,
    afterFood: true,
    instructionHi: "सुबह और रात को खाना खाने के बाद 1 गोली लें।",
    instructionGu: "સવારે અને રાત્રે જમ્યા પછી 1 ગોળી લો.",
  },
  {
    name: "Cetirizine 10mg (Demo)",
    dosage: "1 Tablet",
    morning: false,
    afternoon: false,
    night: true,
    afterFood: true,
    instructionHi: "रात को सोने से पहले खाना खाने के बाद 1 गोली लें।",
    instructionGu: "રાત્રે સૂતા પહેલા જમ્યા પછી 1 ગોળી લો.",
  },
];

export default function HealthRecordsPage() {
  const { language } = useApp();
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<MedicalRecord["category"]>("Prescriptions");
  const [uploadStatus, setUploadStatus] = useState("");

  const handleUpload = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fileInput = e.currentTarget.elements.namedItem("docFile") as HTMLInputElement;
    const file = fileInput?.files?.[0];
    if (!title.trim() || !file) {
      setUploadStatus("Please enter a document title and select a PDF or image file.");
      return;
    }

    const newRec: MedicalRecord = {
      id: Date.now().toString(),
      title: title.trim(),
      category,
      date: new Date().toLocaleDateString(),
      fileName: file.name,
    };

    setRecords((prev) => [newRec, ...prev]);
    setTitle("");
    fileInput.value = "";
    setUploadStatus("Document uploaded successfully.");
    setTimeout(() => setUploadStatus(""), 3000);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this medical record?")) {
      setRecords((prev) => prev.filter((r) => r.id !== id));
    }
  };

  const playReminder = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = language === "gu" ? "gu-IN" : "hi-IN";
      window.speechSynthesis.speak(utter);
    }
  };

  const filtered = records.filter(
    (r) =>
      (filterCat === "All" || r.category === filterCat) &&
      r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#18213A]">Health Records & Medicine Guide</h1>
        <p className="text-xs text-slate-500">Upload prescriptions, lab reports, and listen to regional dosage instructions</p>
      </div>

      {/* Upload Card */}
      <form onSubmit={handleUpload} className="grid grid-cols-1 gap-4 rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm md:grid-cols-4">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Document title (e.g., CBC Blood Report)"
          className="rounded-xl border border-indigo-100 bg-[#F8F9FF] px-3.5 py-2.5 text-xs focus:border-[#6554F0] focus:outline-none"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as MedicalRecord["category"])}
          className="rounded-xl border border-indigo-100 bg-[#F8F9FF] px-3.5 py-2.5 text-xs"
        >
          <option value="Prescriptions">Prescriptions</option>
          <option value="Blood Test Reports">Blood Test Reports</option>
          <option value="X-Ray Reports">X-Ray Reports</option>
          <option value="Medical History">Medical History</option>
          <option value="Consultation Summaries">Consultation Summaries</option>
        </select>
        <input
          type="file"
          name="docFile"
          accept=".pdf,.png,.jpg,.jpeg"
          className="rounded-xl border border-indigo-100 bg-[#F8F9FF] px-3 py-2 text-xs"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#6554F0] px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
        >
          <Upload className="h-4 w-4" /> Upload Document
        </button>
        {uploadStatus && <p className="text-xs font-semibold text-[#6554F0] md:col-span-4">{uploadStatus}</p>}
      </form>

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search uploaded records..."
            className="w-full rounded-xl border border-indigo-100 bg-white py-2 pl-9 pr-4 text-xs"
          />
        </div>
        {["All", "Prescriptions", "Blood Test Reports", "X-Ray Reports", "Consultation Summaries"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={`rounded-xl px-3 py-2 text-xs font-semibold ${
              filterCat === cat ? "bg-[#6554F0] text-white" : "bg-white text-slate-600 border border-indigo-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Uploaded Documents List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-indigo-200 bg-white p-8 text-center">
          <FileText className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm font-bold text-[#18213A]">No patient documents uploaded yet</p>
          <p className="text-xs text-slate-500">Upload a prescription or lab report above to store it in your session.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((rec) => (
            <div key={rec.id} className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm">
              <div>
                <span className="rounded-md bg-[#EAF1FF] px-2 py-0.5 text-[10px] font-bold text-[#6554F0]">
                  {rec.category}
                </span>
                <h3 className="mt-1 text-sm font-bold text-[#18213A]">{rec.title}</h3>
                <p className="text-xs text-slate-500">{rec.fileName} • {rec.date}</p>
              </div>
              <button onClick={() => handleDelete(rec.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Visual Medicine Cards (Demo Preview) */}
      <div className="space-y-3 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#18213A]">Visual Prescription Guide (Demo Preview)</h2>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700">
            <ShieldAlert className="h-3.5 w-3.5" /> Sample Demo Data Only
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {demoMedicines.map((med, i) => {
            const localText = language === "gu" ? med.instructionGu : med.instructionHi;
            return (
              <div key={i} className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6554F0] text-white">
                      <Pill className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#18213A]">{med.name}</h3>
                      <p className="text-xs text-slate-500">{med.dosage}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    <Utensils className="h-3 w-3" /> {med.afterFood ? "After Food" : "Before Food"}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className={`rounded-xl border p-2 ${med.morning ? "border-amber-300 bg-amber-50 font-bold text-amber-900" : "border-slate-100 text-slate-400 opacity-50"}`}>
                    <Sun className="mx-auto h-4 w-4 text-amber-500" />
                    <span className="mt-1 block">Morning</span>
                  </div>
                  <div className={`rounded-xl border p-2 ${med.afternoon ? "border-orange-300 bg-orange-50 font-bold text-orange-900" : "border-slate-100 text-slate-400 opacity-50"}`}>
                    <Sunset className="mx-auto h-4 w-4 text-orange-500" />
                    <span className="mt-1 block">Afternoon</span>
                  </div>
                  <div className={`rounded-xl border p-2 ${med.night ? "border-indigo-300 bg-[#EAF1FF] font-bold text-[#18213A]" : "border-slate-100 text-slate-400 opacity-50"}`}>
                    <Moon className="mx-auto h-4 w-4 text-[#6554F0]" />
                    <span className="mt-1 block">Night</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#F8F9FF] p-3">
                  <p className="text-xs font-medium text-[#18213A]">{localText}</p>
                  <button
                    onClick={() => playReminder(localText)}
                    className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-[#6554F0] px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Play Voice
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}