"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeartPulse } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function RegisterPage() {
  const router = useRouter();
  const { loginDemo } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || password.length < 6 || password !== confirm) {
      setError("Please fill all fields properly and ensure passwords match (min 6 chars).");
      return;
    }
    loginDemo(name, email, phone);
    router.push("/dashboard");
  };

  const inputStyle =
    "w-full rounded-xl border border-indigo-200 bg-[#F8F9FF] p-3 text-sm font-medium text-[#18213A] placeholder-slate-400 focus:border-[#6554F0] focus:bg-white focus:outline-none";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F9FF] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-indigo-100 bg-white p-8 shadow-xl">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6554F0] text-white">
            <HeartPulse className="h-5 w-5" />
          </div>
          <h1 className="text-xl font-extrabold text-[#18213A]">Create Patient Account</h1>
        </div>

        <form onSubmit={handleRegister} className="mt-6 space-y-3.5 text-xs">
          {error && <p className="rounded-xl bg-red-50 p-3 font-semibold text-red-600">{error}</p>}
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className={inputStyle} />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className={inputStyle} />
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" className={inputStyle} />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (min 6 chars)" className={inputStyle} />
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Confirm Password" className={inputStyle} />
          <button type="submit" className="w-full rounded-xl bg-[#6554F0] py-3 text-sm font-bold text-white hover:bg-indigo-700">
            Register & Enter Clinic
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          Already have an account? <Link href="/login" className="font-bold text-[#6554F0]">Login here</Link>
        </p>
      </div>
    </div>
  );
}