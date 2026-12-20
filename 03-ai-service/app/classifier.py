import re
import joblib
import __main__

kamus_normalisasi = {
    "pesen": "pesan", "pesenan": "pesanan", "dijupuk": "diambil", "jpuk": "ambil",
    "jupuk": "ambil", "nggih": "", "mawon": "saja", "wae": "saja", "dadi": "jadi",
    "dadine": "jadinya", "dados": "jadi", "karo": "dan", "kanggo": "untuk",
    "kagem": "untuk", "awan": "siang", "bengi": "malam", "esuk": "pagi",
    "mboten": "tidak", "gak": "tidak", "ga": "tidak", "sios": "jadi",
    "tsuk": "tusuk", "bks": "bungkus", "sb": "sate besar", "sk": "sate kecil"
}

def bersihkan_teks(teks):
    teks = str(teks).lower()
    teks = re.sub(r"[^a-z0-9\s\.:]", " ", teks)
    kata = [kamus_normalisasi.get(k, k) for k in teks.split()]
    return " ".join(kata).strip()

# Daftarkan ke __main__ agar joblib.load() bisa menemukan preprocessor
__main__.bersihkan_teks = bersihkan_teks

model = joblib.load("models/best_intent_model.joblib")

def predict_intent(text: str) -> str:
    return str(model.predict([text])[0])