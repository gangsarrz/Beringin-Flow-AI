const SHORT_MONTHS_ID = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'Mei',
    'Jun',
    'Jul',
    'Agu',
    'Sep',
    'Okt',
    'Nov',
    'Des',
] as const;

/**
 * Mengambil string jam "HH:mm:ss" dari objek Date.
 */
export function formatTimeHHMMSS(date: Date = new Date()): string {
    return date.toTimeString().slice(0, 8);
}

/**
 * Mengambil string jam "HH:mm" dari objek Date.
 */
export function formatTimeHHMM(date: Date = new Date()): string {
    return date.toTimeString().slice(0, 5);
}

/**
 * Format live clock di top header: "19 Nov 2026 • 21:24:00".
 * Parameter dateLabel memungkinkan mode demo tetap menggunakan tanggal referensi "19 Nov 2026".
 */
export function formatLiveClock(
    date: Date = new Date(),
    dateLabel?: string
): string {
    const resolvedLabel = dateLabel ?? formatDateToShortID(date);
    return `${resolvedLabel} • ${formatTimeHHMMSS(date)}`;
}

/**
 * Mengubah Date menjadi format ringkas Indonesia, contoh: "19 Nov 2026".
 */
export function formatDateToShortID(date: Date): string {
    const day = date.getDate();
    const monthName = SHORT_MONTHS_ID[date.getMonth()] ?? '';
    const year = date.getFullYear();
    return `${day} ${monthName} ${year}`;
}

/**
 * Mengubah string tanggal ISO "YYYY-MM-DD" menjadi "DD Mon YYYY".
 * Jika input tidak valid, mengembalikan input asli.
 */
export function formatIsoDateShortID(isoDate: string): string {
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const year = Number(parts[0]);
    const monthIdx = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    const monthName = SHORT_MONTHS_ID[monthIdx];
    if (!Number.isFinite(year) || !Number.isFinite(day) || !monthName) {
        return isoDate;
    }
    return `${day} ${monthName} ${year}`;
}

/**
 * Mengubah string tanggal ISO "YYYY-MM-DD" menjadi "DD/MM/YYYY" (untuk nota/struk).
 */
export function formatIsoDateSlash(isoDate: string): string {
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const [year, month, day] = parts;
    if (!year || !month || !day) return isoDate;
    return `${day}/${month}/${year}`;
}

/**
 * Menghitung jam ambil default (+offset menit dari waktu sekarang, default 15 menit).
 */
export function getDefaultPickupTime(
    baseDate: Date = new Date(),
    offsetMinutes = 15
): string {
    const shifted = new Date(baseDate.getTime());
    shifted.setMinutes(shifted.getMinutes() + offsetMinutes);
    return formatTimeHHMM(shifted);
}