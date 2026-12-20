import type { DeliveryType } from "@/types/order";

export type WaIntent = "BARU" | "UBAH" | "BATAL" | "NON_PESANAN";

export interface ParsedOrderItem {
    menuId: string | null;
    rawName: string;
    qty: number;
    confidence: number;
}

/**
 * Kontrak hasil ekstraksi PII-safe dari backend-ai (FastAPI).
 * Sengaja tidak memuat nama pelanggan atau nomor telepon.
 */
export interface WaParseResult {
    intent: WaIntent;
    intentConfidence: number;
    pickupTime: string | null;
    deliveryType: DeliveryType | null;
    items: ParsedOrderItem[];
    notes: string | null;
    shortCircuited: boolean; // true jika intent === "NON_PESANAN" (Gemini tidak dipanggil)
}

export interface WaParseResponse {
    result: WaParseResult;
    processingTimeMs: number;
}