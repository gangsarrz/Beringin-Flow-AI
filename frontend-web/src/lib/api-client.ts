import axios, { type AxiosError } from "axios";
import { APP_ROUTES } from "@/lib/constants";

/** Standar envelope response dari backend-web/src/controllers */
export interface ApiResponse<T> {
    data: T;
    message?: string;
}

interface BackendErrorPayload {
    message?: string;
    code?: string;
    details?: unknown;
}

export class ApiError extends Error {
    readonly status: number;
    readonly code: string;
    readonly details?: unknown;

    constructor(status: number, message: string, code = "API_ERROR", details?: unknown) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.code = code;
        this.details = details;
    }
}

function buildApiBaseUrl(): string {
    const raw = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000").replace(/\/+$/, "");
    return raw.endsWith("/api/v1") ? raw : `${raw}/api/v1`;
}

export const apiClient = axios.create({
    baseURL: buildApiBaseUrl(),
    timeout: 15_000,
    withCredentials: true, // Kirim HttpOnly cookie ke backend-web (selaras dengan CORS)
    headers: {
        "Content-Type": "application/json",
    },
});

apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<BackendErrorPayload>) => {
        const status = error.response?.status ?? 0;
        const payload = error.response?.data;

        // Jika sesi habis di luar halaman login, arahkan kembali ke /login
        if (
            status === 401 &&
            typeof window !== "undefined" &&
            !window.location.pathname.startsWith(APP_ROUTES.LOGIN)
        ) {
            window.location.assign(APP_ROUTES.LOGIN);
        }

        const fallbackMessage =
            status === 0
                ? "Tidak dapat terhubung ke server. Periksa koneksi jaringan."
                : "Terjadi kesalahan saat memproses permintaan.";

        return Promise.reject(
            new ApiError(
                status,
                payload?.message ?? fallbackMessage,
                payload?.code ?? "API_ERROR",
                payload?.details,
            ),
        );
    },
);