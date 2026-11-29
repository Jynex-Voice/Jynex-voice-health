const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

export const voiceService = {
  async createAvatarSession() {
    const res = await fetch(`${API_BASE}/api/avatar/session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error("Failed to get LiveAvatar session token");
    return res.json();
  },

  async sendTranscript(transcript: string, language: string, history: any[] = []) {
    try {
      const res = await fetch(`${API_BASE}/api/chat/voice`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: transcript,
          language,
          history,
        }),
      });
      if (!res.ok) throw new Error("Voice API error");
      return await res.json();
    } catch {
      return {
        reply_text:
          language === "hi"
            ? "मैं आपकी बात समझ रहा हूँ। कृपया बताएं यह समस्या कब से है?"
            : language === "gu"
            ? "હું તમારી વાત સમજું છું. કૃપા કરીને જણાવો આ તકલીફ ક્યારથી છે?"
            : "I understand. Could you tell me how long you have had these symptoms?",
        audio_base64: undefined,
      };
    }
  },

  async connectAgora(_channel: string, _onSpeaking?: (speaking: boolean) => void) {
    return true;
  },

  async disconnect() {
    return true;
  },
};