import type { AiResult } from "../types";
import { analyzeText } from "./mock";

/**
 * Titik masuk AI untuk seluruh UI. Saat ini memakai MOCK lokal.
 * Saat integrasi dengan layanan AI tim: ganti isi fungsi ini dengan fetch ke route server
 * (mis. /api/ai/analyze -> AI_SERVICE_URL) dan pertahankan fallback input manual bila gagal.
 * Lihat docs/integrasi.md. Hanya TEKS pesan yang boleh dikirim (tanpa nama/nomor/alamat).
 */
export async function analyze(text: string): Promise<AiResult> {
  await new Promise((r) => setTimeout(r, 600)); // simulasi latensi jaringan
  return analyzeText(text);
}

export const AI_MODE: "mock" | "layanan" = "mock";
