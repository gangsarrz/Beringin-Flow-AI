import os
from dotenv import load_dotenv
from google import genai
from google.genai import types
from app.schemas import ExtractedOrder

load_dotenv()
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def extract_order_with_gemini(text: str) -> ExtractedOrder:
    prompt = f"""
    Kamu adalah asisten ekstraksi pesanan untuk warung "Sate Beringin Pak Mail" di Salatiga.
    Teks bisa berbahasa Indonesia, Jawa, atau singkatan (misal: sb=sate besar, sk=sate kecil, tsuk=tusuk, bks=bungkus).
    Ekstrak informasi pesanan berikut ke JSON terstruktur sesuai schema.
    Jika ada informasi yang tidak disebutkan, isi 0 untuk jumlah atau null untuk string.

    Teks pesanan:
    "{text}"
    """

    response = client.models.generate_content(
        model="gemini-3.5-flash-lite",
        contents=prompt,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=ExtractedOrder,
            temperature=0.0,
        ),
    )
    return ExtractedOrder.model_validate_json(response.text)