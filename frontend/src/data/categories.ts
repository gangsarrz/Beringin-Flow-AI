import type { Category, CategoryColorStyleMap, IconLibrary } from '@/types';

export const ICON_LIBRARY: IconLibrary = {
    skewer: {
        label: 'Tusuk Sate',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 20L20 4M7 13l4 4M10 10l4 4M13 7l4 4"/></svg>`,
    },
    flame: {
        label: 'Bakar / Api',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/></svg>`,
    },
    box: {
        label: 'Lontong / Paket',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`,
    },
    cup: {
        label: 'Gelas Minum',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 2h8l-1 18a2 2 0 01-2 2h-2a2 2 0 01-2-2L8 2zm-1 5h10"/></svg>`,
    },
    coffee: {
        label: 'Cangkir Hangat',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zm4-4v2m4-2v2m4-2v2"/></svg>`,
    },
    snack: {
        label: 'Snack / Camilan',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>`,
    },
    bowl: {
        label: 'Mangkuk / Kuah',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 11h16a1 1 0 011 1v.5a7.5 7.5 0 01-15 0V12a1 1 0 011-1zm4 8h8"/></svg>`,
    },
    bag: {
        label: 'Bungkus / Takeaway',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>`,
    },
    utensils: {
        label: 'Alat Makan',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2M7 2v20M21 15V2v0a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>`,
    },
    tag: {
        label: 'Promo / Paket',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>`,
    },
    leaf: {
        label: 'Sayur / Acar',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10zM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    },
    star: {
        label: 'Favorit / Spesial',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`,
    },
};

export const COLOR_STYLES: CategoryColorStyleMap = {
    amber: {
        boxClass: 'bg-amber-50 text-amber-700 border-amber-200',
        badgeClass: 'bg-amber-50/70 text-amber-800 border-amber-200',
    },
    emerald: {
        boxClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        badgeClass: 'bg-emerald-50/70 text-emerald-800 border-emerald-200',
    },
    sky: {
        boxClass: 'bg-sky-50 text-sky-700 border-sky-200',
        badgeClass: 'bg-sky-50/70 text-sky-800 border-sky-200',
    },
    violet: {
        boxClass: 'bg-violet-50 text-violet-700 border-violet-200',
        badgeClass: 'bg-violet-50/70 text-violet-800 border-violet-200',
    },
    rose: {
        boxClass: 'bg-rose-50 text-rose-700 border-rose-200',
        badgeClass: 'bg-rose-50/70 text-rose-800 border-rose-200',
    },
    zinc: {
        boxClass: 'bg-cultured text-spanish-strong border-paper',
        badgeClass: 'bg-cultured text-raisin border-paper',
    },
};

export const INITIAL_CATEGORIES: Category[] = [
    { id: 'CAT-01', name: 'Makanan Utama', icon: 'skewer', color: 'amber' },
    { id: 'CAT-02', name: 'Pelengkap', icon: 'box', color: 'emerald' },
    { id: 'CAT-03', name: 'Minuman', icon: 'cup', color: 'sky' },
    { id: 'CAT-04', name: 'Snack', icon: 'snack', color: 'violet' },
];