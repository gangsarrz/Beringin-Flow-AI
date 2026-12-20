export function formatRupiah(num: number | string | null | undefined): string {
    return "Rp " + (Number(num) || 0).toLocaleString("id-ID");
}

export function formatThousands(val: number | string | null | undefined): string {
    const digits = String(val ?? "").replace(/\D/g, "");
    if (!digits) return "";
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function parseThousands(str: number | string | null | undefined): number {
    const digits = String(str ?? "").replace(/\D/g, "");
    return digits ? parseInt(digits, 10) : 0;
}