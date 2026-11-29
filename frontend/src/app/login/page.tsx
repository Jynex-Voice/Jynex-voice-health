"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeartPulse, LogIn, ArrowRight, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const existingStr = localStorage.getItem("jynex_health_profile");
    let existingProfile: Record<string, string> = {};
    if (existingStr) {
      try {
        existingProfile = JSON.parse(existingStr);
      } catch {
        existingProfile = {};
      }
    }

    const derivedName =
      existingProfile.fullName ||
      (email.includes("@")
        ? email
            .split("@")[0]
            .replace(/[._-]/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase())
        : "Patient");

    const updatedProfile = {
      fullName: derivedName,
      email: email.trim() || existingProfile.email || "",
      phone: existingProfile.phone || "",
      age: existingProfile.age || "",
      bloodGroup: existingProfile.bloodGroup || "",
      allergies: existingProfile.allergies || "",
      conditions: existingProfile.conditions || "",
      medications: existingProfile.medications || "",
    };

    localStorage.setItem("jynex_health_profile", JSON.stringify(updatedProfile));
    localStorage.setItem("jynex_user", derivedName);

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,30,77,0.16),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(139,0,28,0.16),transparent_50%)]" />

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#DC143C]/35 bg-[#0D0B0E]/95 p-6 sm:p-8 shadow-[0_0_45px_rgba(220,20,60,0.18),0_20px_50px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        {/* Bright Red Brand Logo */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF2A55] via-[#FF0F39] to-[#DC143C] text-white shadow-[0_0_24px_rgba(255,30,77,0.75)] ring-1 ring-[#FF6B8B]/50">
            <HeartPulse className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="text-lg font-extrabold tracking-tight text-white">
              JYNEX Health
            </div>
            <div className="text-xs font-semibold text-[#FF4D6D]">
              AI Virtual Clinic Portal
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-extrabold text-white">Welcome Back</h1>
        <p className="mt-1 text-xs text-zinc-400">
          Sign in to access your voice consultations and synced health profile.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-200 mb-1.5">
              Password *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#FF1E4D] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#FF6B8B]/40 bg-gradient-to-r from-[#FF1E4D] via-[#DC143C] to-[#990A26] px-5 py-3 text-sm font-bold text-white shadow-[0_0_26px_rgba(255,30,77,0.5)] hover:from-[#FF335C] hover:to-[#DC143C] transition cursor-pointer"
          >
            <LogIn className="h-4 w-4" />
            <span>Sign In to Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <ShieldCheck className="h-4 w-4" /> Encrypted Session
          </span>
          <span>
            New patient?{" "}
            <Link
              href="/register"
              className="font-bold text-[#FF4D6D] hover:underline"
            >
              Create Account
            </Link>
          </span>
        </div>
      </div>
    </div>
  );
}