import type { RoleOption, WaPresetScenario } from '@/types';

export const DEMO_REFERENCE_DATE = '2026-11-19';
export const DEMO_REFERENCE_DATE_LABEL = '19 Nov 2026';
export const DEMO_WEEK_START_DATE = '2026-11-13';

export const BRAND_ASSETS = {
    logoLogin: '/assets/brand/logo-login.webp',
    logoHeader: '/assets/brand/logo-header.webp',
} as const;

export const ROLE_OPTIONS: RoleOption[] = [
    {
        role: 'KASIR',
        title: 'Staf Kasir & Operasional',
        subtitle: 'Input WA (AI), Input On-Site, Revisi & Kasir',
        switcherLabel: 'Peran: Staf / Kasir',
        iconKey: 'calculator',
    },
    {
        role: 'DAPUR',
        title: 'Bagian Dapur / Produksi',
        subtitle: 'Antrean Real-Time, Akumulasi Tusuk & Status',
        switcherLabel: 'Peran: Bagian Dapur',
        iconKey: 'flame',
    },
    {
        role: 'PEMILIK',
        title: 'Pemilik Usaha (Bpk. Abdul Nasir)',
        subtitle: 'Rekap Harian, Pola Jam Sibuk & Monitoring',
        switcherLabel: 'Peran: Pemilik Usaha',
        iconKey: 'chart',
    },
];

export const WA_CHAT_PRESETS: WaPresetScenario[] = [
    {
        type: 'NEW',
        label: 'Baru (Bhs. Jawa)',
        message:
            'Mas, pesen sate ayam 120 tusuk karo lontong 30 ya, es teh e 5. Atas nama Pak Bambang, dijupuk jam 17:30 sore. Bumbu dipisah.',
    },
    {
        type: 'UPDATE',
        label: 'Revisi Jumlah/Jam',
        message:
            'Mas revisi pesenane Ibu Rina sing jam 5 sore mau, satene dadi 150 tusuk ya, lontong tetep 25.',
    },
    {
        type: 'CANCEL',
        label: 'Pembatalan',
        message:
            'Mas maaf pesenan atas nama Mbak Sari jam 17:30 dibatalke wae ya, acara kantor diundur.',
    },
];

export const QUICK_CUSTOMER_PRESETS = [
    { label: 'Meja 1', value: 'Meja 1' },
    { label: 'Meja 2', value: 'Meja 2' },
    { label: 'Meja 3', value: 'Meja 3' },
    { label: 'Meja 4', value: 'Meja 4' },
    { label: 'Takeaway', value: 'Takeaway (Bungkus)' },
] as const;

export const CASH_DENOMINATIONS = [
    1000, 2000, 5000, 10000, 20000, 50000, 100000,
] as const;

export const PAGE_SIZE_OPTIONS = [4, 5, 10, 20] as const;

export const DAILY_TREND_SLOTS = [
    { label: '11-14', min: '00:00', max: '14:59' },
    { label: '15-16', min: '15:00', max: '16:29' },
    { label: '16:30', min: '16:30', max: '16:59' },
    { label: '17:00', min: '17:00', max: '17:29' },
    { label: '17:30+', min: '17:30', max: '23:59' },
] as const;

export const WEEKLY_TREND_DAYS = [
    { label: '13 Nov', date: '2026-11-13' },
    { label: '15 Nov', date: '2026-11-15' },
    { label: '17 Nov', date: '2026-11-17' },
    { label: '18 Nov', date: '2026-11-18' },
    { label: '19 Nov', date: '2026-11-19' },
] as const;

export const MONTHLY_TREND_WEEKS = [
    { label: 'Pekan 1', min: '2026-11-01', max: '2026-11-07' },
    { label: 'Pekan 2', min: '2026-11-08', max: '2026-11-14' },
    { label: 'Pekan 3', min: '2026-11-15', max: '2026-11-21' },
    { label: 'Pekan 4', min: '2026-11-22', max: '2026-11-30' },
] as const;

export const PEAK_HOUR_INSIGHTS = [
    { label: '11.00 - 14.00 (Siang)', percentage: 30 },
    { label: '16.30 - 18.30 (Jam Puncak)', percentage: 55 },
    { label: '18.30 - 21.00 (Malam)', percentage: 15 },
] as const;