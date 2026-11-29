"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Save } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function PatientProfilePage() {
  const { user, updateProfile } = useApp();
  const [form, setForm] = useState({
    name: "",
    age: "",
    phone: "",
    email: "",
    bloodGroup: "",
    allergies: "",
    conditions: "",
    medications: "",
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        age: user.age || "",
        phone: user.phone || "",
        email: user.email || "",
        bloodGroup: user.bloodGroup || "",
        allergies: user.allergies || "",
        conditions: user.conditions || "",
        medications: user.medications || "",
      });
    }
  }, [user]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const inputClass =
    "mt-1 w-full rounded-xl border border-indigo-200 bg-[#F8F9FF] p-3 text-xs font-medium text-[#18213A] placeholder-slate-400 focus:border-[#6554F0] focus:bg-white focus:outline-none";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#18213A]">Patient Health Profile</h1>
        <p className="text-xs text-slate-500">Manage personal health context to personalize AI intake questions</p>
      </div>

      <form onSubmit={handleSave} className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm space-y-4 text-xs">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="font-bold text-slate-600">Full Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your full name" className={inputClass} />
          </div>
          <div>
            <label className="font-bold text-slate-600">Email Address</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Enter your email" className={inputClass} />
          </div>
          <div>
            <label className="font-bold text-slate-600">Phone Number</label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Enter phone number" className={inputClass} />
          </div>
          <div>
            <label className="font-bold text-slate-600">Age</label>
            <input value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="e.g. 21" className={inputClass} />
          </div>
          <div>
            <label className="font-bold text-slate-600">Blood Group (Optional)</label>
            <input value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })} placeholder="e.g. O+" className={inputClass} />
          </div>
          <div>
            <label className="font-bold text-slate-600">Known Allergies</label>
            <input value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} placeholder="e.g. None or Penicillin" className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="font-bold text-slate-600">Existing Medical Conditions</label>
            <input value={form.conditions} onChange={(e) => setForm({ ...form, conditions: e.target.value })} placeholder="e.g. None" className={inputClass} />
          </div>
          <div>
            <label className="font-bold text-slate-600">Current Medications</label>
            <input value={form.medications} onChange={(e) => setForm({ ...form, medications: e.target.value })} placeholder="e.g. None" className={inputClass} />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> Your health profile stays saved to your browser session.
          </span>
          <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-[#6554F0] px-5 py-2.5 font-bold text-white hover:bg-indigo-700">
            <Save className="h-4 w-4" /> {saved ? "Saved!" : "Save Profile"}
          </button>
        </div>
      </form>
    </div>
  );
}