"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Activity,
  Mic,
  ArrowRight,
  Play,
  Stethoscope,
  Video,
  FileHeart,
  ShieldCheck,
  LogIn,
} from "lucide-react";

function HeroVoiceOrb() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const midY = h / 2;

      ctx.clearRect(0, 0, w, h);

      const layers = [
        { amp: 24, freq: 0.016, speed: 0.045, alpha: 0.95, width: 2.5 },
        { amp: 14, freq: 0.025, speed: -0.035, alpha: 0.45, width: 1.5 },
      ];

      layers.forEach((layer) => {
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        grad.addColorStop(0, "rgba(139, 0, 28, 0)");
        grad.addColorStop(0.28, `rgba(220, 20, 60, ${layer.alpha})`);
        grad.addColorStop(0.72, `rgba(255, 77, 109, ${layer.alpha})`);
        grad.addColorStop(1, "rgba(255, 77, 109, 0)");

        ctx.beginPath();
        ctx.strokeStyle = grad;
        ctx.lineWidth = layer.width;

        for (let x = 0; x <= w; x += 2) {
          const edgeFade = Math.sin((x / w) * Math.PI);
          const y =
            midY +
            Math.sin(x * layer.freq + t * layer.speed * 25) *
              layer.amp *
              edgeFade;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      t += 0.04;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-4">
      {/* Ambient Crimson Radial Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-[#DC143C]/25 via-[#8B001C]/20 to-transparent blur-3xl pointer-events-none" />

      {/* Centered Wave + Concentric Orb Stack */}
      <div className="relative w-full max-w-[440px] h-64 flex items-center justify-center">
        {/* Background Sine Wave Canvas */}
        <canvas
          ref={canvasRef}
          width={440}
          height={240}
          className="w-full h-full block"
        />

        {/* Centered Concentric Rings + Mic Icon */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* Outer Faint Ring */}
          <div className="absolute w-56 h-56 rounded-full border border-[#DC143C]/15 bg-[#0C090B]/40" />
          {/* Middle Subtle Ring */}
          <div className="absolute w-44 h-44 rounded-full border border-[#DC143C]/30 bg-[#0A080A]/75 backdrop-blur-sm shadow-[0_0_50px_rgba(220,20,60,0.22)]" />
          {/* Pulsing Halo */}
          <div className="absolute w-32 h-32 rounded-full border border-[#FF1E4D]/35 animate-ping [animation-duration:3s]" />

          {/* Core Crimson Gradient Ring + Mic */}
          <div className="relative w-28 h-28 rounded-full p-[2px] bg-gradient-to-tr from-[#99001F] via-[#DC143C] to-[#FF4D6D] shadow-[0_0_35px_rgba(220,20,60,0.45)]">
            <div className="w-full h-full rounded-full bg-[#070709] flex items-center justify-center">
              <Mic className="w-10 h-10 text-[#FF1E4D] drop-shadow-[0_0_14px_rgba(220,20,60,0.9)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const healthcareFeatures = [
  {
    icon: Stethoscope,
    iconColor: "text-[#FF1E4D]",
    iconBg: "bg-[#DC143C]/15 border-[#DC143C]/30",
    title: "24/7 Voice Triage",
    description: "Instant symptom checks in Gujarati, Hindi, and English.",
  },
  {
    icon: Video,
    iconColor: "text-rose-400",
    iconBg: "bg-rose-500/15 border-rose-500/30",
    title: "Dr. Jynex LiveAvatar",
    description: "Face-to-face AI physician with live voice & image check.",
    showArrow: true,
  },
  {
    icon: FileHeart,
    iconColor: "text-[#FF4D6D]",
    iconBg: "bg-[#DC143C]/15 border-[#DC143C]/30",
    title: "Clinical Reports",
    description: "Auto-generated symptom summaries and risk triage.",
  },
  {
    icon: ShieldCheck,
    iconColor: "text-rose-300",
    iconBg: "bg-rose-500/15 border-rose-500/30",
    title: "Private Health Vault",
    description: "End-to-end encrypted voice logs and medical files.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#070709] text-white selection:bg-[#DC143C]/30 relative overflow-hidden">
      {/* Top Ambient Crimson Glow */}
      <div className="absolute -top-32 left-1/4 w-[520px] h-[320px] bg-[#DC143C]/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[420px] h-[420px] bg-[#8B001C]/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Navigation Bar (Center Links Removed) */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#070709]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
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

          {/* Right Action Buttons -> /login */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm font-medium text-zinc-200 transition-all"
            >
              <LogIn className="w-4 h-4 text-zinc-400" />
              <span>Login</span>
            </Link>

            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#DC143C] via-[#B80D2F] to-[#8B001C] hover:from-[#FF1E4D] hover:to-[#DC143C] text-sm font-semibold text-white border border-[#FF4D6D]/35 shadow-[0_0_24px_rgba(220,20,60,0.45)] transition-all hover:-translate-y-0.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.12]">
              <span className="block text-white">Real-Time Voice AI</span>
              <span className="block bg-gradient-to-r from-[#FF4D6D] via-[#DC143C] to-rose-400 bg-clip-text text-transparent">
                Adaptive Healthcare
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-lg leading-relaxed">
              Sub-second Gujarati &amp; multilingual voice consultations with
              LiveAvatar guidance and instant symptom insights.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/login"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#DC143C] via-[#B80D2F] to-[#8B001C] hover:from-[#FF1E4D] hover:to-[#DC143C] text-sm sm:text-base font-semibold text-white border border-[#FF4D6D]/40 shadow-[0_0_30px_rgba(220,20,60,0.5)] transition-all hover:-translate-y-0.5"
              >
                <span>Start Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#110D10] hover:bg-[#191115] border border-[#DC143C]/30 text-sm sm:text-base font-medium text-zinc-200 transition-all"
              >
                <Play className="w-4 h-4 text-[#FF1E4D] fill-[#FF1E4D]" />
                <span>Explore Platform Voice</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Centered Crimson Voice Orb */}
          <div className="lg:col-span-5">
            <HeroVoiceOrb />
          </div>
        </div>

        {/* Bottom 4 Compact Jynex Healthcare Cards */}
        <section className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {healthcareFeatures.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href="/login"
                className="group rounded-2xl bg-[#0D0B0E]/95 hover:bg-[#150F13] border border-white/[0.08] hover:border-[#DC143C]/45 p-5 transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
              >
                <div
                  className={`w-10 h-10 rounded-xl border ${item.iconBg} flex items-center justify-center mb-4`}
                >
                  <Icon className={`w-5 h-5 ${item.iconColor}`} />
                </div>

                <div className="flex items-center justify-between mb-1.5">
                  <h3 className="text-base font-bold text-white group-hover:text-rose-300 transition-colors">
                    {item.title}
                  </h3>
                  {item.showArrow && (
                    <ArrowRight className="w-4 h-4 text-[#FF1E4D] group-hover:translate-x-1 transition-transform" />
                  )}
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </section>
      </main>
    </div>
  );
}