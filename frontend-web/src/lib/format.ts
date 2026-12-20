const WIB_TIMEZONE = "Asia/Jakarta";

export function formatRupiah(amount: number): string {
    const safeValue = Number.isFinite(amount) ? amount : 0;
    return `Rp ${Math.round(safeValue).toLocaleString("id-ID")}`;
}

export function formatThousands(value: string | number | null | undefined): string {
    const digits = String(value ?? "").replace(/\D/g, "");
    if (!digits) return "";
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function parseThousands(formatted: string): number {
    const digits = String(formatted ?? "").replace(/\D/g, "");
    return digits ? Number.parseInt(digits, 10) : 0;
}

export function formatPaymentMethod(method: string | null | undefined): string {
    return method || "-";
}

export function formatDateWib(value: string | Date): string {
    const date = typeof value === "string" ? new Date(value) : value;
    if (Number.isNaN(date.getTime())) return "-";

    return new Intl.DateTimeFormat("id-ID", {
        timeZone: WIB_TIMEZONE,
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(date);
}

export function formatTimeWib(value: string | Date, withSeconds = false): string {
    const date = typeof value === "string" ? new Date(value) : value;
    if (Number.isNaN(date.getTime())) return "--:--";

    return new Intl.DateTimeFormat("id-ID", {
        timeZone: WIB_TIMEZONE,
        hour: "2-digit",
        minute: "2-digit",
        second: withSeconds ? "2-digit" : undefined,
        hour12: false,
    })
        .format(date)
        .replace(/\./g, ":");
}

/** Menghasilkan kunci tanggal YYYY-MM-DD sesuai WIB tanpa rawan geser hari karena UTC */
export function getTodayDateKeyWib(date: Date = new Date()): string {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: WIB_TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(date);
}