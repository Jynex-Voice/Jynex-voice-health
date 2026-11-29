"use client";

import { useState, useRef, useCallback } from "react";

export function useMicVisualizer(barCount = 24) {
  const [bars, setBars] = useState<number[]>(Array(barCount).fill(8));
  const [volume, setVolume] = useState(0);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const startVisualizer = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const audioCtx = new AudioContext();
      audioCtxRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const updateFrame = () => {
        analyser.getByteFrequencyData(dataArray);
        const nextBars = Array.from({ length: barCount }, (_, i) => {
          const val = dataArray[i % dataArray.length] || 0;
          return Math.max(6, Math.min(44, (val / 255) * 44));
        });
        const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length / 255;

        setBars(nextBars);
        setVolume(avg);
        rafRef.current = requestAnimationFrame(updateFrame);
      };

      updateFrame();
    } catch {
      // Mic permission deny hone par fallback wave
    }
  }, [barCount]);

  const stopVisualizer = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    audioCtxRef.current?.close().catch(() => {});
    setBars(Array(barCount).fill(8));
    setVolume(0);
  }, [barCount]);

  return { bars, volume, startVisualizer, stopVisualizer };
}