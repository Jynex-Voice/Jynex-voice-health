"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Save, CheckCircle2 } from "lucide-react";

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

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-2 text-white">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          Patient Health Profile
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Manage personal health context to personalize AI intake questions
        </p>
      </div>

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