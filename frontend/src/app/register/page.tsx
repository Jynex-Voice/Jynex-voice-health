"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  User,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setError("Please fill all fields to create your account.");
      return;
    }

    setLoading(true);
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

      await fetch(`${apiBase}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fullName, email, password }),
      }).catch(() => null);

      localStorage.setItem("jynex_user", fullName);
      router.push("/dashboard/voice");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white selection:bg-[#DC143C]/30 flex flex-col justify-between relative overflow-hidden">
      {/* Ambient Crimson Glow */}
      <div className="absolute -top-32 left-1/3 w-[480px] h-[300px] bg-[#DC143C]/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[420px] h-[300px] bg-[#8B001C]/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Minimal Header */}
      <header className="border-b border-white/[0.07] bg-[#070709]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full p-[1.5px] bg-gradient-to-tr from-[#99001F] via-[#DC143C] to-[#FF4D6D] shadow-[0_0_20px_rgba(220,20,60,0.45)]">
              <div className="w-full h-full rounded-full bg-[#09080A] flex items-center justify-center">
                <Activity className="w-5 h-5 text-[#FF1E4D] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <span className="text-lg font-extrabold tracking-wider bg-gradient-to-r from-white via-rose-200 to-[#FF1E4D] bg-clip-text text-transparent">
              JYNEX HEALTH
            </span>
          </Link>

          <Link
            href="/login"
            className="text-sm font-medium text-zinc-300 hover:text-[#FF4D6D] transition-colors"
          >
            Already have an account? Login →
          </Link>
        </div>
      </header>

      {/* Centered Glassmorphic Register Card */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md rounded-2xl bg-[#0D0B0E]/95 backdrop-blur-xl border border-[#DC143C]/35 p-8 shadow-[0_0_45px_rgba(220,20,60,0.14),0_20px_50px_rgba(0,0,0,0.85)]">
          <div className="mb-7">
            <h1 className="text-2xl font-extrabold text-white">
              Create Health Profile
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              Get started with Dr. Jynex Voice AI
            </p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-[#DC143C]/15 border border-[#DC143C]/45 text-xs text-rose-200">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-2">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#08070A] border border-white/10 focus:border-[#DC143C] focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="patient@jynexhealth.ai"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#08070A] border border-white/10 focus:border-[#DC143C] focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#08070A] border border-white/10 focus:border-[#DC143C] focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#DC143C] via-[#B80D2F] to-[#8B001C] hover:from-[#FF1E4D] hover:to-[#DC143C] text-sm font-semibold text-white border border-[#FF4D6D]/40 shadow-[0_0_26px_rgba(220,20,60,0.45)] transition-all cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? "Creating Account..." : "Create Account"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}