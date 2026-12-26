import type { CashCalcMode } from '@/types';

/**
 * Memformat angka menjadi string mata uang Rupiah lokal Indonesia.
 * Contoh: 206000 -> "Rp 206.000"
 */
export function formatRupiah(num: number | string | null | undefined): string {
    const safeNumber = Number(num) || 0;
    return `Rp ${safeNumber.toLocaleString('id-ID')}`;
}

/**
 * Memformat digit menjadi string bertitik ribuan (tanpa prefix Rp).
 * Contoh: "50000" -> "50.000"
 */
export function formatThousands(val: number | string | null | undefined): string {
    const digits = String(val ?? '').replace(/\D/g, '');
    if (!digits) return '';
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Mengembalikan angka integer murni dari string input bertitik ribuan.
 * Contoh: "50.000" -> 50000
 */
export function parseThousands(str: string | null | undefined): number {
    const digits = String(str ?? '').replace(/\D/g, '');
    return digits ? parseInt(digits, 10) : 0;
}

/**
 * Menghitung nominal baru setelah menekan tombol denominasi cepat (+ / −).
 */
export function applyCashDenomination(
    currentValue: number,
    amount: number,
    mode: CashCalcMode
): number {
    return mode === 'ADD'
        ? currentValue + amount
        : Math.max(0, currentValue - amount);
}

/**
 * Menghitung uang kembalian (tidak pernah negatif).
 */
export function calculateChangeAmount(received: number, total: number): number {
    return Math.max(0, received - total);
}