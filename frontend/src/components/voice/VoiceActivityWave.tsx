"use client";

import React, { useEffect, useRef } from "react";

interface VoiceActivityWaveProps {
  isActive: boolean;
  volume: number;
  mode: "IDLE" | "LISTENING" | "PROCESSING" | "SPEAKING" | "ERROR" | "COMPLETED";
}

export default function VoiceActivityWave({ isActive, volume, mode }: VoiceActivityWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let phase = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      let targetAmp = 3.5;
      if (mode === "LISTENING") {
        targetAmp = Math.max(7, volume * 48);
      } else if (mode === "SPEAKING") {
        targetAmp = 14 + Math.sin(phase * 1.5) * 5;
      } else if (mode === "PROCESSING") {
        targetAmp = 8;
      }

      const drawSine = (
        color: string,
        glowColor: string,
        frequency: number,
        speed: number,
        ampMultiplier: number,
        phaseOffset: number
      ) => {
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        ctx.shadowBlur = 8;
        ctx.shadowColor = glowColor;

        for (let x = 0; x <= width; x++) {
          const normalizedX = x / width;
          const envelope = Math.sin(normalizedX * Math.PI);
          const y =
            centerY +
            Math.sin(x * frequency + phase * speed + phaseOffset) *
              targetAmp *
              ampMultiplier *
              envelope;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.stroke();
        ctx.restore();
      };

      drawSine("#8B5CF6", "#A78BFA", 0.025, 0.07, 0.75, 1.4);
      drawSine("#22D3EE", "#38BDF8", 0.032, 0.1, 1.0, 0);

      phase += isActive ? 1.2 : 0.45;
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [isActive, volume, mode]);

  return (
    <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-800 bg-[#0B1120] px-3.5 py-1.5 shadow-inner">
      <div className="hidden shrink-0 sm:block">
        <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          Voice Activity
        </p>
        <p className="text-[9px] font-bold text-cyan-400">AGORA VAD ACTIVE</p>
      </div>
      <canvas ref={canvasRef} width={320} height={44} className="h-11 w-full" />
    </div>
  );
}