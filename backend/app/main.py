import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from app.llm_medical import generate_medical_response
from app.tts_router import synthesize_speech
from app.agora_service import generate_rtc_token

load_dotenv()

app = FastAPI(title="JYNEX Voice Health API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

sessions: dict[str, list[dict]] = {}

class VoiceChatRequest(BaseModel):
    session_id: str = "default"
    transcript: str

@app.get("/")
def health_check():
    return {"status": "ok", "service": "JYNEX Voice Health Backend"}

@app.get("/api/token")
def get_agora_token(channel: str = "jynex-health", uid: int = 1001):
    app_id = os.getenv("AGORA_APP_ID", "").strip()
    cert = os.getenv("AGORA_APP_CERTIFICATE", "").strip()
    if not app_id or not cert or "your_" in app_id:
        return {"status": "warning", "message": "API key not set", "token": None, "app_id": None}
    return generate_rtc_token(channel, uid)

@app.post("/api/chat/voice")
async def voice_chat(req: VoiceChatRequest):
    groq_key = os.getenv("GROQ_API_KEY", "").strip()
    if not groq_key or "your_" in groq_key:
        return {
            "reply_text": "API key not set. Please configure GROQ_API_KEY in backend/.env to enable live AI responses.",
            "language": "en",
            "tts_engine_used": "none",
            "audio_base64": None,
            "medicine_cards": [],
            "doctor_summary": None,
        }

    history = sessions.setdefault(req.session_id, [])
    llm_data = await generate_medical_response(req.transcript, history)
    history.append({"role": "user", "content": req.transcript})
    history.append({"role": "assistant", "content": llm_data["reply_text"]})

    tts_data = await synthesize_speech(llm_data["reply_text"], llm_data.get("language", "hi"))

    return {
        "reply_text": llm_data["reply_text"],
        "language": llm_data.get("language", "hi"),
        "tts_engine_used": tts_data["tts_engine_used"],
        "audio_base64": tts_data["audio_base64"],
        "medicine_cards": llm_data.get("medicine_cards", []),
        "doctor_summary": llm_data.get("doctor_summary"),
    }
