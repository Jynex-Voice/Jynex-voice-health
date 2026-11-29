import React from "react";
import Link from "next/link";
import { Mic, ShieldCheck, Globe, Stethoscope, ArrowRight, HeartPulse } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FF] text-[#18213A]">
      {/* Navbar */}
      <header className="border-b border-indigo-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6554F0] text-white">
              <HeartPulse className="h-5 w-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">JYNEX Virtual Clinic</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold text-slate-600 hover:text-[#6554F0]">
              Login
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl bg-[#6554F0] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700"
            >
              Open Clinic Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF1FF] px-4 py-1.5 text-xs font-bold text-[#6554F0]">
          <Mic className="h-3.5 w-3.5" /> Voice-First AI Healthcare Companion
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">
          Your Health, Your Voice, Your AI Companion.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
          Experience smarter healthcare with an AI-powered virtual health assistant. Talk naturally,
          understand your symptoms and get personalized health guidance.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/dashboard/voice"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#6554F0] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-200 transition hover:scale-105"
          >
            Start Free Consultation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard"
            className="rounded-2xl border border-indigo-200 bg-white px-7 py-4 text-sm font-bold text-[#18213A] hover:bg-[#EAF1FF]"
          >
            Explore Features
          </Link>
        </div>

        {/* Key Pillars */}
        <div className="mt-20 grid grid-cols-1 gap-6 text-left md:grid-cols-3">
          <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
            <Globe className="h-8 w-8 text-[#6554F0]" />
            <h3 className="mt-4 text-lg font-bold">Multilingual Voice AI</h3>
            <p className="mt-2 text-sm text-slate-600">
              Speak naturally in English, Hindi (हिंदी), or Gujarati (ગુજરાતી) with real-time transcription.
            </p>
          </div>
          <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
            <Stethoscope className="h-8 w-8 text-[#6554F0]" />
            <h3 className="mt-4 text-lg font-bold">Clinical Intake Summaries</h3>
            <p className="mt-2 text-sm text-slate-600">
              Automatically structure your symptoms into a doctor-ready summary and visual medicine guide.
            </p>
          </div>
          <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
            <ShieldCheck className="h-8 w-8 text-emerald-600" />
            <h3 className="mt-4 text-lg font-bold">Privacy & Safety First</h3>
            <p className="mt-2 text-sm text-slate-600">
              Built with strict healthcare disclaimers, clear demo boundaries, and direct doctor escalation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}