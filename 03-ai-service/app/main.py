from fastapi import FastAPI, HTTPException
from app.schemas import ParseRequest, ParseResponse
from app.classifier import predict_intent
from app.extractor import extract_order_with_gemini

app = FastAPI(
    title="Sate Beringin Pak Mail — AI Service",
    version="1.0.0",
    description="Unified Intent Classification (LinearSVC) & GenAI Extraction (Gemini API)"
)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "backend-ai"}

@app.post("/api/ai/v1/parse-whatsapp", response_model=ParseResponse)
def parse_whatsapp(payload: ParseRequest):
    intent = predict_intent(payload.sanitized_text)

    # Jika non_pesanan, langsung stop tanpa memanggil Gemini API (hemat kuota!)
    if intent == "non_pesanan":
        return ParseResponse(
            intent=intent,
            should_extract=False,
            extracted_data=None,
            missing_fields=[],
            warning_message="Pesan terdeteksi sebagai non-pesanan. Tidak perlu ekstraksi."
        )

    try:
        extracted = extract_order_with_gemini(payload.sanitized_text)
    except Exception as e:
        raise HTTPException(
            status_code=503,
            detail=f"Layanan Gemini API sedang sibuk/limit: {str(e)}"
        )

    missing = []
    if not extracted.sate_qty and not extracted.lontong_qty and intent == "pesanan_baru":
        missing.append("sate_qty / lontong_qty")
    if not extracted.pickup_time and intent != "batal":
        missing.append("pickup_time")

    warning = f"Mohon lengkapi manual: {', '.join(missing)}" if missing else None

    return ParseResponse(
        intent=intent,
        should_extract=True,
        extracted_data=extracted,
        missing_fields=missing,
        warning_message=warning
    )