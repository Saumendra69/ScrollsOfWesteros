import os
import json
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from groq import Groq
from app.characters import CHARACTERS
from app.groq_service import get_character_reply

load_dotenv()

app = FastAPI(title="The Scrolls of Westeros API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
client = Groq(api_key=GROQ_API_KEY)

SAVE_DIR = Path(__file__).parent / "saves"
SAVE_DIR.mkdir(exist_ok=True)

class ChatRequest(BaseModel):
    character: str
    message: str
    history: list = []

class SaveRequest(BaseModel):
    save_name: str
    character: str
    history: list

@app.get("/characters")
def get_characters():
    frontend_characters = {}
    for name, data in CHARACTERS.items():
        frontend_characters[name] = {
            "description": data["description"],
            "portrait": data["portrait"],
            "house": data["house"],
            "location": data["location"],
            "mood": data["mood"],
            "quote": data["quote"],
        }
    return frontend_characters

@app.post("/chat")
def chat(req: ChatRequest):
    if req.character not in CHARACTERS:
        return {"error": "Invalid character"}

    reply = get_character_reply(client, req.character, req.history, req.message)
    return {"reply": reply}

@app.post("/save")
def save_chat(req: SaveRequest):
    filename = req.save_name.strip().replace(" ", "_") + ".json"
    path = SAVE_DIR / filename

    payload = {
        "character": req.character,
        "history": req.history
    }

    with open(path, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)

    return {"message": "Saved successfully", "file": filename}

@app.get("/saves")
def list_saves():
    saves = [f.name for f in SAVE_DIR.glob("*.json")]
    saves.sort(reverse=True)
    return {"saves": saves}

@app.get("/load/{save_name}")
def load_chat(save_name: str):
    path = SAVE_DIR / save_name
    if not path.exists():
        return {"error": "Save not found"}

    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)

    return data