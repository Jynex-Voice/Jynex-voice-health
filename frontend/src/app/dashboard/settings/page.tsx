"use client";

import React, { useState } from "react";
import {
  Volume2,
  Globe,
  Shield,
  Bell,
  Trash2,
  Save,
  CheckCircle2,
} from "lucide-react";

export default function SettingsPage() {
  const [voiceSpeed, setVoiceSpeed] = useState("1.0x");
  const [preferredLang, setPreferredLang] = useState("English");
  const [autoSaveTranscript, setAutoSaveTranscript] = useState(true);
  const [followUpAlerts, setFollowUpAlerts] = useState(true);
  const [saved, setSaved] = useState(false);
  const [cleared, setCleared] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem(
      "jynex_settings",
      JSON.stringify({
        voiceSpeed,
        preferredLang,
        autoSaveTranscript,
        followUpAlerts,
      })
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleClearLocalData = () => {
    localStorage.removeItem("jynex_health_profile");
    localStorage.removeItem("jynex_settings");
    setCleared(true);
    setTimeout(() => setCleared(false), 2500);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-2 text-white">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          Clinic & Voice Settings
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Configure Dr. Jynex voice synthesis, default consultation language, and local privacy controls
        </p>
      </div>

      <form
        onSubmit={handleSaveSettings}
        className="rounded-3xl border border-[#DC143C]/35 bg-[#0D0B0E]/95 p-6 sm:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.85)] space-y-6"
      >
        {/* Voice & Language Preferences */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-zinc-200 mb-2">
              <Globe className="h-4 w-4 text-[#FF4D6D]" />
              <span>Default Consultation Language</span>
            </label>
            <select
              value={preferredLang}
              onChange={(e) => setPreferredLang(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white focus:border-[#DC143C] focus:outline-none cursor-pointer"
            >
              <option value="English">English (Dr. Jynex)</option>
              <option value="Hindi">हिन्दी (Hindi)</option>
              <option value="Gujarati">ગુજરાતી (Gujarati)</option>
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-xs font-bold text-zinc-200 mb-2">
              <Volume2 className="h-4 w-4 text-[#FF4D6D]" />
              <span>AI Voice Response Pace</span>
            </label>
            <select
              value={voiceSpeed}
              onChange={(e) => setVoiceSpeed(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#08070A] px-4 py-3 text-sm text-white focus:border-[#DC143C] focus:outline-none cursor-pointer"
            >
              <option value="0.9x">0.9x — Calm & Detailed</option>
              <option value="1.0x">1.0x — Natural Standard</option>
              <option value="1.15x">1.15x — Crisp & Concise</option>
            </select>
          </div>
        </div>

        {/* Toggle Switches */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-[#130F15] p-4">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-[#FF4D6D] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-white">
                  Auto-Save Intake Summaries
                </div>
                <div className="text-xs text-zinc-400">
                  Store structured consultation notes locally in your Health Records vault
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={autoSaveTranscript}
              onChange={(e) => setAutoSaveTranscript(e.target.checked)}
              className="h-5 w-5 accent-[#DC143C] cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-[#130F15] p-4">
            <div className="flex items-start gap-3">
              <Bell className="h-5 w-5 text-[#FF4D6D] shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-bold text-white">
                  Hydration & Follow-Up Reminders
                </div>
                <div className="text-xs text-zinc-400">
                  Show wellness check-in badges inside your top notification bar
                </div>
              </div>
            </div>
            <input
              type="checkbox"
              checked={followUpAlerts}
              onChange={(e) => setFollowUpAlerts(e.target.checked)}
              className="h-5 w-5 accent-[#DC143C] cursor-pointer"
            />
          </div>
        </div>

        {/* Danger Zone + Save Button */}
        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleClearLocalData}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DC143C]/35 bg-[#1B0D13] hover:bg-[#29111B] px-4 py-2.5 text-xs font-bold text-[#FF4D6D] transition cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
            <span>
              {cleared ? "Local Session Cleared" : "Clear Local Session Cache"}
            </span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl border border-[#FF4D6D]/40 bg-gradient-to-r from-[#DC143C] via-[#B80D2F] to-[#8B001C] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(220,20,60,0.45)] hover:from-[#FF1E4D] hover:to-[#DC143C] transition cursor-pointer"
          >
            {saved ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span>Preferences Saved</span>
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                <span>Save Preferences</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}