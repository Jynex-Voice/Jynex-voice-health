"use client";
import React, { useState } from "react";
import { HelpCircle, Shield, Globe } from "lucide-react";
import { useApp, LanguageCode } from "@/context/AppContext";

const faqs = [
  { q: "What is Jynex Virtual Clinic?", a: "Jynex is a voice-first AI health companion designed to help patients describe symptoms naturally and generate structured clinical intake summaries." },
  { q: "Can I speak in Hindi or Gujarati?", a: "Yes. You can switch between English, Hindi, and Gujarati before or during your voice consultation." },
  { q: "Can AI replace a real doctor?", a: "No. Jynex provides general health guidance and intake summaries only, and helps connect you with licensed physicians when needed." },
];

export default function SettingsAndSupportPage() {
  const { language, setLanguage } = useApp();
  const [supportMsg, setSupportMsg] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-2xl font-extrabold text-[#18213A]">Settings, Privacy & Support</h1>
      <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm space-y-4 text-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-[#18213A]"><Globe className="h-4 w-4 text-[#6554F0]" /> Preferred Consultation Language</div>
          <select value={language} onChange={(e) => setLanguage(e.target.value as LanguageCode)} className="rounded-xl border border-indigo-100 bg-[#EAF1FF] px-3 py-2 font-bold">
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="gu">Gujarati</option>
          </select>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2 font-bold text-[#18213A]"><Shield className="h-4 w-4 text-emerald-600" /> Voice Privacy & Data Consent</div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-700">Protected Session</span>
        </div>
      </div>
      <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm space-y-3">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#18213A]"><HelpCircle className="h-5 w-5 text-[#6554F0]" /> Frequently Asked Questions</h2>
        {faqs.map((item, idx) => (
          <div key={idx} className="rounded-2xl bg-[#F8F9FF] p-4 text-xs">
            <p className="font-bold text-[#18213A]">{item.q}</p>
            <p className="mt-1 text-slate-600">{item.a}</p>
          </div>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); if (!supportMsg.trim()) return; setSent(true); setSupportMsg(""); }} className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm space-y-3 text-xs">
        <h2 className="text-base font-bold text-[#18213A]">Contact Support</h2>
        <textarea rows={3} value={supportMsg} onChange={(e) => setSupportMsg(e.target.value)} placeholder="Describe your question or technical feedback..." className="w-full rounded-xl border border-indigo-100 bg-[#F8F9FF] p-3" />
        <button type="submit" className="rounded-xl bg-[#6554F0] px-5 py-2.5 font-bold text-white">Send Message</button>
        {sent && <p className="font-semibold text-emerald-700">Message received by Jynex Support.</p>}
      </form>
    </div>
  );
}
