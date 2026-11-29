"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeartPulse, Eye, EyeOff } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function LoginPage() {
  const router = useRouter();
  const { loginDemo } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6) {
      setError("Please enter a valid email and a password of at least 6 characters.");
      return;
    }
    loginDemo(email.split("@")[0], email);
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FF] px-4">
      <div className="w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-8 shadow-xl">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6554F0] text-white">
            <HeartPulse className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-extrabold text-[#18213A]">Login to JYNEX</h1>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
          {error && <p className="rounded-xl bg-red-50 p-3 font-semibold text-red-600">{error}</p>}
          <div>
            <label className="font-bold text-slate-700">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="patient@example.com"
              className="mt-1 w-full rounded-xl border border-indigo-200 bg-[#F8F9FF] p-3 text-sm font-medium text-[#18213A] placeholder-slate-400 focus:border-[#6554F0] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="relative">
            <label className="font-bold text-slate-700">Password</label>
            <input
              type={showPass ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1 w-full rounded-xl border border-indigo-200 bg-[#F8F9FF] p-3 pr-10 text-sm font-medium text-[#18213A] placeholder-slate-400 focus:border-[#6554F0] focus:bg-white focus:outline-none"
            />
            <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-8 text-slate-500">
              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <button type="submit" className="w-full rounded-xl bg-[#6554F0] py-3 text-sm font-bold text-white hover:bg-indigo-700">
            Sign In
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          New to Jynex Virtual Clinic? <Link href="/register" className="font-bold text-[#6554F0]">Create an account</Link>
        </p>
      </div>
    </div>
  );
}