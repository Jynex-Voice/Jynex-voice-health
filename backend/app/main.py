import os
import httpx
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
    transcript: str | None = None
    text: str | None = None
    language: str | None = None
    history: list[dict] | None = None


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


@app.post("/api/avatar/session")
async def create_avatar_session():
    heygen_key = os.getenv("HEYGEN_API_KEY", "").strip()
    if not heygen_key or "your_" in heygen_key:
        return {"status": "warning", "message": "API key not set", "session_token": None}

    async with httpx.AsyncClient(timeout=15.0) as client:
        resp = await client.post(
            "https://api.heygen.com/v1/streaming.create_token",
            headers={"x-api-key": heygen_key, "Content-Type": "application/json"},
        )
        data = resp.json()
        token = (data.get("data") or {}).get("token")
        return {"status": "ok", "session_token": token, "data": data.get("data")}


@app.post("/api/chat/voice")
async def voice_chat(req: VoiceChatRequest):
    user_text = (req.text or req.transcript or "").strip()
    groq_key = os.getenv("GROQ_API_KEY", "").strip()
    if not groq_key or "your_" in groq_key:
        return {
            "reply_text": "API key not set. Please configure GROQ_API_KEY in backend/.env to enable live AI responses.",
            "language": req.language or "en",
            "tts_engine_used": "none",
            "audio_base64": None,
            "medicine_cards": [],
            "doctor_summary": None,
        }

    history = req.history if req.history is not None else sessions.setdefault(req.session_id, [])
    llm_data = await generate_medical_response(user_text, history)
    history.append({"role": "user", "content": user_text})
    history.append({"role": "assistant", "content": llm_data["reply_text"]})

    tts_data = await synthesize_speech(llm_data["reply_text"], llm_data.get("language", req.language or "hi"))

    return {
        "reply_text": llm_data["reply_text"],
        "language": llm_data.get("language", req.language or "hi"),
        "tts_engine_used": tts_data["tts_engine_used"],
        "audio_base64": tts_data["audio_base64"],
        "medicine_cards": llm_data.get("medicine_cards", []),
        "doctor_summary": llm_data.get("doctor_summary"),
    }