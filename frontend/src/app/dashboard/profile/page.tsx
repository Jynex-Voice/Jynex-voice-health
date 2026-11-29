"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  Save,
  CheckCircle2,
  HeartPulse,
  Sparkles,
  UserCheck,
} from "lucide-react";

export default function PatientHealthProfilePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    bloodGroup: "",
    allergies: "",
    conditions: "",
    medications: "",
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("jynex_health_profile");
    const fallbackName = localStorage.getItem("jynex_user") || "";

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setFormData((prev) => ({
          ...prev,
          ...parsed,
          fullName: parsed.fullName || fallbackName,
        }));
        return;
      } catch {
        // Ignore invalid JSON
      }
    }

    if (fallbackName) {
      setFormData((prev) => ({ ...prev, fullName: fallbackName }));
    }
  }, []);

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("jynex_health_profile", JSON.stringify(formData));
    if (formData.fullName.trim()) {
      localStorage.setItem("jynex_user", formData.fullName.trim());
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const getInitials = (name: string) => {
    const clean = name.trim();
    if (!clean) return "JH";
    const parts = clean.split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-2 text-white">
      {/* Top Profile Identity & Bright Red Logo Card */}
      <div className="rounded-3xl border border-[#FF1E4D]/35 bg-gradient-to-r from-[#140B10] via-[#0D0B0E] to-[#170B11] p-6 sm:p-7 shadow-[0_0_40px_rgba(255,30,77,0.16),0_16px_40px_rgba(0,0,0,0.85)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          {/* Bright Crimson-Red Profile Logo Avatar */}
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF2A55] via-[#FF0F39] to-[#DC143C] text-white shadow-[0_0_28px_rgba(255,30,77,0.75)] ring-1 ring-[#FF6B8B]/60">
            <span className="text-xl font-extrabold tracking-tight drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]">
              {getInitials(formData.fullName)}
            </span>
            <span className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#0D0B0E] border border-[#FF1E4D]/60 text-[#FF1E4D] shadow-[0_0_12px_rgba(255,30,77,0.6)]">
              <HeartPulse className="h-3.5 w-3.5" />
            </span>
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#FF1E4D]/40 bg-[#FF1E4D]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#FF4D6D]">
              <Sparkles className="h-3 w-3" />
              JYNEX Health ID
            </div>
            <h1 className="mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              {formData.fullName.trim() || "Patient Health Profile"}
            </h1>
            <p className="text-xs text-zinc-400">
              {formData.email.trim() ||
                "Manage personal health context to personalize AI intake questions"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-400">
          <UserCheck className="h-4 w-4 shrink-0" />
          <span>Synced Session</span>
        </div>
      </div>

      {/* Health Profile Form */}
      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-[#DC143C]/35 bg-[#0D0B0E]/95 p-6 sm:p-8 shadow-[0_0_40px_rgba(220,20,60,0.12),0_18px_45px_rgba(0,0,0,0.85)] backdrop-blur-xl space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="Enter phone number"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-2">
              Age
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => handleChange("age", e.target.value)}
              placeholder="e.g. 21"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-2">
              Blood Group (Optional)
            </label>
            <input
              type="text"
              value={formData.bloodGroup}
              onChange={(e) => handleChange("bloodGroup", e.target.value)}
              placeholder="e.g. O+"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-2">
              Known Allergies
            </label>
            <input
              type="text"
              value={formData.allergies}
              onChange={(e) => handleChange("allergies", e.target.value)}
              placeholder="e.g. None or Penicillin"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-2">
              Existing Medical Conditions
            </label>
            <input
              type="text"
              value={formData.conditions}
              onChange={(e) => handleChange("conditions", e.target.value)}
              placeholder="e.g. None"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-2">
              Current Medications
            </label>
            <input
              type="text"
              value={formData.medications}
              onChange={(e) => handleChange("medications", e.target.value)}
              placeholder="e.g. None"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Your health profile stays saved to your browser session.</span>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl border border-[#FF6B8B]/40 bg-gradient-to-r from-[#FF1E4D] via-[#DC143C] to-[#8B001C] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(255,30,77,0.5)] hover:from-[#FF335C] hover:to-[#DC143C] transition cursor-pointer"
          >
            {saved ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>Profile Saved</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save Profile</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}