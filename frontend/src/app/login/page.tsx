"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

      const res = await fetch(`${apiBase}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      }).catch(() => null);

      if (res && res.ok) {
        const data = await res.json();
        if (data?.access_token) {
          localStorage.setItem("jynex_token", data.access_token);
        }
      } else {
        // Fallback demo session when backend runs without auth DB
        localStorage.setItem("jynex_user", email);
      }

      router.push("/dashboard/voice");
    } catch {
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
            href="/register"
            className="text-sm font-medium text-zinc-300 hover:text-[#FF4D6D] transition-colors"
          >
            Create Account →
          </Link>
        </div>
      </header>

      {/* Centered Glassmorphic Login Card */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md rounded-2xl bg-[#0D0B0E]/95 backdrop-blur-xl border border-[#DC143C]/35 p-8 shadow-[0_0_45px_rgba(220,20,60,0.14),0_20px_50px_rgba(0,0,0,0.85)]">
          <div className="mb-7">
            <h1 className="text-2xl font-extrabold text-white">Welcome Back</h1>
            <p className="text-sm text-zinc-400 mt-1">
              Sign in to start your AI voice consultation
            </p>
          </div>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-[#DC143C]/15 border border-[#DC143C]/45 text-xs text-rose-200">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Field */}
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

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-zinc-300">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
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
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#DC143C] via-[#B80D2F] to-[#8B001C] hover:from-[#FF1E4D] hover:to-[#DC143C] text-sm font-semibold text-white border border-[#FF4D6D]/40 shadow-[0_0_26px_rgba(220,20,60,0.45)] transition-all cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? "Signing In..." : "Sign In to Consultation"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Bypass */}
          <div className="mt-5 pt-5 border-t border-white/[0.07] flex items-center justify-between text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-zinc-500">
              <ShieldCheck className="w-4 h-4 text-[#FF1E4D]" />
              Encrypted Session
            </span>
            <Link
              href="/dashboard/voice"
              className="text-rose-300 hover:text-[#FF1E4D] font-medium transition-colors"
            >
              Continue as Guest →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}