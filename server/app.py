from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI
from pypdf import PdfReader
from fastapi.responses import HTMLResponse, StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
import os

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # للتجربة فقط
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Me:
    def __init__(self):
        self.openai = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        self.name = "Mohamed Abd-Elwahab"

        self.linkedin = ""
        try:
            reader = PdfReader("me/linkedin.pdf")
            for page in reader.pages:
                text = page.extract_text()
                if text:
                    self.linkedin += text
        except Exception:
            self.linkedin = ""

        try:
            with open("me/summary.txt", "r", encoding="utf-8") as f:
                self.summary = f.read()
        except Exception:
            self.summary = ""

    def system_prompt(self):
        return f"""
You are acting as {self.name}.

Summary:
{self.summary}

LinkedIn:
{self.linkedin}
"""

    def chat(self, message, history):
        messages = [{"role": "system", "content": self.system_prompt()}]

        for item in (history or []):
            role = item.get("role")
            content = item.get("content")
            if role in ["user", "assistant", "system"] and content:
                messages.append({"role": role, "content": content})

        messages.append({"role": "user", "content": message})

        response = self.openai.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages
        )
        return response.choices[0].message.content

me = Me()

class ChatRequest(BaseModel):
    message: str
    history: list = []

@app.get("/", response_class=HTMLResponse)
def home():
    return "<h2>AI Assistant API is running</h2>"

@app.post("/chat")
def chat(req: ChatRequest):
    reply = me.chat(req.message, req.history)
    return {"reply": reply}

@app.post("/chat-stream")
def chat_stream(req: ChatRequest):
    def generate():
        messages = [{"role": "system", "content": me.system_prompt()}]

        for item in (req.history or []):
            role = item.get("role")
            content = item.get("content")
            if role in ["user", "assistant", "system"] and content:
                messages.append({"role": role, "content": content})

        messages.append({"role": "user", "content": req.message})

        stream = me.openai.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages,
            stream=True
        )

        for chunk in stream:
            content = chunk.choices[0].delta.content
            if content:
                yield content

    return StreamingResponse(generate(), media_type="text/plain; charset=utf-8")