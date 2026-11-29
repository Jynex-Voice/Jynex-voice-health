"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LiveAvatarSession, SessionEvent } from "@heygen/liveavatar-web-sdk";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Volume2,
  PhoneOff,
  Clock,
  Globe,
  Stethoscope,
  ShieldAlert,
  HeartPulse,
  Send,
  Sparkles,
  CheckCircle2,
  User,
  ArrowLeft,
  Play,
  ImagePlus,
  X,
  FileImage,
} from "lucide-react";
import { useApp, LanguageCode } from "@/context/AppContext";
import { voiceService } from "@/services/voiceService";
import { useMicVisualizer } from "@/hooks/useMicVisualizer";
import VoiceActivityWave from "@/components/voice/VoiceActivityWave";

type VoiceState = "IDLE" | "LISTENING" | "PROCESSING" | "SPEAKING" | "ERROR" | "COMPLETED";

interface TranscriptEntry {
  role: "patient" | "assistant";
  text: string;
  time: string;
  imageUrl?: string;
  imageName?: string;
}

const getGreetingText = (lang: LanguageCode, patientName?: string) => {
  const name = patientName ? ` ${patientName}` : "";
  if (lang === "hi") {
    return `नमस्ते${name}! मैं डॉ. जायनेक्स हूँ, आपकी एआई हेल्थ कंपेनियन। बताइए, आज आप कैसा महसूस कर रहे हैं?`;
  }
  if (lang === "gu") {
    return `નમસ્તે${name}! હું ડૉ. જાયનેક્સ છું, તમારી એઆઈ હેલ્થ કમ્પેનિયન. આજે તમને કેવું લાગી રહ્યું છે?`;
  }
  return `Hello${name}! I am Dr. Jynex, your AI Health Companion. How are you feeling today?`;
};

export default function VoiceConsultationPage() {
  const router = useRouter();
  const { user, language, setLanguage } = useApp();
  const { volume, startVisualizer, stopVisualizer } = useMicVisualizer(18);

  const [voiceState, setVoiceState] = useState<VoiceState>("IDLE");
  const [isMuted, setIsMuted] = useState(false);
  const [camOn, setCamOn] = useState(false);
  const [avatarReady, setAvatarReady] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [lastPatientSpeech, setLastPatientSpeech] = useState("Tap microphone to describe your symptoms...");
  const [aiRecommendation, setAiRecommendation] = useState(getGreetingText("en"));
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [uploadedImage, setUploadedImage] = useState<{ url: string; name: string } | null>(null);

  const recognitionRef = useRef<any>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const avatarVideoRef = useRef<HTMLVideoElement | null>(null);
  const avatarSessionRef = useRef<LiveAvatarSession | null>(null);
  const camStreamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const hasGreetedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  // Initialize HeyGen LiveAvatar SDK session from backend /api/avatar/session
  useEffect(() => {
    let mounted = true;

    const initLiveAvatar = async () => {
      try {
        const sessionData = await voiceService.createAvatarSession();
        const token = sessionData?.session_token || sessionData?.data?.session_token;
        if (!token || !mounted) return;

        const session = new LiveAvatarSession(token);
        avatarSessionRef.current = session;

        session.on(SessionEvent.SESSION_STREAM_READY, () => {
          if (avatarVideoRef.current && mounted) {
            session.attach(avatarVideoRef.current);
            setAvatarReady(true);
          }
        });

        session.on(SessionEvent.SESSION_DISCONNECTED, () => {
          if (mounted) setAvatarReady(false);
        });

        await session.start();
      } catch {
        // Backend off hone par fallback JYNEX avatar dikhta rahega
        if (mounted) setAvatarReady(false);
      }
    };

    initLiveAvatar();

    return () => {
      mounted = false;
      avatarSessionRef.current?.stop().catch(() => {});
      camStreamRef.current?.getTracks().forEach((t) => t.stop());
      if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    };
  }, []);

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const speakResponse = useCallback(
    (text: string, audioBase64?: string, langOverride?: LanguageCode) => {
      const activeLang = langOverride || language;
      setAiRecommendation(text);

      if (isMuted) {
        setVoiceState("IDLE");
        return;
      }

      // 1. LiveAvatar SDK lip-sync playback agar session active hai
      if (avatarReady && avatarSessionRef.current) {
        setVoiceState("SPEAKING");
        if (audioBase64 && typeof (avatarSessionRef.current as any).repeatAudio === "function") {
          (avatarSessionRef.current as any).repeatAudio(audioBase64);
          setTimeout(() => setVoiceState("IDLE"), 3000);
          return;
        }
      }

      // 2. Direct Sarvam / Murf MP3 base64 fallback
      if (audioBase64) {
        setVoiceState("SPEAKING");
        const audio = new Audio(`data:audio/mp3;base64,${audioBase64}`);
        audio.onended = () => setVoiceState("IDLE");
        audio.play().catch(() => {
          setAudioBlocked(true);
          setVoiceState("IDLE");
        });
        return;
      }

      // 3. Gujarati /api/tts MP3 stream
      if (activeLang === "gu") {
        setVoiceState("SPEAKING");
        const audio = new Audio(`/api/tts?lang=gu&text=${encodeURIComponent(text)}`);
        audio.onended = () => setVoiceState("IDLE");
        audio.onerror = () => setVoiceState("IDLE");
        audio.play().catch(() => {
          setAudioBlocked(true);
          setVoiceState("IDLE");
        });
        return;
      }

      // 4. English & Hindi browser speech fallback
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = activeLang === "hi" ? "hi-IN" : "en-IN";
        utter.rate = 0.98;

        const voices = window.speechSynthesis.getVoices();
        const matchedVoice =
          voices.find((v) =>
            v.lang.toLowerCase().includes(activeLang === "hi" ? "hi" : "en-in")
          ) || voices.find((v) => v.lang.toLowerCase().startsWith("en"));
        if (matchedVoice) utter.voice = matchedVoice;

        utter.onstart = () => {
          setAudioBlocked(false);
          setVoiceState("SPEAKING");
        };
        utter.onend = () => setVoiceState("IDLE");
        utter.onerror = (e) => {
          if (e.error === "not-allowed") setAudioBlocked(true);
          setVoiceState("IDLE");
        };

        window.speechSynthesis.speak(utter);
      } else {
        setVoiceState("IDLE");
      }
    },
    [language, isMuted, avatarReady]
  );

  useEffect(() => {
    if (hasGreetedRef.current) return;
    hasGreetedRef.current = true;

    const greeting = getGreetingText(language, user?.name);
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setTranscript([{ role: "assistant", text: greeting, time: now }]);
    setAiRecommendation(greeting);

    const triggerGreeting = () => speakResponse(greeting, undefined, language);

    if (language === "gu") {
      setTimeout(triggerGreeting, 300);
    } else if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        setTimeout(triggerGreeting, 300);
      } else {
        window.speechSynthesis.onvoiceschanged = () => {
          triggerGreeting();
          window.speechSynthesis.onvoiceschanged = null;
        };
        setTimeout(triggerGreeting, 600);
      }
    }
  }, [language, user?.name, speakResponse]);

  const toggleCamera = async () => {
    if (camOn) {
      camStreamRef.current?.getTracks().forEach((t) => t.stop());
      camStreamRef.current = null;
      if (videoRef.current) videoRef.current.srcObject = null;
      setCamOn(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        camStreamRef.current = stream;
        setCamOn(true);
        setTimeout(() => {
          if (videoRef.current) videoRef.current.srcObject = stream;
        }, 50);
      } catch {
        setCamOn(false);
      }
    }
  };

  const processPatientMessage = async (
    spokenText: string,
    attachedImg?: { url: string; name: string } | null
  ) => {
    const cleanText = spokenText.trim() || (attachedImg ? `Uploaded image: ${attachedImg.name}` : "");
    if (!cleanText && !attachedImg) {
      setVoiceState("IDLE");
      return;
    }

    setLastPatientSpeech(cleanText);
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const updatedHistory: TranscriptEntry[] = [
      ...transcript,
      {
        role: "patient",
        text: cleanText,
        time: now,
        imageUrl: attachedImg?.url,
        imageName: attachedImg?.name,
      },
    ];
    setTranscript(updatedHistory);
    setVoiceState("PROCESSING");

    const promptForAI = attachedImg
      ? `${cleanText} (Patient also shared a visual image/report named "${attachedImg.name}" for review)`
      : cleanText;

    const response = await voiceService.sendTranscript(promptForAI, language, updatedHistory);

    if (response.medicine_cards || response.doctor_summary) {
      localStorage.setItem(
        "jynex_latest_summary",
        JSON.stringify({
          medicine_cards: response.medicine_cards || [],
          doctor_summary: response.doctor_summary || "",
        })
      );
    }

    setTranscript((prev) => [
      ...prev,
      {
        role: "assistant",
        text: response.reply_text,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);

    speakResponse(response.reply_text, response.audio_base64);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const imgData = { url: reader.result as string, name: file.name };
      setUploadedImage(imgData);
      processPatientMessage(
        textInput.trim() || `Please review my uploaded report / symptom photo (${file.name}).`,
        imgData
      );
      setTextInput("");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const startListening = async () => {
    setAudioBlocked(false);
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();

    try {
      await startVisualizer();
      await voiceService.connectAgora("jynex-clinic-room", (remoteSpeaking) => {
        if (remoteSpeaking) setVoiceState("SPEAKING");
      });

      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        setVoiceState("LISTENING");
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.lang = language === "hi" ? "hi-IN" : language === "gu" ? "gu-IN" : "en-IN";
      recognition.interimResults = false;

      recognition.onstart = () => setVoiceState("LISTENING");
      recognition.onresult = (event: any) => {
        stopVisualizer();
        const resultText = event.results[0][0].transcript;
        processPatientMessage(resultText);
      };
      recognition.onerror = () => {
        stopVisualizer();
        setVoiceState("IDLE");
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      stopVisualizer();
      setVoiceState("IDLE");
    }
  };

  const handleLanguageChange = (newLang: LanguageCode) => {
    setLanguage(newLang);
    const greeting = getGreetingText(newLang, user?.name);
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setTranscript((prev) => [...prev, { role: "assistant", text: greeting, time: now }]);
    speakResponse(greeting, undefined, newLang);
  };

  const handleEndConsultation = async () => {
    recognitionRef.current?.stop();
    stopVisualizer();
    avatarSessionRef.current?.stop().catch(() => {});
    camStreamRef.current?.getTracks().forEach((t) => t.stop());
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    await voiceService.disconnect();
    router.push("/dashboard/summary");
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-5.5rem)] max-w-[1480px] flex-col gap-3 overflow-hidden text-white">
      {/* Compact Top Header Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DC143C]/30 bg-[#0D0B0E]/95 px-4 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <div className="flex items-center gap-2.5">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#151117] px-3 py-1.5 text-xs font-bold text-zinc-100 transition hover:border-[#DC143C]/45 hover:bg-[#1E141A]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FF1E4D]" /> Dashboard
          </Link>
          <span className="hidden sm:inline-block rounded-full border border-[#DC143C]/35 bg-[#DC143C]/15 px-3 py-1 text-[11px] font-bold text-[#FF4D6D]">
            Live Agora WebRTC • Primary Care Virtual Clinic
          </span>
          {audioBlocked && (
            <button
              onClick={() => speakResponse(getGreetingText(language, user?.name), undefined, language)}
              className="inline-flex items-center gap-1 rounded-full border border-[#FF4D6D]/40 bg-gradient-to-r from-[#DC143C] to-[#8B001C] px-3 py-1 text-[11px] font-bold text-white shadow-[0_0_16px_rgba(220,20,60,0.5)] animate-pulse"
            >
              <Play className="h-3 w-3" /> Hear Dr. Jynex Greeting
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#DC143C]/30 bg-[#141016] px-2.5 py-1.5 text-xs font-bold text-zinc-100">
            <Globe className="h-3.5 w-3.5 text-[#FF1E4D]" />
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value as LanguageCode)}
              className="bg-transparent text-zinc-100 focus:outline-none"
            >
              <option value="en" className="bg-[#0D0B0E] text-white">English</option>
              <option value="hi" className="bg-[#0D0B0E] text-white">हिंदी</option>
              <option value="gu" className="bg-[#0D0B0E] text-white">ગુજરાતી</option>
            </select>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#141016] px-3 py-1.5 text-xs font-extrabold text-zinc-100">
            <Clock className="h-3.5 w-3.5 text-[#FF1E4D]" />
            <span>{formatTimer(seconds)}</span>
          </div>

          <button
            onClick={handleEndConsultation}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#FF4D6D]/40 bg-gradient-to-r from-[#DC143C] to-[#8B001C] px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_0_18px_rgba(220,20,60,0.45)] transition hover:from-[#FF1E4D] hover:to-[#DC143C]"
          >
            <PhoneOff className="h-3.5 w-3.5" /> End Consultation
          </button>
        </div>
      </div>

      {/* Main Single-Viewport Grid */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 xl:grid-cols-12">
        {/* LEFT 8 COLUMNS */}
        <div className="flex min-h-0 flex-col gap-3 xl:col-span-8">
          <div className="flex min-h-0 flex-1 flex-col justify-between rounded-3xl border border-[#DC143C]/30 bg-[#0D0B0E]/95 p-3.5 shadow-[0_14px_38px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 md:grid-cols-2">
              {/* Box 1: Dr. Jynex LiveAvatar Video / Fallback Physician Card */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DC143C]/45 bg-gradient-to-b from-[#180D13] via-[#0C090C] to-[#070709] p-3.5 shadow-[0_0_28px_rgba(220,20,60,0.16)]">
                <div className="relative z-10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/75 px-2.5 py-1 text-[11px] font-bold text-zinc-100 backdrop-blur">
                    <Stethoscope className="h-3.5 w-3.5 text-[#FF1E4D]" /> AI Physician (DR. JYNEX)
                  </span>
                  <span
                    className={`rounded-lg border px-2 py-0.5 text-[11px] font-bold backdrop-blur ${
                      voiceState === "SPEAKING"
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                        : "border-[#DC143C]/45 bg-[#DC143C]/20 text-[#FF4D6D]"
                    }`}
                  >
                    {avatarReady
                      ? voiceState === "SPEAKING"
                        ? "LiveAvatar Speaking..."
                        : "LiveAvatar Connected"
                      : voiceState === "SPEAKING"
                      ? "Speaking Live..."
                      : "Online • Ready"}
                  </span>
                </div>

                {/* LiveAvatar Video Element (visible when backend stream connects) */}
                <video
                  ref={avatarVideoRef}
                  autoPlay
                  playsInline
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                    avatarReady ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />

                {/* Fallback Pulsing AI Avatar when LiveAvatar session is offline */}
                {!avatarReady && (
                  <div className="relative z-10 mx-auto my-auto flex h-28 w-28 items-center justify-center">
                    {(voiceState === "SPEAKING" || voiceState === "PROCESSING") && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-[#DC143C]/30" />
                    )}
                    <div
                      className={`flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 bg-gradient-to-tr from-[#8B001C] via-[#DC143C] to-[#FF4D6D] text-white shadow-[0_0_30px_rgba(220,20,60,0.5)] transition-transform ${
                        voiceState === "SPEAKING" ? "scale-105 border-emerald-400" : "border-[#FF4D6D]/50"
                      }`}
                    >
                      <HeartPulse className="h-9 w-9" />
                      <span className="mt-0.5 text-[9px] font-extrabold tracking-wider uppercase">
                        JYNEX AI
                      </span>
                    </div>
                  </div>
                )}

                <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/10 bg-black/75 px-3 py-1.5 text-xs backdrop-blur">
                  <span className="flex items-center gap-2 font-bold text-zinc-100">
                    <span className="h-2 w-2 rounded-full bg-[#FF1E4D] animate-pulse" />
                    Dr. Jynex (Virtual MD)
                  </span>
                  <button
                    onClick={() => speakResponse(aiRecommendation)}
                    className="text-[11px] font-bold text-[#FF4D6D] hover:underline"
                  >
                    Replay Voice
                  </button>
                </div>
              </div>

              {/* Box 2: Patient Live Feed / Webcam */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DC143C]/30 bg-gradient-to-b from-[#120F14] to-[#070709] p-3.5 text-white">
                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-lg border border-white/10 bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 backdrop-blur">
                    Patient Feed
                  </span>
                  <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                    {camOn ? "Webcam Live" : "Audio Mode"}
                  </span>
                </div>

                {camOn ? (
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="relative z-10 mx-auto my-auto flex flex-col items-center">
                    <div
                      className={`flex h-24 w-24 items-center justify-center rounded-full border-4 bg-[#141016] transition ${
                        voiceState === "LISTENING"
                          ? "border-[#FF1E4D] shadow-[0_0_28px_rgba(220,20,60,0.5)]"
                          : "border-[#DC143C]/35"
                      }`}
                    >
                      <User className="h-10 w-10 text-rose-300" />
                    </div>
                    <p className="mt-1.5 text-[11px] text-zinc-400">
                      Turn on camera or upload photo below
                    </p>
                  </div>
                )}

                <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/10 bg-black/65 px-3 py-1.5 text-xs backdrop-blur">
                  <span className="flex items-center gap-2 font-bold text-zinc-100">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {user?.name || "Registered Patient"}
                  </span>
                  <span className="text-[11px] font-semibold text-[#FF4D6D]">
                    {voiceState === "LISTENING" ? "Listening..." : "VAD Ready"}
                  </span>
                </div>
              </div>
            </div>

            {/* Center Call Controls + Prominent 3D Voice Waveform */}
            <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-3">
              <button
                onClick={startListening}
                disabled={voiceState === "LISTENING" || voiceState === "PROCESSING"}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition ${
                  voiceState === "LISTENING"
                    ? "bg-[#FF1E4D] shadow-[0_0_24px_rgba(255,30,77,0.65)] animate-pulse"
                    : "border border-[#FF4D6D]/40 bg-gradient-to-r from-[#DC143C] to-[#8B001C] shadow-[0_0_20px_rgba(220,20,60,0.45)] hover:from-[#FF1E4D] hover:to-[#DC143C]"
                }`}
              >
                <Mic className="h-4 w-4" />
                {voiceState === "LISTENING" ? "Listening..." : "Speak Symptoms"}
              </button>

              <button
                onClick={() => {
                  const nextMute = !isMuted;
                  setIsMuted(nextMute);
                  if (nextMute && typeof window !== "undefined") window.speechSynthesis?.cancel();
                }}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                  isMuted
                    ? "border-[#DC143C] bg-[#DC143C]/25 text-[#FF4D6D]"
                    : "border-white/10 bg-[#151117] text-zinc-200 hover:border-[#DC143C]/45 hover:bg-[#1E141A]"
                }`}
                title="Mute / Unmute"
              >
                {isMuted ? <MicOff className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>

              <button
                onClick={toggleCamera}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                  camOn
                    ? "border-[#DC143C] bg-[#DC143C]/25 text-[#FF4D6D]"
                    : "border-white/10 bg-[#151117] text-zinc-200 hover:border-[#DC143C]/45 hover:bg-[#1E141A]"
                }`}
                title="Toggle Webcam"
              >
                {camOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
              </button>

              <VoiceActivityWave
                isActive={voiceState === "LISTENING" || voiceState === "SPEAKING"}
                volume={volume}
                mode={voiceState}
              />
            </div>
          </div>

          {/* Bottom Left Section: Live Symptom Tracker + Upload Report / Symptom Photo */}
          <div className="shrink-0 rounded-3xl border border-[#DC143C]/30 bg-[#0D0B0E]/95 p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-white">
                <CheckCircle2 className="h-4 w-4 text-[#FF1E4D]" />
                Clinical Intake & Visual Report Upload
              </span>
              <span className="rounded-lg border border-[#DC143C]/35 bg-[#DC143C]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#FF4D6D]">
                Jynex Multimodal Intake
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#141016] p-3">
                <p className="text-[10px] font-extrabold uppercase text-zinc-400">
                  Live Captured Speech
                </p>
                <p className="mt-1 text-xs font-semibold text-zinc-100 line-clamp-2">
                  &ldquo;{lastPatientSpeech}&rdquo;
                </p>
              </div>

              <div className="rounded-2xl border border-[#DC143C]/35 bg-[#190D12] p-3">
                <p className="flex items-center gap-1 text-[10px] font-extrabold uppercase text-[#FF4D6D]">
                  <ShieldAlert className="h-3.5 w-3.5" /> Dr. Jynex Prompt
                </p>
                <p className="mt-1 text-xs font-medium text-rose-100 line-clamp-2">
                  {aiRecommendation}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-dashed border-[#DC143C]/50 bg-[#120D11] p-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />

                {uploadedImage ? (
                  <div className="flex w-full items-center justify-between gap-2">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <img
                        src={uploadedImage.url}
                        alt="Uploaded symptom or report"
                        className="h-11 w-11 shrink-0 rounded-xl border border-[#DC143C]/45 object-cover"
                      />
                      <div className="overflow-hidden">
                        <p className="truncate text-xs font-bold text-white">
                          {uploadedImage.name}
                        </p>
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="text-[10px] font-bold text-[#FF4D6D] hover:underline"
                        >
                          Change Photo
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => setUploadedImage(null)}
                      className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-[#FF1E4D]"
                      title="Remove Photo"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex w-full items-center gap-2.5 text-left"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#DC143C] to-[#8B001C] text-white shadow-[0_0_16px_rgba(220,20,60,0.45)]">
                      <ImagePlus className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-white">
                        Upload Report / Photo
                      </p>
                      <p className="text-[10px] text-zinc-400">
                        Share lab report, rash, or infection image
                      </p>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT 4 COLUMNS */}
        <div className="flex min-h-0 flex-col rounded-3xl border border-[#DC143C]/30 bg-[#0D0B0E]/95 p-4 shadow-[0_14px_38px_rgba(0,0,0,0.85)] backdrop-blur-xl xl:col-span-4">
          <div className="mb-3 flex shrink-0 items-center justify-between border-b border-white/[0.08] pb-2.5">
            <h2 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-white">
              <Sparkles className="h-4 w-4 text-[#FF1E4D]" /> Live Consultation Transcript
            </h2>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
              Live Sync
            </span>
          </div>

          <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto pr-1">
            {transcript.map((item, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-3 text-xs leading-relaxed ${
                  item.role === "patient"
                    ? "bg-gradient-to-r from-[#DC143C] to-[#9E0B28] text-white shadow-[0_4px_16px_rgba(220,20,60,0.3)]"
                    : "border border-white/10 bg-[#151218] text-zinc-100"
                }`}
              >
                <div className="mb-1 flex items-center justify-between text-[10px] font-bold opacity-80">
                  <span>{item.role === "patient" ? user?.name || "Patient" : "Dr. Jynex AI"}</span>
                  <span suppressHydrationWarning>{item.time}</span>
                </div>
                {item.imageUrl && (
                  <div className="mb-2 overflow-hidden rounded-xl border border-white/20">
                    <img
                      src={item.imageUrl}
                      alt={item.imageName || "Patient upload"}
                      className="max-h-36 w-full object-cover"
                    />
                  </div>
                )}
                <p>{item.text}</p>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!textInput.trim()) return;
              processPatientMessage(textInput);
              setTextInput("");
            }}
            className="mt-3 flex shrink-0 items-center gap-2 border-t border-white/[0.08] pt-3"
          >
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#151117] text-[#FF4D6D] transition hover:border-[#DC143C]/45 hover:bg-[#1E141A]"
              title="Attach Report or Symptom Photo"
            >
              <FileImage className="h-4 w-4" />
            </button>
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Describe symptoms or attach photo..."
              className="flex-1 rounded-xl border border-white/10 bg-[#08070A] px-3 py-2 text-xs font-medium text-white placeholder-zinc-500 focus:border-[#DC143C] focus:outline-none"
            />
            <button
              type="submit"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FF4D6D]/40 bg-gradient-to-r from-[#DC143C] to-[#8B001C] text-white shadow-[0_0_16px_rgba(220,20,60,0.45)] transition hover:from-[#FF1E4D] hover:to-[#DC143C]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}