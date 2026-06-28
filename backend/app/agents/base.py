import os
from langchain_google_genai import ChatGoogleGenerativeAI
from app.config import GOOGLE_API_KEY

def get_llm():
    if GOOGLE_API_KEY and GOOGLE_API_KEY != "your_gemini_api_key_here":
        try:
            return ChatGoogleGenerativeAI(
                model="gemini-1.5-flash",
                google_api_key=GOOGLE_API_KEY,
                temperature=0.2
            )
        except Exception:
            return None
    return None
