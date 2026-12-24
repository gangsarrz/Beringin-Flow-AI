import { AppError } from "../utils/errors";

export interface AiParseResponse {
  intent: string;
  should_extract: boolean;
  extracted_data: {
    sate_qty: number | null;
    lontong_qty: number | null;
    addons: Array<{ name: string; qty: number }>;
    pickup_time: string | null;
    notes: string | null;
  } | null;
  missing_fields: string[];
  warning_message: string | null;
}

export async function parseWhatsappWithAi(
  sanitizedText: string,
): Promise<AiParseResponse> {
  const baseUrl = (process.env.AI_SERVICE_URL ?? "http://localhost:8001").replace(
    /\/+$/,
    "",
  );
  const timeoutMs = Number(process.env.SERVICE_REQUEST_TIMEOUT_MS ?? 5000);

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/ai/v1/parse-whatsapp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sanitized_text: sanitizedText }),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    const reason = err instanceof Error ? err.message : "Koneksi gagal";
    throw new AppError(
      `Layanan AI tidak dapat dihubungi (${reason})`,
      503,
      "AI_SERVICE_UNAVAILABLE",
    );
  }

  const data = (await response.json().catch(() => null)) as
    | (AiParseResponse & { detail?: string })
    | null;

  if (!response.ok || !data) {
    throw new AppError(
      data?.detail ?? `Layanan AI mengembalikan status ${response.status}`,
      response.status >= 500 ? 503 : response.status,
      "AI_SERVICE_ERROR",
    );
  }

  return data;
}
