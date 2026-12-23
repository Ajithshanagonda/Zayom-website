"""
ZAYOM DD AI Agent — Local Ollama FastAPI Bridge (ollama_agent.py)
Run this file locally so your live zayom.in website's DD AI Assistant talks to Ollama in real time.

Install:
  pip install fastapi uvicorn requests pydantic

Run:
  ollama pull llama3.2
  python ollama_agent.py
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI(title="ZAYOM DD AI Agent (Ollama Bridge)")

# Allow calls from zayom.in, localhost, or GitHub Pages
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"

class ChatRequest(BaseModel):
    message: str
    model: str = "llama3.2"
    provider: str = "ollama"
    agent_name: str = "DD"

@app.get("/")
def health():
    return {"status": "ok", "agent": "DD", "provider": "ollama"}

@app.post("/chat")
def chat_with_dd(req: ChatRequest):
    system_prompt = (
        f"You are {req.agent_name}, the official AI Mentor & Support Agent for ZAYOM (zayom.in), "
        "whose tagline is 'LEARN. INNOVATE. EVOLVE.'. Help students with AI, Python, FastAPI, Cloud, "
        "course enrollment, coupons, career guidance, and support tickets concisely and clearly."
    )
    payload = {
        "model": req.model,
        "prompt": f"{system_prompt}\n\nUser: {req.message}\n{req.agent_name}:",
        "stream": False
    }
    try:
        resp = requests.post(OLLAMA_URL, json=payload, timeout=90)
        resp.raise_for_status()
        data = resp.json()
        return {"reply": data.get("response", "").strip(), "model": req.model}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ollama connection error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
