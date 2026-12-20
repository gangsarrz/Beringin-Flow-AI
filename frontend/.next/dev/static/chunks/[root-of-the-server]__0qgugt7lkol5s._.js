(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/frontend/src/components/ui/ToastContainer.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ToastContainer",
    ()=>ToastContainer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$store$2f$AppStoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/store/AppStoreContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function ToastContainer() {
    _s();
    const { toasts, dismissToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$store$2f$AppStoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppStore"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "toast-container",
        "aria-live": "polite",
        "aria-relevant": "additions",
        className: "pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0",
        children: toasts.map((toast)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-auto flex items-center justify-between gap-3 rounded-lg border border-border bg-raisin px-4 py-3 text-xs font-medium text-cultured shadow-lg",
                role: "status",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: toast.message
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/components/ui/ToastContainer.tsx",
                        lineNumber: 21,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "Tutup notifikasi",
                        onClick: ()=>dismissToast(toast.id),
                        className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-cultured/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            className: "h-3.5 w-3.5",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            viewBox: "0 0 24 24",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                d: "M6 6l12 12M18 6L6 18"
                            }, void 0, false, {
                                fileName: "[project]/frontend/src/components/ui/ToastContainer.tsx",
                                lineNumber: 36,
                                columnNumber: 29
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontend/src/components/ui/ToastContainer.tsx",
                            lineNumber: 28,
                            columnNumber: 25
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/src/components/ui/ToastContainer.tsx",
                        lineNumber: 22,
                        columnNumber: 21
                    }, this)
                ]
            }, toast.id, true, {
                fileName: "[project]/frontend/src/components/ui/ToastContainer.tsx",
                lineNumber: 16,
                columnNumber: 17
            }, this))
    }, void 0, false, {
        fileName: "[project]/frontend/src/components/ui/ToastContainer.tsx",
        lineNumber: 9,
        columnNumber: 9
    }, this);
}
_s(ToastContainer, "+BCFtYDSKSBYfLYdBJ0SIdHbMtk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$store$2f$AppStoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppStore"]
    ];
});
_c = ToastContainer;
var _c;
__turbopack_context__.k.register(_c, "ToastContainer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/data/categories.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "COLOR_STYLES",
    ()=>COLOR_STYLES,
    "ICON_LIBRARY",
    ()=>ICON_LIBRARY,
    "INITIAL_CATEGORIES",
    ()=>INITIAL_CATEGORIES
]);
const ICON_LIBRARY = {
    skewer: {
        label: 'Tusuk Sate',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 20L20 4M7 13l4 4M10 10l4 4M13 7l4 4"/></svg>`
    },
    flame: {
        label: 'Bakar / Api',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/></svg>`
    },
    box: {
        label: 'Lontong / Paket',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>`
    },
    cup: {
        label: 'Gelas Minum',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 2h8l-1 18a2 2 0 01-2 2h-2a2 2 0 01-2-2L8 2zm-1 5h10"/></svg>`
    },
    coffee: {
        label: 'Cangkir Hangat',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M18 8h1a4 4 0 010 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8zm4-4v2m4-2v2m4-2v2"/></svg>`
    },
    snack: {
        label: 'Snack / Camilan',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>`
    },
    bowl: {
        label: 'Mangkuk / Kuah',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 11h16a1 1 0 011 1v.5a7.5 7.5 0 01-15 0V12a1 1 0 011-1zm4 8h8"/></svg>`
    },
    bag: {
        label: 'Bungkus / Takeaway',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>`
    },
    utensils: {
        label: 'Alat Makan',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2M7 2v20M21 15V2v0a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>`
    },
    tag: {
        label: 'Promo / Paket',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>`
    },
    leaf: {
        label: 'Sayur / Acar',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 20A7 7 0 019.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10zM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
    },
    star: {
        label: 'Favorit / Spesial',
        svg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>`
    }
};
const COLOR_STYLES = {
    amber: {
        boxClass: 'bg-amber-50 text-amber-700 border-amber-200',
        badgeClass: 'bg-amber-50/70 text-amber-800 border-amber-200'
    },
    emerald: {
        boxClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        badgeClass: 'bg-emerald-50/70 text-emerald-800 border-emerald-200'
    },
    sky: {
        boxClass: 'bg-sky-50 text-sky-700 border-sky-200',
        badgeClass: 'bg-sky-50/70 text-sky-800 border-sky-200'
    },
    violet: {
        boxClass: 'bg-violet-50 text-violet-700 border-violet-200',
        badgeClass: 'bg-violet-50/70 text-violet-800 border-violet-200'
    },
    rose: {
        boxClass: 'bg-rose-50 text-rose-700 border-rose-200',
        badgeClass: 'bg-rose-50/70 text-rose-800 border-rose-200'
    },
    zinc: {
        boxClass: 'bg-cultured text-spanish-strong border-paper',
        badgeClass: 'bg-cultured text-raisin border-paper'
    }
};
const INITIAL_CATEGORIES = [
    {
        id: 'CAT-01',
        name: 'Makanan Utama',
        icon: 'skewer',
        color: 'amber'
    },
    {
        id: 'CAT-02',
        name: 'Pelengkap',
        icon: 'box',
        color: 'emerald'
    },
    {
        id: 'CAT-03',
        name: 'Minuman',
        icon: 'cup',
        color: 'sky'
    },
    {
        id: 'CAT-04',
        name: 'Snack',
        icon: 'snack',
        color: 'violet'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/data/index.ts [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$categories$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/categories.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/menu.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$presets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/presets.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/receipt.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/orders.ts [app-client] (ecmascript)");
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/data/menu.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_ADDON_MENU_ID",
    ()=>DEFAULT_ADDON_MENU_ID,
    "DEFAULT_LONTONG_UNIT_PRICE",
    ()=>DEFAULT_LONTONG_UNIT_PRICE,
    "DEFAULT_SATE_UNIT_PRICE",
    ()=>DEFAULT_SATE_UNIT_PRICE,
    "INITIAL_MENU_ITEMS",
    ()=>INITIAL_MENU_ITEMS,
    "LEGACY_MENU_IDS",
    ()=>LEGACY_MENU_IDS,
    "LEGACY_MENU_ID_SET",
    ()=>LEGACY_MENU_ID_SET
]);
const DEFAULT_SATE_UNIT_PRICE = 2500;
const DEFAULT_LONTONG_UNIT_PRICE = 3000;
const DEFAULT_ADDON_MENU_ID = 'MNU-13';
const LEGACY_MENU_IDS = [
    'MNU-01',
    'MNU-02',
    'MNU-03',
    'MNU-04',
    'MNU-05',
    'MNU-06'
];
const LEGACY_MENU_ID_SET = new Set(LEGACY_MENU_IDS);
const INITIAL_MENU_ITEMS = [
    // Item internal/legacy (acuan harga satuan dasar & riwayat pesanan lama)
    {
        id: 'MNU-01',
        name: 'Sate Ayam Daging Murni',
        category: 'Makanan Utama',
        price: 2500,
        unit: 'tusuk',
        step: 10,
        available: false,
        internal: true,
        image: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20320%20200%22%3E%3Crect%20width%3D%22320%22%20height%3D%22200%22%20fill%3D%22%23FFF3E8%22%2F%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%2242%22%20r%3D%2234%22%20fill%3D%22%23F7D8B8%22%2F%3E%3Cellipse%20cx%3D%22162%22%20cy%3D%22139%22%20rx%3D%22119%22%20ry%3D%2243%22%20fill%3D%22%23E7D7C6%22%2F%3E%3Cellipse%20cx%3D%22162%22%20cy%3D%22132%22%20rx%3D%22112%22%20ry%3D%2239%22%20fill%3D%22%23FFFCF7%22%2F%3E%3Cpath%20d%3D%22M82%2054l139%20104M105%2042l140%20105M130%2037l128%2096%22%20stroke%3D%22%23A87542%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22%239A4829%22%3E%3Crect%20x%3D%2299%22%20y%3D%2267%22%20width%3D%2228%22%20height%3D%2213%22%20rx%3D%226%22%20transform%3D%22rotate%2834%20113%2073%29%22%2F%3E%3Crect%20x%3D%22125%22%20y%3D%2286%22%20width%3D%2230%22%20height%3D%2213%22%20rx%3D%226%22%20transform%3D%22rotate%2834%20140%2092%29%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%22105%22%20width%3D%2229%22%20height%3D%2213%22%20rx%3D%226%22%20transform%3D%22rotate%2834%20165%20111%29%22%2F%3E%3Crect%20x%3D%22124%22%20y%3D%2262%22%20width%3D%2227%22%20height%3D%2213%22%20rx%3D%226%22%20transform%3D%22rotate%2834%20138%2068%29%22%2F%3E%3Crect%20x%3D%22151%22%20y%3D%2282%22%20width%3D%2229%22%20height%3D%2213%22%20rx%3D%226%22%20transform%3D%22rotate%2834%20165%2088%29%22%2F%3E%3Crect%20x%3D%22177%22%20y%3D%22101%22%20width%3D%2229%22%20height%3D%2213%22%20rx%3D%226%22%20transform%3D%22rotate%2834%20191%20107%29%22%2F%3E%3Crect%20x%3D%22148%22%20y%3D%2257%22%20width%3D%2227%22%20height%3D%2213%22%20rx%3D%226%22%20transform%3D%22rotate%2834%20162%2063%29%22%2F%3E%3Crect%20x%3D%22174%22%20y%3D%2276%22%20width%3D%2229%22%20height%3D%2213%22%20rx%3D%226%22%20transform%3D%22rotate%2834%20188%2082%29%22%2F%3E%3Crect%20x%3D%22200%22%20y%3D%2296%22%20width%3D%2228%22%20height%3D%2213%22%20rx%3D%226%22%20transform%3D%22rotate%2834%20214%20102%29%22%2F%3E%3C%2Fg%3E%3Cellipse%20cx%3D%22242%22%20cy%3D%22139%22%20rx%3D%2222%22%20ry%3D%2210%22%20fill%3D%22%23D9A15F%22%2F%3E%3Cellipse%20cx%3D%22242%22%20cy%3D%22136%22%20rx%3D%2217%22%20ry%3D%227%22%20fill%3D%22%23A85A2A%22%2F%3E%3Ccircle%20cx%3D%22238%22%20cy%3D%22135%22%20r%3D%222%22%20fill%3D%22%23E5B979%22%2F%3E%3Ccircle%20cx%3D%22247%22%20cy%3D%22138%22%20r%3D%222%22%20fill%3D%22%23E5B979%22%2F%3E%3C%2Fsvg%3E'
    },
    {
        id: 'MNU-02',
        name: 'Lontong Buatan Sendiri',
        category: 'Pelengkap',
        price: 3000,
        unit: 'buah',
        step: 1,
        available: false,
        internal: true,
        image: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20320%20200%22%3E%3Crect%20width%3D%22320%22%20height%3D%22200%22%20fill%3D%22%23F3E9D7%22%2F%3E%3Ccircle%20cx%3D%22271%22%20cy%3D%2238%22%20r%3D%2243%22%20fill%3D%22%23E4D4B8%22%2F%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22145%22%20rx%3D%22105%22%20ry%3D%2231%22%20fill%3D%22%23D4C1A5%22%2F%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22137%22%20rx%3D%22100%22%20ry%3D%2229%22%20fill%3D%22%23FFFDF8%22%2F%3E%3Cpath%20d%3D%22M74%20112q40-56%2083-8t89-5l-8%2043q-48%2018-88-9t-68%205z%22%20fill%3D%22%234F7C42%22%2F%3E%3Cpath%20d%3D%22M90%20110q31-36%2064-5t76-4l-6%2028q-39%2014-70-7t-58%205z%22%20fill%3D%22%23739454%22%2F%3E%3Cg%20fill%3D%22%23FFFDF4%22%20stroke%3D%22%23E7DDCC%22%20stroke-width%3D%222%22%3E%3Crect%20x%3D%22112%22%20y%3D%2277%22%20width%3D%2247%22%20height%3D%2247%22%20rx%3D%2213%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%2270%22%20width%3D%2248%22%20height%3D%2248%22%20rx%3D%2213%22%2F%3E%3Crect%20x%3D%22139%22%20y%3D%22119%22%20width%3D%2250%22%20height%3D%2238%22%20rx%3D%2212%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M124%2087l22%2024m29-30l22%2023m-49%2025l23%2020%22%20stroke%3D%22%23F1E9D9%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M80%20143q43%2017%2079%201m-56-26q8-30%2030-42%22%20fill%3D%22none%22%20stroke%3D%22%233D693A%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E'
    },
    {
        id: 'MNU-03',
        name: 'Es Teh Manis / Tawar',
        category: 'Minuman',
        price: 4000,
        unit: 'gelas',
        step: 1,
        available: false,
        internal: true,
        image: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20320%20200%22%3E%3Crect%20width%3D%22320%22%20height%3D%22200%22%20fill%3D%22%23EAF3E7%22%2F%3E%3Ccircle%20cx%3D%22258%22%20cy%3D%2245%22%20r%3D%2240%22%20fill%3D%22%23D9E8D2%22%2F%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22165%22%20rx%3D%2267%22%20ry%3D%2210%22%20fill%3D%22%23CBD5C6%22%2F%3E%3Cpath%20d%3D%22M112%2048h96l-11%20110q-2%2012-15%2012h-44q-13%200-15-12z%22%20fill%3D%22%23FDFCF8%22%20stroke%3D%22%238CA294%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M116%2091h88l-8%2067q-2%2010-13%2010h-46q-11%200-13-10z%22%20fill%3D%22%23C77827%22%2F%3E%3Cpath%20d%3D%22M119%20103h82l-5%2044q-2%2011-13%2011h-45q-11%200-13-11z%22%20fill%3D%22%23D88A32%22%2F%3E%3Cg%20fill%3D%22%23FFFDF8%22%20stroke%3D%22%23D7E2D6%22%20stroke-width%3D%222%22%3E%3Crect%20x%3D%22130%22%20y%3D%2258%22%20width%3D%2225%22%20height%3D%2225%22%20rx%3D%225%22%20transform%3D%22rotate%28-8%20142%2070%29%22%2F%3E%3Crect%20x%3D%22165%22%20y%3D%2255%22%20width%3D%2227%22%20height%3D%2226%22%20rx%3D%225%22%20transform%3D%22rotate%289%20178%2068%29%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M173%2051l14-23%22%20stroke%3D%22%234F7749%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%22207%22%20cy%3D%22136%22%20r%3D%225%22%20fill%3D%22%23F2C36E%22%2F%3E%3Ccircle%20cx%3D%22127%22%20cy%3D%22124%22%20r%3D%224%22%20fill%3D%22%23F2C36E%22%2F%3E%3C%2Fsvg%3E'
    },
    {
        id: 'MNU-04',
        name: 'Es Jeruk Peras',
        category: 'Minuman',
        price: 5000,
        unit: 'gelas',
        step: 1,
        available: false,
        internal: true,
        image: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20320%20200%22%3E%3Crect%20width%3D%22320%22%20height%3D%22200%22%20fill%3D%22%23FFF0DB%22%2F%3E%3Ccircle%20cx%3D%2262%22%20cy%3D%2248%22%20r%3D%2238%22%20fill%3D%22%23FFE0B4%22%2F%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22165%22%20rx%3D%2266%22%20ry%3D%2210%22%20fill%3D%22%23E8D6BE%22%2F%3E%3Cpath%20d%3D%22M111%2049h98l-12%20110q-1%2012-14%2012h-46q-13%200-14-12z%22%20fill%3D%22%23FFFCF7%22%20stroke%3D%22%23BFA88A%22%20stroke-width%3D%224%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M116%2083h88l-9%2076q-2%2010-13%2010h-45q-11%200-13-10z%22%20fill%3D%22%23F49B27%22%2F%3E%3Cpath%20d%3D%22M120%20111h81l-6%2048q-2%2010-13%2010h-43q-11%200-13-10z%22%20fill%3D%22%23F8B13F%22%2F%3E%3Cg%20fill%3D%22%23FFFDF6%22%20stroke%3D%22%23F4E6CB%22%20stroke-width%3D%222%22%3E%3Crect%20x%3D%22130%22%20y%3D%2257%22%20width%3D%2227%22%20height%3D%2225%22%20rx%3D%225%22%20transform%3D%22rotate%28-8%20143%2069%29%22%2F%3E%3Crect%20x%3D%22166%22%20y%3D%2254%22%20width%3D%2226%22%20height%3D%2227%22%20rx%3D%225%22%20transform%3D%22rotate%288%20179%2067%29%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M168%2054l18-25%22%20stroke%3D%22%234D7B3D%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%22226%22%20cy%3D%22128%22%20r%3D%2224%22%20fill%3D%22%23F7A52D%22%2F%3E%3Ccircle%20cx%3D%22226%22%20cy%3D%22128%22%20r%3D%2217%22%20fill%3D%22%23FFE39A%22%2F%3E%3Cpath%20d%3D%22M226%20112v32m-16-16h32m-27-11l22 22m0-22l-22 22%22%20stroke%3D%22%23F5A12A%22%20stroke-width%3D%222%22%2F%3E%3C%2Fsvg%3E'
    },
    {
        id: 'MNU-05',
        name: 'Kerupuk Kaleng / Putih',
        category: 'Snack',
        price: 2000,
        unit: 'buah',
        step: 1,
        available: false,
        internal: true,
        image: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20320%20200%22%3E%3Crect%20width%3D%22320%22%20height%3D%22200%22%20fill%3D%22%23F2EEE7%22%2F%3E%3Ccircle%20cx%3D%22258%22%20cy%3D%2244%22%20r%3D%2240%22%20fill%3D%22%23E3DDD2%22%2F%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22145%22%20rx%3D%22111%22%20ry%3D%2233%22%20fill%3D%22%23D7CEC0%22%2F%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22137%22%20rx%3D%22105%22%20ry%3D%2231%22%20fill%3D%22%23FFFDF8%22%2F%3E%3Cg%20fill%3D%22%23F8F5EC%22%20stroke%3D%22%23E4DDD0%22%20stroke-width%3D%223%22%3E%3Cpath%20d%3D%22M84%20130q-10-25%2012-35%205-31%2034-22%2022-24%2043-3%2031-7%2037%2022%2031%2016%2015%2043-16%2022-43%2011-23%2023-45%205-28%2015-42-9-27%204-31-12z%22%2F%3E%3Cpath%20d%3D%22M147%20105q-3-18%2017-22%2010-18%2027-9%2020-10%2028%208%2021%202%2017%2021-1%2018-22%2019-16%2015-31%203-23%207-29-8-18%202-7-12z%22%2F%3E%3Cpath%20d%3D%22M104%2091q-4-16%2012-20%208-15%2022-8%2016-8%2022%207%2017%201%2013%2017-1%2014-18%2015-13%2012-25%202-18%206-23-7-14%201-3-6z%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M101%20101q15%204%2025-8m40%2038q18-17%2033-4m28-27q12%204%2020-5%22%20fill%3D%22none%22%20stroke%3D%22%23E9E1D4%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E'
    },
    {
        id: 'MNU-06',
        name: 'Kacang Goreng Bawang',
        category: 'Snack',
        price: 3000,
        unit: 'bungkus',
        step: 1,
        available: false,
        internal: true,
        image: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20320%20200%22%3E%3Crect%20width%3D%22320%22%20height%3D%22200%22%20fill%3D%22%23F7EBD8%22%2F%3E%3Ccircle%20cx%3D%2261%22%20cy%3D%2243%22%20r%3D%2236%22%20fill%3D%22%23EED9B8%22%2F%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22151%22%20rx%3D%22105%22%20ry%3D%2228%22%20fill%3D%22%23C99A58%22%2F%3E%3Cpath%20d%3D%22M58%20103q12%2064%20102%2064t102-64z%22%20fill%3D%22%23B77D3F%22%2F%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22103%22%20rx%3D%22102%22%20ry%3D%2231%22%20fill%3D%22%23F1D6A9%22%20stroke%3D%22%23A97238%22%20stroke-width%3D%224%22%2F%3E%3Cellipse%20cx%3D%22160%22%20cy%3D%22102%22%20rx%3D%2288%22%20ry%3D%2223%22%20fill%3D%22%23D9A34E%22%2F%3E%3Cg%20fill%3D%22%23C88732%22%20stroke%3D%22%239E6227%22%20stroke-width%3D%222%22%3E%3Cellipse%20cx%3D%22104%22%20cy%3D%2298%22%20rx%3D%2216%22%20ry%3D%2210%22%20transform%3D%22rotate%2825%20104%2098%29%22%2F%3E%3Cellipse%20cx%3D%22137%22%20cy%3D%2289%22%20rx%3D%2217%22%20ry%3D%2210%22%20transform%3D%22rotate%28-18%20137%2089%29%22%2F%3E%3Cellipse%20cx%3D%22171%22%20cy%3D%22105%22%20rx%3D%2217%22%20ry%3D%2210%22%20transform%3D%22rotate%2817%20171%20105%29%22%2F%3E%3Cellipse%20cx%3D%22204%22%20cy%3D%2291%22%20rx%3D%2216%22%20ry%3D%2210%22%20transform%3D%22rotate%28-22%20204%2091%29%22%2F%3E%3Cellipse%20cx%3D%22127%22%20cy%3D%22111%22%20rx%3D%2216%22%20ry%3D%2210%22%20transform%3D%22rotate%28-12%20127%20111%29%22%2F%3E%3Cellipse%20cx%3D%22189%22%20cy%3D%22115%22%20rx%3D%2216%22%20ry%3D%2210%22%20transform%3D%22rotate%2824%20189%20115%29%22%2F%3E%3C%2Fg%3E%3Cg%20fill%3D%22%23F6D98A%22%3E%3Ccircle%20cx%3D%22103%22%20cy%3D%2296%22%20r%3D%222%22%2F%3E%3Ccircle%20cx%3D%22136%22%20cy%3D%2287%22%20r%3D%222%22%2F%3E%3Ccircle%20cx%3D%22171%22%20cy%3D%22103%22%20r%3D%222%22%2F%3E%3Ccircle%20cx%3D%22204%22%20cy%3D%2289%22%20r%3D%222%22%2F%3E%3Ccircle%20cx%3D%22127%22%20cy%3D%22109%22%20r%3D%222%22%2F%3E%3Ccircle%20cx%3D%22189%22%20cy%3D%22113%22%20r%3D%222%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M93%2057q13%2013%2026%200m79%205q12%2011%2024%200%22%20fill%3D%22none%22%20stroke%3D%22%237A9B58%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E'
    },
    // Item katalog aktif (tampil di Input Pesanan & Kelola Menu)
    {
        id: 'MNU-07',
        name: 'Sate 10 Tusuk + Lontong 1',
        category: 'Makanan Utama',
        price: 20000,
        unit: 'porsi',
        step: 1,
        available: true,
        image: '/assets/menu/sate-10-lontong-white-shadow.webp',
        sateQty: 10,
        lontongQty: 1
    },
    {
        id: 'MNU-08',
        name: 'Sate 10 Tusuk + Nasi',
        category: 'Makanan Utama',
        price: 21000,
        unit: 'porsi',
        step: 1,
        available: true,
        image: '/assets/menu/sate-nasi-white-shadow.webp',
        sateQty: 10,
        lontongQty: 0
    },
    {
        id: 'MNU-09',
        name: 'Sate 10 Tusuk',
        category: 'Makanan Utama',
        price: 18000,
        unit: 'porsi',
        step: 1,
        available: true,
        image: '/assets/menu/sate-only-white-shadow.webp',
        sateQty: 10,
        lontongQty: 0
    },
    {
        id: 'MNU-10',
        name: 'Paket Sate 7 Tusuk + Lontong 1',
        category: 'Makanan Utama',
        price: 15000,
        unit: 'porsi',
        step: 1,
        available: true,
        image: '/assets/menu/sate-paket-lontong-white-shadow.webp',
        sateQty: 7,
        lontongQty: 1
    },
    {
        id: 'MNU-11',
        name: 'Paket Sate 7 Tusuk + Nasi',
        category: 'Makanan Utama',
        price: 16000,
        unit: 'porsi',
        step: 1,
        available: true,
        image: '/assets/menu/sate-nasi-white-shadow.webp',
        sateQty: 7,
        lontongQty: 0
    },
    {
        id: 'MNU-12',
        name: 'Paket Sate 8 Tusuk',
        category: 'Makanan Utama',
        price: 15000,
        unit: 'porsi',
        step: 1,
        available: true,
        image: '/assets/menu/sate-only-white-shadow.webp',
        sateQty: 8,
        lontongQty: 0
    },
    {
        id: 'MNU-13',
        name: 'Es Teh',
        category: 'Minuman',
        price: 3000,
        unit: 'gelas',
        step: 1,
        available: true,
        image: '/assets/menu/teh-dingin.webp'
    },
    {
        id: 'MNU-14',
        name: 'Teh Panas',
        category: 'Minuman',
        price: 3000,
        unit: 'gelas',
        step: 1,
        available: true,
        image: '/assets/menu/teh-panas.webp'
    },
    {
        id: 'MNU-15',
        name: 'Es Jeruk',
        category: 'Minuman',
        price: 4000,
        unit: 'gelas',
        step: 1,
        available: true,
        image: '/assets/menu/jeruk-dingin.webp'
    },
    {
        id: 'MNU-16',
        name: 'Jeruk Panas',
        category: 'Minuman',
        price: 4000,
        unit: 'gelas',
        step: 1,
        available: true,
        image: '/assets/menu/jeruk-panas.webp'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/data/orders.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "INITIAL_AUDIT_LOGS",
    ()=>INITIAL_AUDIT_LOGS,
    "INITIAL_CHART_CONFIG",
    ()=>INITIAL_CHART_CONFIG,
    "INITIAL_HISTORICAL_ORDERS",
    ()=>INITIAL_HISTORICAL_ORDERS,
    "INITIAL_ORDERS",
    ()=>INITIAL_ORDERS,
    "INITIAL_PAGINATION",
    ()=>INITIAL_PAGINATION
]);
const INITIAL_ORDERS = [
    {
        id: 'ORD-101',
        date: '2026-11-19',
        customerName: 'Bpk. Hendra (Instansi)',
        phone: '0812-2890-1122',
        source: 'WA_AI',
        pickupTime: '16:30',
        deliveryType: 'KIRIM',
        deliveryAddress: 'Jl. Jenderal Sudirman No. 45, Salatiga',
        sateQty: 250,
        lontongQty: 60,
        addons: [
            {
                menuId: 'MNU-03',
                name: 'Es Teh Manis / Tawar',
                price: 4000,
                qty: 20
            }
        ],
        notes: 'Bumbu kacang & sambal dipisah per 50 tusuk',
        status: 'DIPROSES',
        paymentStatus: 'BELUM_LUNAS',
        paymentMethod: '-',
        revisionCount: 0,
        updatedAt: '14:15'
    },
    {
        id: 'ORD-102',
        date: '2026-11-19',
        customerName: 'Ibu Rina (Salatiga)',
        phone: '0857-4011-8890',
        source: 'WA_AI',
        pickupTime: '17:00',
        deliveryType: 'AMBIL',
        deliveryAddress: '',
        sateQty: 100,
        lontongQty: 25,
        addons: [
            {
                menuId: 'MNU-05',
                name: 'Kerupuk Kaleng / Putih',
                price: 2000,
                qty: 10
            }
        ],
        notes: 'Bumbu pedas sedang',
        status: 'PENDING',
        paymentStatus: 'BELUM_LUNAS',
        paymentMethod: '-',
        revisionCount: 0,
        updatedAt: '14:40'
    },
    {
        id: 'ORD-103',
        date: '2026-11-19',
        customerName: 'Meja 2 (Mas Bagus)',
        phone: '-',
        source: 'ON_SITE',
        pickupTime: '15:15',
        deliveryType: 'AMBIL',
        deliveryAddress: '',
        sateQty: 30,
        lontongQty: 6,
        addons: [
            {
                menuId: 'MNU-03',
                name: 'Es Teh Manis / Tawar',
                price: 4000,
                qty: 3
            },
            {
                menuId: 'MNU-05',
                name: 'Kerupuk Kaleng / Putih',
                price: 2000,
                qty: 3
            }
        ],
        notes: 'Makan di tempat, ekstra bawang merah',
        status: 'SELESAI',
        paymentStatus: 'BELUM_LUNAS',
        paymentMethod: '-',
        revisionCount: 0,
        updatedAt: '15:10'
    },
    {
        id: 'ORD-104',
        date: '2026-11-19',
        customerName: 'Mbak Sari',
        phone: '0813-9001-4433',
        source: 'WA_AI',
        pickupTime: '17:30',
        deliveryType: 'AMBIL',
        deliveryAddress: '',
        sateQty: 50,
        lontongQty: 10,
        addons: [],
        notes: 'Ambil sendiri di warung',
        status: 'PENDING',
        paymentStatus: 'BELUM_LUNAS',
        paymentMethod: '-',
        revisionCount: 0,
        updatedAt: '15:20'
    },
    {
        id: 'ORD-100',
        date: '2026-11-19',
        customerName: 'Meja 4 (Keluarga)',
        phone: '-',
        source: 'ON_SITE',
        pickupTime: '13:30',
        deliveryType: 'AMBIL',
        deliveryAddress: '',
        sateQty: 60,
        lontongQty: 12,
        addons: [
            {
                menuId: 'MNU-04',
                name: 'Es Jeruk Peras',
                price: 5000,
                qty: 4
            }
        ],
        notes: '',
        status: 'SELESAI',
        paymentStatus: 'LUNAS',
        paymentMethod: 'QRIS',
        revisionCount: 0,
        updatedAt: '14:05'
    }
];
const INITIAL_HISTORICAL_ORDERS = [
    {
        id: 'ORD-098',
        date: '2026-11-18',
        customerName: 'Rombongan SMPN 2',
        source: 'WA_AI',
        pickupTime: '17:00',
        deliveryType: 'KIRIM',
        deliveryAddress: 'SMPN 2 Salatiga',
        sateQty: 400,
        lontongQty: 100,
        addons: [],
        status: 'SELESAI',
        paymentStatus: 'LUNAS',
        paymentMethod: 'TRANSFER',
        revisionCount: 1
    },
    {
        id: 'ORD-097',
        date: '2026-11-18',
        customerName: 'Meja 1 & 2',
        source: 'ON_SITE',
        pickupTime: '19:15',
        deliveryType: 'AMBIL',
        deliveryAddress: '',
        sateQty: 45,
        lontongQty: 9,
        addons: [
            {
                menuId: 'MNU-03',
                name: 'Es Teh Manis / Tawar',
                price: 4000,
                qty: 4
            }
        ],
        status: 'SELESAI',
        paymentStatus: 'LUNAS',
        paymentMethod: 'TUNAI',
        revisionCount: 0
    },
    {
        id: 'ORD-094',
        date: '2026-11-17',
        customerName: 'Bpk. Darmawan',
        source: 'WA_AI',
        pickupTime: '16:30',
        deliveryType: 'AMBIL',
        deliveryAddress: '',
        sateQty: 150,
        lontongQty: 30,
        addons: [],
        status: 'SELESAI',
        paymentStatus: 'LUNAS',
        paymentMethod: 'QRIS',
        revisionCount: 0
    },
    {
        id: 'ORD-091',
        date: '2026-11-15',
        customerName: 'Acara Kelurahan Kutowinangun',
        source: 'WA_AI',
        pickupTime: '12:00',
        deliveryType: 'KIRIM',
        deliveryAddress: 'Kantor Kelurahan Kutowinangun',
        sateQty: 600,
        lontongQty: 150,
        addons: [],
        status: 'SELESAI',
        paymentStatus: 'LUNAS',
        paymentMethod: 'TRANSFER',
        revisionCount: 1
    },
    {
        id: 'ORD-085',
        date: '2026-11-10',
        customerName: 'Haji Sulaiman',
        source: 'WA_AI',
        pickupTime: '17:30',
        deliveryType: 'AMBIL',
        deliveryAddress: '',
        sateQty: 300,
        lontongQty: 75,
        addons: [],
        status: 'SELESAI',
        paymentStatus: 'LUNAS',
        paymentMethod: 'TUNAI',
        revisionCount: 0
    },
    {
        id: 'ORD-079',
        date: '2026-11-04',
        customerName: 'Klinik Sehat Salatiga',
        source: 'WA_AI',
        pickupTime: '11:30',
        deliveryType: 'KIRIM',
        deliveryAddress: 'Klinik Sehat',
        sateQty: 200,
        lontongQty: 50,
        addons: [],
        status: 'SELESAI',
        paymentStatus: 'LUNAS',
        paymentMethod: 'TRANSFER',
        revisionCount: 0
    }
];
const INITIAL_AUDIT_LOGS = [
    '15:20 — Pesanan #ORD-104 (Mbak Sari) ditambahkan via AI Extractor.',
    '14:15 — Status #ORD-101 diubah menjadi DIPROSES oleh Dapur.',
    '14:05 — Pembayaran #ORD-100 (Rp 206.000) selesai via QRIS.'
];
const INITIAL_CHART_CONFIG = {
    trend: {
        revenue: true,
        sate: true,
        lontong: false
    },
    proportion: {
        channelDonut: true,
        paymentBars: true,
        categoryMix: false
    }
};
const INITIAL_PAGINATION = {
    queue: {
        page: 1,
        pageSize: 4
    },
    menu: {
        page: 1,
        pageSize: 5
    },
    ownerTx: {
        page: 1,
        pageSize: 5
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/data/presets.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BRAND_ASSETS",
    ()=>BRAND_ASSETS,
    "CASH_DENOMINATIONS",
    ()=>CASH_DENOMINATIONS,
    "DAILY_TREND_SLOTS",
    ()=>DAILY_TREND_SLOTS,
    "DEMO_REFERENCE_DATE",
    ()=>DEMO_REFERENCE_DATE,
    "DEMO_REFERENCE_DATE_LABEL",
    ()=>DEMO_REFERENCE_DATE_LABEL,
    "DEMO_WEEK_START_DATE",
    ()=>DEMO_WEEK_START_DATE,
    "MONTHLY_TREND_WEEKS",
    ()=>MONTHLY_TREND_WEEKS,
    "PAGE_SIZE_OPTIONS",
    ()=>PAGE_SIZE_OPTIONS,
    "PEAK_HOUR_INSIGHTS",
    ()=>PEAK_HOUR_INSIGHTS,
    "QUICK_CUSTOMER_PRESETS",
    ()=>QUICK_CUSTOMER_PRESETS,
    "ROLE_OPTIONS",
    ()=>ROLE_OPTIONS,
    "WA_CHAT_PRESETS",
    ()=>WA_CHAT_PRESETS,
    "WEEKLY_TREND_DAYS",
    ()=>WEEKLY_TREND_DAYS
]);
const DEMO_REFERENCE_DATE = '2026-11-19';
const DEMO_REFERENCE_DATE_LABEL = '19 Nov 2026';
const DEMO_WEEK_START_DATE = '2026-11-13';
const BRAND_ASSETS = {
    logoLogin: '/assets/brand/logo-login.webp',
    logoHeader: '/assets/brand/logo-header.webp'
};
const ROLE_OPTIONS = [
    {
        role: 'KASIR',
        title: 'Staf Kasir & Operasional',
        subtitle: 'Input WA (AI), Input On-Site, Revisi & Kasir',
        switcherLabel: 'Peran: Staf / Kasir',
        iconKey: 'calculator'
    },
    {
        role: 'DAPUR',
        title: 'Bagian Dapur / Produksi',
        subtitle: 'Antrean Real-Time, Akumulasi Tusuk & Status',
        switcherLabel: 'Peran: Bagian Dapur',
        iconKey: 'flame'
    },
    {
        role: 'PEMILIK',
        title: 'Pemilik Usaha (Bpk. Abdul Nasir)',
        subtitle: 'Rekap Harian, Pola Jam Sibuk & Monitoring',
        switcherLabel: 'Peran: Pemilik Usaha',
        iconKey: 'chart'
    }
];
const WA_CHAT_PRESETS = [
    {
        type: 'NEW',
        label: 'Baru (Bhs. Jawa)',
        message: 'Mas, pesen sate ayam 120 tusuk karo lontong 30 ya, es teh e 5. Atas nama Pak Bambang, dijupuk jam 17:30 sore. Bumbu dipisah.'
    },
    {
        type: 'UPDATE',
        label: 'Revisi Jumlah/Jam',
        message: 'Mas revisi pesenane Ibu Rina sing jam 5 sore mau, satene dadi 150 tusuk ya, lontong tetep 25.'
    },
    {
        type: 'CANCEL',
        label: 'Pembatalan',
        message: 'Mas maaf pesenan atas nama Mbak Sari jam 17:30 dibatalke wae ya, acara kantor diundur.'
    }
];
const QUICK_CUSTOMER_PRESETS = [
    {
        label: 'Meja 1',
        value: 'Meja 1'
    },
    {
        label: 'Meja 2',
        value: 'Meja 2'
    },
    {
        label: 'Meja 3',
        value: 'Meja 3'
    },
    {
        label: 'Meja 4',
        value: 'Meja 4'
    },
    {
        label: 'Takeaway',
        value: 'Takeaway (Bungkus)'
    }
];
const CASH_DENOMINATIONS = [
    1000,
    2000,
    5000,
    10000,
    20000,
    50000,
    100000
];
const PAGE_SIZE_OPTIONS = [
    4,
    5,
    10,
    20
];
const DAILY_TREND_SLOTS = [
    {
        label: '11-14',
        min: '00:00',
        max: '14:59'
    },
    {
        label: '15-16',
        min: '15:00',
        max: '16:29'
    },
    {
        label: '16:30',
        min: '16:30',
        max: '16:59'
    },
    {
        label: '17:00',
        min: '17:00',
        max: '17:29'
    },
    {
        label: '17:30+',
        min: '17:30',
        max: '23:59'
    }
];
const WEEKLY_TREND_DAYS = [
    {
        label: '13 Nov',
        date: '2026-11-13'
    },
    {
        label: '15 Nov',
        date: '2026-11-15'
    },
    {
        label: '17 Nov',
        date: '2026-11-17'
    },
    {
        label: '18 Nov',
        date: '2026-11-18'
    },
    {
        label: '19 Nov',
        date: '2026-11-19'
    }
];
const MONTHLY_TREND_WEEKS = [
    {
        label: 'Pekan 1',
        min: '2026-11-01',
        max: '2026-11-07'
    },
    {
        label: 'Pekan 2',
        min: '2026-11-08',
        max: '2026-11-14'
    },
    {
        label: 'Pekan 3',
        min: '2026-11-15',
        max: '2026-11-21'
    },
    {
        label: 'Pekan 4',
        min: '2026-11-22',
        max: '2026-11-30'
    }
];
const PEAK_HOUR_INSIGHTS = [
    {
        label: '11.00 - 14.00 (Siang)',
        percentage: 30
    },
    {
        label: '16.30 - 18.30 (Jam Puncak)',
        percentage: 55
    },
    {
        label: '18.30 - 21.00 (Malam)',
        percentage: 15
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/data/receipt.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DEFAULT_PRINTER_CONFIG",
    ()=>DEFAULT_PRINTER_CONFIG,
    "DEFAULT_RECEIPT_BLOCK_ORDER",
    ()=>DEFAULT_RECEIPT_BLOCK_ORDER,
    "RECEIPT_BLOCK_META",
    ()=>RECEIPT_BLOCK_META,
    "RECEIPT_PREVIEW_SAMPLE_ORDER",
    ()=>RECEIPT_PREVIEW_SAMPLE_ORDER
]);
const DEFAULT_RECEIPT_BLOCK_ORDER = [
    'HEADER',
    'CUSTOMER',
    'ITEMS',
    'NOTES',
    'STATUS',
    'FOOTER'
];
const DEFAULT_PRINTER_CONFIG = {
    storeName: 'SATE BERINGIN PAK MAIL',
    storeSubtitle: 'Salatiga • Sate Ayam Daging Murni',
    storePhone: 'WA: 0856-4008-0404',
    footerMessage: 'Terima kasih atas pesanan Anda!\nSimpan nota ini sebagai bukti pengambilan.',
    showTime: true,
    showSource: true,
    showNotes: true,
    showCashier: true,
    blockOrder: [
        ...DEFAULT_RECEIPT_BLOCK_ORDER
    ],
    paperSize: '58mm',
    connectionType: 'BROWSER',
    printCopies: '1',
    autoPrint: false
};
const RECEIPT_BLOCK_META = {
    HEADER: {
        label: 'Header Usaha & Nomor Nota',
        desc: 'Nama toko, alamat, no. WA & kode order'
    },
    CUSTOMER: {
        label: 'Identitas Pelanggan & Waktu',
        desc: 'Nama pemesan, jam ambil & kanal'
    },
    ITEMS: {
        label: 'Daftar Menu & Total Tagihan',
        desc: 'Rincian tusuk sate, lontong, tambahan & total'
    },
    NOTES: {
        label: 'Catatan Dapur',
        desc: 'Instruksi khusus sambal / bumbu'
    },
    STATUS: {
        label: 'Status Pembayaran',
        desc: 'Label LUNAS / BELUM LUNAS & metode bayar'
    },
    FOOTER: {
        label: 'Pesan Penutup (Footer)',
        desc: 'Ucapan terima kasih di bagian bawah struk'
    }
};
const RECEIPT_PREVIEW_SAMPLE_ORDER = {
    id: 'ORD-102',
    date: '19/11/2026',
    customerName: 'Ibu Rina (Salatiga)',
    pickupTime: '17:00',
    source: 'WA_AI',
    sateQty: 100,
    lontongQty: 25,
    addons: [
        {
            name: 'Kerupuk Putih',
            qty: 10,
            price: 2000
        }
    ],
    notes: 'Bumbu pedas sedang',
    paymentStatus: 'LUNAS',
    paymentMethod: 'TUNAI'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/store/AppStoreContext.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AppStoreProvider",
    ()=>AppStoreProvider,
    "useAppStore",
    ()=>useAppStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$store$2f$appReducer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/store/appReducer.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
const AppStoreContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function AppStoreProvider({ children }) {
    _s();
    const [state, dispatch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducer"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$store$2f$appReducer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["appReducer"], undefined, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$store$2f$appReducer$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createInitialAppState"]);
    const [toasts, setToasts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [editOrderId, setEditOrderId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [cashierOrderId, setCashierOrderId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [thermalSummaryMode, setThermalSummaryMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const nextToastId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(1);
    const toastTimers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const dismissToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppStoreProvider.useCallback[dismissToast]": (id)=>{
            const timer = toastTimers.current.get(id);
            if (timer !== undefined) {
                window.clearTimeout(timer);
                toastTimers.current.delete(id);
            }
            setToasts({
                "AppStoreProvider.useCallback[dismissToast]": (current)=>current.filter({
                        "AppStoreProvider.useCallback[dismissToast]": (toast)=>toast.id !== id
                    }["AppStoreProvider.useCallback[dismissToast]"])
            }["AppStoreProvider.useCallback[dismissToast]"]);
        }
    }["AppStoreProvider.useCallback[dismissToast]"], []);
    const showToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppStoreProvider.useCallback[showToast]": (message)=>{
            const id = nextToastId.current++;
            setToasts({
                "AppStoreProvider.useCallback[showToast]": (current)=>[
                        ...current,
                        {
                            id,
                            message
                        }
                    ]
            }["AppStoreProvider.useCallback[showToast]"]);
            const timer = window.setTimeout({
                "AppStoreProvider.useCallback[showToast].timer": ()=>{
                    toastTimers.current.delete(id);
                    setToasts({
                        "AppStoreProvider.useCallback[showToast].timer": (current)=>current.filter({
                                "AppStoreProvider.useCallback[showToast].timer": (toast)=>toast.id !== id
                            }["AppStoreProvider.useCallback[showToast].timer"])
                    }["AppStoreProvider.useCallback[showToast].timer"]);
                }
            }["AppStoreProvider.useCallback[showToast].timer"], 3000);
            toastTimers.current.set(id, timer);
        }
    }["AppStoreProvider.useCallback[showToast]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppStoreProvider.useEffect": ()=>({
                "AppStoreProvider.useEffect": ()=>{
                    toastTimers.current.forEach({
                        "AppStoreProvider.useEffect": (timer)=>window.clearTimeout(timer)
                    }["AppStoreProvider.useEffect"]);
                    toastTimers.current.clear();
                }
            })["AppStoreProvider.useEffect"]
    }["AppStoreProvider.useEffect"], []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AppStoreProvider.useMemo[value]": ()=>({
                ...state,
                dispatch,
                toasts,
                showToast,
                dismissToast,
                editOrderId,
                setEditOrderId,
                cashierOrderId,
                setCashierOrderId,
                thermalSummaryMode,
                setThermalSummaryMode
            })
    }["AppStoreProvider.useMemo[value]"], [
        state,
        toasts,
        showToast,
        dismissToast,
        editOrderId,
        cashierOrderId,
        thermalSummaryMode
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AppStoreContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/frontend/src/store/AppStoreContext.tsx",
        lineNumber: 104,
        columnNumber: 9
    }, this);
}
_s(AppStoreProvider, "tYCB22/zD7d5O5O/2x4SzqITnp0=");
_c = AppStoreProvider;
function useAppStore() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$bun$2f$next$40$16$2e$5$2e$3$2b$d8c1f0af9bf0673a$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AppStoreContext);
    if (!context) {
        throw new Error('useAppStore harus dipakai di dalam <AppStoreProvider>.');
    }
    return context;
}
_s1(useAppStore, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AppStoreProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/store/appReducer.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "appReducer",
    ()=>appReducer,
    "createInitialAppState",
    ()=>createInitialAppState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$categories$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/categories.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/menu.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/orders.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/receipt.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/utils/oderCalculations.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/utils/badges.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/utils/receipt.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
function copyOrders(orders) {
    return orders.map((order)=>({
            ...order,
            addons: order.addons.map((addon)=>({
                    ...addon
                }))
        }));
}
function prependAudit(state, message) {
    return [
        message,
        ...state.auditLogs
    ];
}
function resetPage(state, key) {
    return {
        ...state.pagination,
        [key]: {
            ...state.pagination[key],
            page: 1
        }
    };
}
function createInitialAppState() {
    return {
        isAuthenticated: false,
        currentRole: 'KASIR',
        currentTab: 'queue',
        orderInputMode: 'ON_SITE',
        cashCalcMode: 'ADD',
        ownerPeriod: 'DAILY',
        queueFilter: 'ALL',
        queueSourceFilter: 'ALL',
        queueViewMode: 'GRID',
        activeKanbanCol: 'PENDING',
        onsiteCatFilter: 'ALL',
        menuCrudFilter: 'ALL',
        onsiteCart: {},
        lastExtractedPayload: null,
        chartConfig: {
            trend: {
                ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_CHART_CONFIG"].trend
            },
            proportion: {
                ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_CHART_CONFIG"].proportion
            }
        },
        receiptSettings: {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_PRINTER_CONFIG"],
            blockOrder: [
                ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_PRINTER_CONFIG"].blockOrder
            ]
        },
        draggedReceiptBlockIdx: null,
        pagination: {
            queue: {
                ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_PAGINATION"].queue
            },
            menu: {
                ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_PAGINATION"].menu
            },
            ownerTx: {
                ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_PAGINATION"].ownerTx
            }
        },
        categories: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$categories$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_CATEGORIES"].map((category)=>({
                ...category
            })),
        menuItems: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_MENU_ITEMS"].map((item)=>({
                ...item
            })),
        orders: copyOrders(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_ORDERS"]),
        historicalOrders: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_HISTORICAL_ORDERS"].map((order)=>({
                ...order,
                addons: order.addons.map((addon)=>({
                        ...addon
                    }))
            })),
        auditLogs: [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$orders$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["INITIAL_AUDIT_LOGS"]
        ]
    };
}
function hasPermissionForTab(role, tab) {
    const permissions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(role);
    switch(tab){
        case 'queue':
            return true;
        case 'order-input':
            return permissions.canAccessOrderInput;
        case 'menu-crud':
            return permissions.canAccessMenuCrud;
        case 'owner-summary':
            return permissions.canAccessOwnerSummary;
        case 'receipt-settings':
            return permissions.canAccessReceiptSettings;
    }
    return false;
}
function saveCategory(categories, values) {
    if (values.id) {
        return categories.map((category)=>category.id === values.id ? {
                ...category,
                name: values.name,
                icon: values.icon,
                color: values.color
            } : category);
    }
    return [
        ...categories,
        {
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateNextCategoryId"])(categories.length),
            name: values.name,
            icon: values.icon,
            color: values.color
        }
    ];
}
function saveMenuItem(menuItems, values) {
    if (values.id) {
        return menuItems.map((item)=>item.id === values.id ? {
                ...item,
                ...values,
                id: item.id,
                internal: item.internal,
                sateQty: item.sateQty,
                lontongQty: item.lontongQty
            } : item);
    }
    return [
        ...menuItems,
        {
            ...values,
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateNextMenuId"])(menuItems),
            available: values.available,
            internal: false
        }
    ];
}
function appReducer(state, action) {
    switch(action.type){
        case 'LOGIN':
            return {
                ...state,
                isAuthenticated: true,
                currentRole: action.role,
                currentTab: 'queue'
            };
        case 'LOGOUT':
            return {
                ...state,
                isAuthenticated: false,
                currentTab: 'queue'
            };
        case 'SWITCH_ROLE':
            return {
                ...state,
                currentRole: action.role,
                currentTab: hasPermissionForTab(action.role, state.currentTab) ? state.currentTab : 'queue'
            };
        case 'SET_TAB':
            return hasPermissionForTab(state.currentRole, action.tab) ? {
                ...state,
                currentTab: action.tab
            } : state;
        case 'SET_ORDER_INPUT_MODE':
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessOrderInput) return state;
            return {
                ...state,
                orderInputMode: action.mode
            };
        case 'SET_CASH_CALC_MODE':
            return {
                ...state,
                cashCalcMode: action.mode
            };
        case 'SET_OWNER_PERIOD':
            return {
                ...state,
                ownerPeriod: action.period,
                pagination: resetPage(state, 'ownerTx')
            };
        case 'SET_QUEUE_FILTER':
            return {
                ...state,
                queueFilter: action.filter,
                pagination: resetPage(state, 'queue')
            };
        case 'SET_QUEUE_SOURCE_FILTER':
            return {
                ...state,
                queueSourceFilter: action.filter,
                pagination: resetPage(state, 'queue')
            };
        case 'SET_QUEUE_VIEW_MODE':
            return {
                ...state,
                queueViewMode: action.mode
            };
        case 'SET_ACTIVE_KANBAN_COLUMN':
            return {
                ...state,
                activeKanbanCol: action.column
            };
        case 'SET_ONSITE_CATEGORY_FILTER':
            return {
                ...state,
                onsiteCatFilter: action.filter
            };
        case 'SET_MENU_CRUD_FILTER':
            return {
                ...state,
                menuCrudFilter: action.filter,
                pagination: resetPage(state, 'menu')
            };
        case 'SET_ONSITE_CART_ITEM':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessOrderInput) return state;
                const quantity = Math.max(0, action.quantity);
                const onsiteCart = {
                    ...state.onsiteCart
                };
                if (quantity === 0) delete onsiteCart[action.menuId];
                else onsiteCart[action.menuId] = quantity;
                return {
                    ...state,
                    onsiteCart
                };
            }
        case 'INCREMENT_ONSITE_CART_ITEM':
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessOrderInput) return state;
            return {
                ...state,
                onsiteCart: {
                    ...state.onsiteCart,
                    [action.menuId]: (state.onsiteCart[action.menuId] ?? 0) + Math.max(1, action.amount ?? 1)
                }
            };
        case 'DECREMENT_ONSITE_CART_ITEM':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessOrderInput) return state;
                const quantity = Math.max(0, (state.onsiteCart[action.menuId] ?? 0) - Math.max(1, action.amount ?? 1));
                const onsiteCart = {
                    ...state.onsiteCart
                };
                if (quantity === 0) delete onsiteCart[action.menuId];
                else onsiteCart[action.menuId] = quantity;
                return {
                    ...state,
                    onsiteCart
                };
            }
        case 'LOAD_ORDER_INTO_ONSITE_CART':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessOrderInput) return state;
                const order = state.orders.find((item)=>item.id === action.orderId);
                return order ? {
                    ...state,
                    onsiteCart: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildCartFromOrder"])(order, state.menuItems)
                } : state;
            }
        case 'CLEAR_ONSITE_CART':
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessOrderInput) return state;
            return {
                ...state,
                onsiteCart: {}
            };
        case 'SET_LAST_EXTRACTED_PAYLOAD':
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessOrderInput) return state;
            return {
                ...state,
                lastExtractedPayload: action.payload
            };
        case 'TOGGLE_CHART_CONFIG':
            {
                if (action.section === 'trend') {
                    return {
                        ...state,
                        chartConfig: {
                            ...state.chartConfig,
                            trend: {
                                ...state.chartConfig.trend,
                                [action.key]: !state.chartConfig.trend[action.key]
                            }
                        }
                    };
                }
                return {
                    ...state,
                    chartConfig: {
                        ...state.chartConfig,
                        proportion: {
                            ...state.chartConfig.proportion,
                            [action.key]: !state.chartConfig.proportion[action.key]
                        }
                    }
                };
            }
        case 'UPDATE_RECEIPT_SETTINGS':
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessReceiptSettings) return state;
            return {
                ...state,
                receiptSettings: {
                    ...state.receiptSettings,
                    ...action.settings,
                    blockOrder: action.settings.blockOrder ? [
                        ...action.settings.blockOrder
                    ] : [
                        ...state.receiptSettings.blockOrder
                    ]
                }
            };
        case 'SET_DRAGGED_RECEIPT_BLOCK':
            return {
                ...state,
                draggedReceiptBlockIdx: action.index
            };
        case 'RESET_RECEIPT_SETTINGS':
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessReceiptSettings) return state;
            return {
                ...state,
                receiptSettings: {
                    ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_PRINTER_CONFIG"],
                    blockOrder: [
                        ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_PRINTER_CONFIG"].blockOrder
                    ]
                }
            };
        case 'REORDER_RECEIPT_BLOCK':
            {
                const blockOrder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reorderReceiptBlocks"])(state.receiptSettings.blockOrder, action.fromIndex, action.toIndex);
                return blockOrder === state.receiptSettings.blockOrder ? state : {
                    ...state,
                    receiptSettings: {
                        ...state.receiptSettings,
                        blockOrder
                    }
                };
            }
        case 'SET_PAGE':
            return {
                ...state,
                pagination: {
                    ...state.pagination,
                    [action.key]: {
                        ...state.pagination[action.key],
                        page: Math.max(1, Math.floor(action.page))
                    }
                }
            };
        case 'SET_PAGE_SIZE':
            return {
                ...state,
                pagination: {
                    ...state.pagination,
                    [action.key]: {
                        page: 1,
                        pageSize: Math.max(1, Math.floor(action.pageSize))
                    }
                }
            };
        case 'SAVE_CATEGORY':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessMenuCrud) return state;
                const previous = action.values.id ? state.categories.find((category)=>category.id === action.values.id) : undefined;
                const categories = saveCategory(state.categories, action.values);
                const menuItems = previous && previous.name !== action.values.name ? state.menuItems.map((item)=>item.category === previous.name ? {
                        ...item,
                        category: action.values.name
                    } : item) : state.menuItems;
                return {
                    ...state,
                    categories,
                    menuItems,
                    pagination: resetPage(state, 'menu')
                };
            }
        case 'DELETE_CATEGORY':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessMenuCrud) return state;
                const category = state.categories.find((item)=>item.id === action.categoryId);
                if (!category) return state;
                const remaining = state.categories.filter((item)=>item.id !== action.categoryId);
                const fallbackCategory = remaining[0]?.name;
                return {
                    ...state,
                    categories: remaining,
                    menuItems: fallbackCategory ? state.menuItems.map((item)=>item.category === category.name ? {
                            ...item,
                            category: fallbackCategory
                        } : item) : state.menuItems,
                    pagination: resetPage(state, 'menu')
                };
            }
        case 'SAVE_MENU_ITEM':
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessMenuCrud) return state;
            return {
                ...state,
                menuItems: saveMenuItem(state.menuItems, action.values),
                pagination: resetPage(state, 'menu')
            };
        case 'DELETE_MENU_ITEM':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessMenuCrud) return state;
                const menuItems = state.menuItems.filter((item)=>item.id !== action.menuId);
                if (menuItems.length === state.menuItems.length) return state;
                const onsiteCart = {
                    ...state.onsiteCart
                };
                delete onsiteCart[action.menuId];
                return {
                    ...state,
                    menuItems,
                    onsiteCart,
                    pagination: resetPage(state, 'menu')
                };
            }
        case 'TOGGLE_MENU_AVAILABILITY':
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessMenuCrud) return state;
            return {
                ...state,
                menuItems: state.menuItems.map((item)=>item.id === action.menuId ? {
                        ...item,
                        available: !item.available
                    } : item)
            };
        case 'CREATE_ORDER':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canAccessOrderInput) return state;
                const order = {
                    ...action.order,
                    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["generateNextOrderId"])(state.orders.length),
                    revisionCount: 0,
                    updatedAt: action.updatedAt,
                    addons: action.order.addons.map((addon)=>({
                            ...addon
                        }))
                };
                return {
                    ...state,
                    orders: [
                        order,
                        ...state.orders
                    ],
                    auditLogs: prependAudit(state, `${action.updatedAt} — Pesanan baru #${order.id} (${order.customerName}) dicatat via ${order.source}.`),
                    pagination: resetPage(state, 'queue')
                };
            }
        case 'REVISE_ORDER':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canEditOrPayOrder) return state;
                const order = state.orders.find((item)=>item.id === action.orderId);
                if (!order) return state;
                const updated = {
                    ...order,
                    ...action.changes,
                    id: order.id,
                    revisionCount: order.revisionCount + 1,
                    updatedAt: action.updatedAt,
                    addons: action.changes.addons ? action.changes.addons.map((addon)=>({
                            ...addon
                        })) : order.addons
                };
                return {
                    ...state,
                    orders: state.orders.map((item)=>item.id === action.orderId ? updated : item),
                    auditLogs: prependAudit(state, `${action.updatedAt} — Revisi #${updated.id} (${updated.customerName}) disimpan.`),
                    pagination: resetPage(state, 'queue')
                };
            }
        case 'CANCEL_ORDER':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canEditOrPayOrder) return state;
                const order = state.orders.find((item)=>item.id === action.orderId);
                if (!order) return state;
                const updated = {
                    ...order,
                    status: 'DIBATALKAN',
                    updatedAt: action.updatedAt
                };
                return {
                    ...state,
                    orders: state.orders.map((item)=>item.id === action.orderId ? updated : item),
                    auditLogs: prependAudit(state, `${action.updatedAt} — Pesanan #${updated.id} (${updated.customerName}) DIBATALKAN.`),
                    pagination: resetPage(state, 'queue')
                };
            }
        case 'DELETE_ORDER':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canEditOrPayOrder) return state;
                const order = state.orders.find((item)=>item.id === action.orderId);
                if (!order) return state;
                return {
                    ...state,
                    orders: state.orders.filter((item)=>item.id !== action.orderId),
                    auditLogs: prependAudit(state, `${action.updatedAt} — Pesanan #${order.id} (${order.customerName}) dihapus.`),
                    pagination: resetPage(state, 'queue')
                };
            }
        case 'SET_ORDER_STATUS':
            {
                const order = state.orders.find((item)=>item.id === action.orderId);
                if (!order) return state;
                const updated = {
                    ...order,
                    status: action.status,
                    updatedAt: action.updatedAt
                };
                return {
                    ...state,
                    orders: state.orders.map((item)=>item.id === action.orderId ? updated : item),
                    auditLogs: prependAudit(state, `${action.updatedAt} — Status #${updated.id} (${updated.customerName}) diubah menjadi ${action.status}.`)
                };
            }
        case 'MARK_ORDER_PAID':
            {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$badges$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getRolePermissions"])(state.currentRole).canEditOrPayOrder) return state;
                const order = state.orders.find((item)=>item.id === action.orderId);
                if (!order) return state;
                const updated = {
                    ...order,
                    paymentStatus: 'LUNAS',
                    paymentMethod: action.paymentMethod,
                    status: 'SELESAI',
                    updatedAt: action.updatedAt
                };
                return {
                    ...state,
                    orders: state.orders.map((item)=>item.id === action.orderId ? updated : item),
                    auditLogs: prependAudit(state, `${action.updatedAt} — Tagihan #${updated.id} (${updated.customerName}) LUNAS via ${action.paymentMethod}.`)
                };
            }
        case 'PREPEND_AUDIT_LOG':
            return {
                ...state,
                auditLogs: prependAudit(state, action.message)
            };
        default:
            return state;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/utils/badges.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getDeliveryBadgeMeta",
    ()=>getDeliveryBadgeMeta,
    "getRolePermissions",
    ()=>getRolePermissions,
    "getSourceBadgeMeta",
    ()=>getSourceBadgeMeta,
    "getStatusBadgeMeta",
    ()=>getStatusBadgeMeta
]);
function getSourceBadgeMeta(source) {
    if (source === 'WA_AI') {
        return {
            label: 'WA Pre-Order',
            className: 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border border-emerald-200 bg-emerald-50 text-emerald-800'
        };
    }
    return {
        label: 'On-Site',
        className: 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border border-border bg-muted text-spanish-strong'
    };
}
function getDeliveryBadgeMeta(deliveryType) {
    if (deliveryType === 'KIRIM') {
        return {
            label: 'Kirim / Antar',
            className: 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border border-sky-200 bg-sky-50 text-sky-800'
        };
    }
    return {
        label: 'Ambil',
        className: 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border border-paper bg-cultured text-spanish-strong'
    };
}
const STATUS_BADGE_CLASS_MAP = {
    PENDING: 'border-amber-200 bg-amber-50 text-amber-800',
    DIPROSES: 'border-sky-200 bg-sky-50 text-sky-800',
    SELESAI: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    DIBATALKAN: 'border-rose-200 bg-rose-50 text-rose-800'
};
function getStatusBadgeMeta(status) {
    return {
        label: status,
        className: `px-2 py-0.5 rounded-full text-[10px] font-semibold border ${STATUS_BADGE_CLASS_MAP[status]}`
    };
}
function getRolePermissions(role) {
    const isKitchen = role === 'DAPUR';
    return {
        canAccessOrderInput: !isKitchen,
        canAccessMenuCrud: !isKitchen,
        canAccessOwnerSummary: !isKitchen,
        canAccessReceiptSettings: !isKitchen,
        canEditOrPayOrder: !isKitchen
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/utils/oderCalculations.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "buildCartFromOrder",
    ()=>buildCartFromOrder,
    "buildOrderItemsFromCart",
    ()=>buildOrderItemsFromCart,
    "buildOwnerTrendBuckets",
    ()=>buildOwnerTrendBuckets,
    "calculateCategoryRevenueMix",
    ()=>calculateCategoryRevenueMix,
    "calculateChannelRevenueBreakdown",
    ()=>calculateChannelRevenueBreakdown,
    "calculateOrderTotal",
    ()=>calculateOrderTotal,
    "calculatePaymentMethodBreakdown",
    ()=>calculatePaymentMethodBreakdown,
    "filterAndSortQueueOrders",
    ()=>filterAndSortQueueOrders,
    "generateNextCategoryId",
    ()=>generateNextCategoryId,
    "generateNextMenuId",
    ()=>generateNextMenuId,
    "generateNextOrderId",
    ()=>generateNextOrderId,
    "getLontongPrice",
    ()=>getLontongPrice,
    "getOrderBaseQuantities",
    ()=>getOrderBaseQuantities,
    "getOrderBundleTotals",
    ()=>getOrderBundleTotals,
    "getOrderItemsSummary",
    ()=>getOrderItemsSummary,
    "getOrderStatusCounts",
    ()=>getOrderStatusCounts,
    "getOrdersByOwnerPeriod",
    ()=>getOrdersByOwnerPeriod,
    "getOwnerSummaryMetrics",
    ()=>getOwnerSummaryMetrics,
    "getQueueProductionSummary",
    ()=>getQueueProductionSummary,
    "getSatePrice",
    ()=>getSatePrice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/src/data/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/menu.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$presets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/presets.ts [app-client] (ecmascript)");
;
function getSatePrice(menuItems) {
    const item = menuItems.find((m)=>m.id === 'MNU-01');
    return item ? item.price : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_SATE_UNIT_PRICE"];
}
function getLontongPrice(menuItems) {
    const item = menuItems.find((m)=>m.id === 'MNU-02');
    return item ? item.price : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$menu$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_LONTONG_UNIT_PRICE"];
}
function getOrderBundleTotals(order, menuItems) {
    return (order.addons ?? []).reduce((totals, addon)=>{
        const matchedMenu = addon.menuId ? menuItems.find((m)=>m.id === addon.menuId) : undefined;
        const unitSate = addon.sateQty ?? matchedMenu?.sateQty ?? 0;
        const unitLontong = addon.lontongQty ?? matchedMenu?.lontongQty ?? 0;
        return {
            sateQty: totals.sateQty + unitSate * addon.qty,
            lontongQty: totals.lontongQty + unitLontong * addon.qty
        };
    }, {
        sateQty: 0,
        lontongQty: 0
    });
}
function getOrderBaseQuantities(order, menuItems) {
    const bundles = getOrderBundleTotals(order, menuItems);
    return {
        sateQty: Math.max(0, (order.sateQty || 0) - bundles.sateQty),
        lontongQty: Math.max(0, (order.lontongQty || 0) - bundles.lontongQty)
    };
}
function buildOrderItemsFromCart(cart, menuItems) {
    const baseSateQty = cart['MNU-01'] ?? 0;
    const baseLontongQty = cart['MNU-02'] ?? 0;
    const addons = [];
    Object.entries(cart).forEach(([menuId, qty])=>{
        if (menuId !== 'MNU-01' && menuId !== 'MNU-02' && qty > 0) {
            const menu = menuItems.find((m)=>m.id === menuId);
            if (menu) {
                addons.push({
                    menuId: menu.id,
                    name: menu.name,
                    price: menu.price,
                    qty,
                    sateQty: menu.sateQty ?? 0,
                    lontongQty: menu.lontongQty ?? 0
                });
            }
        }
    });
    const bundles = getOrderBundleTotals({
        addons
    }, menuItems);
    return {
        addons,
        sateQty: baseSateQty + bundles.sateQty,
        lontongQty: baseLontongQty + bundles.lontongQty
    };
}
function buildCartFromOrder(order, menuItems) {
    const cart = {};
    const base = getOrderBaseQuantities(order, menuItems);
    if (base.sateQty > 0) cart['MNU-01'] = base.sateQty;
    if (base.lontongQty > 0) cart['MNU-02'] = base.lontongQty;
    (order.addons ?? []).forEach((addon)=>{
        cart[addon.menuId] = addon.qty;
    });
    return cart;
}
function getOrderItemsSummary(order, menuItems) {
    const base = getOrderBaseQuantities(order, menuItems);
    const items = [];
    if (base.sateQty > 0) items.push(`${base.sateQty} Tusuk Sate Ayam`);
    if (base.lontongQty > 0) items.push(`${base.lontongQty} Lontong`);
    (order.addons ?? []).forEach((addon)=>{
        items.push(`${addon.qty}x ${addon.name}`);
    });
    return items.length > 0 ? items.join(' • ') : 'Tidak ada rincian item';
}
function calculateOrderTotal(order, menuItems) {
    const base = getOrderBaseQuantities(order, menuItems);
    const sateSum = base.sateQty * getSatePrice(menuItems);
    const lontongSum = base.lontongQty * getLontongPrice(menuItems);
    const addonsSum = (order.addons ?? []).reduce((acc, addon)=>acc + addon.qty * addon.price, 0);
    return sateSum + lontongSum + addonsSum;
}
function getQueueProductionSummary(orders, menuItems) {
    const activeOrders = orders.filter((o)=>o.status === 'PENDING' || o.status === 'DIPROSES');
    const validOrders = orders.filter((o)=>o.status !== 'DIBATALKAN');
    return {
        activeOrderCount: activeOrders.length,
        totalSate: activeOrders.reduce((sum, o)=>sum + o.sateQty, 0),
        totalLontong: activeOrders.reduce((sum, o)=>sum + o.lontongQty, 0),
        totalAddons: activeOrders.reduce((sum, o)=>sum + (o.addons ?? []).reduce((a, x)=>a + x.qty, 0), 0),
        paidRevenue: validOrders.filter((o)=>o.paymentStatus === 'LUNAS').reduce((sum, o)=>sum + calculateOrderTotal(o, menuItems), 0),
        unpaidCount: validOrders.filter((o)=>o.paymentStatus !== 'LUNAS').length
    };
}
function filterAndSortQueueOrders(orders, sourceFilter, searchQuery) {
    const query = searchQuery.toLowerCase().trim();
    return orders.filter((o)=>{
        const matchSrc = sourceFilter === 'ALL' || o.source === sourceFilter;
        const matchSearch = !query || o.customerName.toLowerCase().includes(query) || o.id.toLowerCase().includes(query);
        return matchSrc && matchSearch;
    }).sort((a, b)=>a.pickupTime.localeCompare(b.pickupTime));
}
function getOrderStatusCounts(orders) {
    return {
        ALL: orders.length,
        PENDING: orders.filter((o)=>o.status === 'PENDING').length,
        DIPROSES: orders.filter((o)=>o.status === 'DIPROSES').length,
        SELESAI: orders.filter((o)=>o.status === 'SELESAI').length,
        DIBATALKAN: orders.filter((o)=>o.status === 'DIBATALKAN').length
    };
}
function getOrdersByOwnerPeriod(period, orders, historicalOrders) {
    const todayOrders = orders.map((o)=>({
            ...o,
            date: o.date || __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$presets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEMO_REFERENCE_DATE"]
        }));
    if (period === 'DAILY') {
        return {
            label: `Hari Ini • ${__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$presets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEMO_REFERENCE_DATE_LABEL"]}`,
            subtitle: `Menampilkan seluruh transaksi pada periode Harian (${__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$presets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEMO_REFERENCE_DATE_LABEL"]}).`,
            list: todayOrders
        };
    }
    if (period === 'WEEKLY') {
        const weekHist = historicalOrders.filter((o)=>o.date >= __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$presets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEMO_WEEK_START_DATE"]);
        return {
            label: 'Minggu Ini • 13 – 19 Nov 2026',
            subtitle: 'Rekap transaksi 7 hari terakhir (13 – 19 Nov 2026).',
            list: [
                ...todayOrders,
                ...weekHist
            ]
        };
    }
    return {
        label: 'Bulan Ini • November 2026',
        subtitle: 'Rekap transaksi akumulatif bulan November 2026.',
        list: [
            ...todayOrders,
            ...historicalOrders
        ]
    };
}
function getOwnerSummaryMetrics(periodOrders, menuItems) {
    const validOrders = periodOrders.filter((o)=>o.status !== 'DIBATALKAN');
    const paidOrders = validOrders.filter((o)=>o.paymentStatus === 'LUNAS');
    const unpaidOrders = validOrders.filter((o)=>o.paymentStatus !== 'LUNAS');
    const paidRevenue = paidOrders.reduce((sum, o)=>sum + calculateOrderTotal(o, menuItems), 0);
    const unpaidRevenue = unpaidOrders.reduce((sum, o)=>sum + calculateOrderTotal(o, menuItems), 0);
    return {
        paidRevenue,
        unpaidRevenue,
        totalSate: validOrders.reduce((sum, o)=>sum + o.sateQty, 0),
        totalLontong: validOrders.reduce((sum, o)=>sum + o.lontongQty, 0),
        totalAddons: validOrders.reduce((sum, o)=>sum + (o.addons ?? []).reduce((a, x)=>a + x.qty, 0), 0),
        validTxCount: validOrders.length,
        waCount: validOrders.filter((o)=>o.source === 'WA_AI').length,
        onsiteCount: validOrders.filter((o)=>o.source === 'ON_SITE').length,
        avgOrderValue: validOrders.length > 0 ? Math.round((paidRevenue + unpaidRevenue) / validOrders.length) : 0,
        revisionCount: periodOrders.reduce((sum, o)=>sum + (o.revisionCount || 0), 0),
        cancelCount: periodOrders.filter((o)=>o.status === 'DIBATALKAN').length
    };
}
function buildOwnerTrendBuckets(period, validOrders, menuItems) {
    const sumBucket = (label, matched)=>({
            label,
            rev: matched.reduce((s, o)=>s + calculateOrderTotal(o, menuItems), 0),
            sate: matched.reduce((s, o)=>s + o.sateQty, 0),
            lontong: matched.reduce((s, o)=>s + o.lontongQty, 0)
        });
    if (period === 'DAILY') {
        return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$presets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAILY_TREND_SLOTS"].map((slot)=>{
            const matched = validOrders.filter((o)=>o.pickupTime >= slot.min && o.pickupTime <= slot.max);
            return sumBucket(slot.label, matched);
        });
    }
    if (period === 'WEEKLY') {
        return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$presets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WEEKLY_TREND_DAYS"].map((day)=>{
            const matched = validOrders.filter((o)=>o.date === day.date);
            return sumBucket(day.label, matched);
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$presets$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MONTHLY_TREND_WEEKS"].map((week)=>{
        const matched = validOrders.filter((o)=>o.date >= week.min && o.date <= week.max);
        return sumBucket(week.label, matched);
    });
}
function calculateChannelRevenueBreakdown(validOrders, menuItems) {
    const waRev = validOrders.filter((o)=>o.source === 'WA_AI').reduce((sum, o)=>sum + calculateOrderTotal(o, menuItems), 0);
    const onsiteRev = validOrders.filter((o)=>o.source === 'ON_SITE').reduce((sum, o)=>sum + calculateOrderTotal(o, menuItems), 0);
    const combined = waRev + onsiteRev;
    const totalSafe = Math.max(1, combined);
    const waPct = Math.round(waRev / totalSafe * 100);
    return {
        waRev,
        onsiteRev,
        waPct,
        onsitePct: combined > 0 ? 100 - waPct : 0
    };
}
function calculatePaymentMethodBreakdown(validOrders, menuItems) {
    const methods = [
        'TUNAI',
        'QRIS',
        'TRANSFER'
    ];
    const paidOrders = validOrders.filter((o)=>o.paymentStatus === 'LUNAS');
    const totalPaidAmt = Math.max(1, paidOrders.reduce((s, o)=>s + calculateOrderTotal(o, menuItems), 0));
    return methods.map((method)=>{
        const amount = paidOrders.filter((o)=>o.paymentMethod === method).reduce((s, o)=>s + calculateOrderTotal(o, menuItems), 0);
        return {
            label: method,
            amount,
            percentage: paidOrders.length > 0 ? Math.round(amount / totalPaidAmt * 100) : 0
        };
    });
}
function calculateCategoryRevenueMix(validOrders, categories, menuItems) {
    const catTotals = {};
    categories.forEach((cat)=>{
        catTotals[cat.name] = 0;
    });
    const sateCat = menuItems.find((m)=>m.id === 'MNU-01')?.category ?? 'Makanan Utama';
    const lontongCat = menuItems.find((m)=>m.id === 'MNU-02')?.category ?? 'Pelengkap';
    const satePrice = getSatePrice(menuItems);
    const lontongPrice = getLontongPrice(menuItems);
    validOrders.forEach((order)=>{
        const base = getOrderBaseQuantities(order, menuItems);
        catTotals[sateCat] = (catTotals[sateCat] ?? 0) + base.sateQty * satePrice;
        catTotals[lontongCat] = (catTotals[lontongCat] ?? 0) + base.lontongQty * lontongPrice;
        (order.addons ?? []).forEach((addon)=>{
            const menuObj = menuItems.find((m)=>m.id === addon.menuId);
            const catName = menuObj?.category ?? 'Snack';
            catTotals[catName] = (catTotals[catName] ?? 0) + addon.qty * addon.price;
        });
    });
    const grandTotal = Math.max(1, Object.values(catTotals).reduce((sum, val)=>sum + val, 0));
    return Object.entries(catTotals).map(([label, amount])=>({
            label,
            amount,
            percentage: Math.round(amount / grandTotal * 100)
        }));
}
function generateNextOrderId(currentOrdersCount) {
    return `ORD-${105 + currentOrdersCount}`;
}
function generateNextMenuId(menuItems) {
    const maxNumber = menuItems.reduce((highest, item)=>Math.max(highest, Number(item.id.replace('MNU-', '')) || 0), 0);
    return `MNU-${String(maxNumber + 1).padStart(2, '0')}`;
}
function generateNextCategoryId(currentCategoriesCount) {
    return `CAT-0${currentCategoriesCount + 1}`;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/frontend/src/utils/receipt.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "buildReceiptStructuredData",
    ()=>buildReceiptStructuredData,
    "reorderReceiptBlocks",
    ()=>reorderReceiptBlocks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/src/data/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/data/receipt.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/src/utils/oderCalculations.ts [app-client] (ecmascript)");
;
;
function buildReceiptStructuredData(order, config, menuItems, isPaidOverride = null) {
    const isPaid = isPaidOverride !== null ? isPaidOverride : order.paymentStatus === 'LUNAS';
    const base = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getOrderBaseQuantities"])(order, menuItems);
    const satePrice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSatePrice"])(menuItems);
    const lontongPrice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLontongPrice"])(menuItems);
    const lines = [];
    if (base.sateQty > 0) {
        lines.push({
            label: `${base.sateQty}x Sate Ayam`,
            subtotal: base.sateQty * satePrice
        });
    }
    if (base.lontongQty > 0) {
        lines.push({
            label: `${base.lontongQty}x Lontong`,
            subtotal: base.lontongQty * lontongPrice
        });
    }
    (order.addons ?? []).forEach((addon)=>{
        lines.push({
            label: `${addon.qty}x ${addon.name}`,
            subtotal: addon.qty * addon.price
        });
    });
    const paymentMethodLabel = order.paymentMethod && order.paymentMethod !== '-' ? order.paymentMethod : 'TUNAI';
    return {
        orderId: order.id,
        dateDisplay: order.date || '19/11/2026',
        customerName: order.customerName,
        pickupTime: order.pickupTime,
        sourceLabel: order.source === 'WA_AI' ? 'WA Pre-Order' : 'On-Site Toko',
        lines,
        total: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$utils$2f$oderCalculations$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateOrderTotal"])(order, menuItems),
        notes: order.notes ?? '',
        isPaid,
        paymentMethodLabel,
        statusText: isPaid ? `LUNAS (${paymentMethodLabel})` : 'BELUM LUNAS',
        blockOrder: config.blockOrder.length > 0 ? config.blockOrder : [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$src$2f$data$2f$receipt$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_RECEIPT_BLOCK_ORDER"]
        ]
    };
}
function reorderReceiptBlocks(blockOrder, fromIdx, toIdx) {
    if (fromIdx < 0 || toIdx < 0 || fromIdx >= blockOrder.length || toIdx >= blockOrder.length || fromIdx === toIdx) {
        return blockOrder;
    }
    const next = [
        ...blockOrder
    ];
    const [moved] = next.splice(fromIdx, 1);
    if (!moved) return blockOrder;
    next.splice(toIdx, 0, moved);
    return next;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[turbopack]/shared/module-cache.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "cache",
    ()=>cache
]);
'use turbopack: no side effects';
const moduleCache = __turbopack_context__.c;
/**
 * Property keys always reach a `Proxy` trap as strings, but `ModuleId` is
 * `string | number` and the id kind is fixed for a build: either every id is a
 * number or every id is a string. Detect this by testing our own id.
 */ const idsAreNumeric = typeof __turbopack_context__.m.id === 'number';
// Coerce a string object propty to a ModuleId so it can match the cache.
function toKey(key) {
    if (!idsAreNumeric) return key;
    // A non-canonical spelling (`"0123"`, `"1e3"`, `" 1"`) is not any module's
    // id, so leave it as a string: it will simply miss, as it would have against
    // the object cache.  Without this "1x" would coerce to 1 which might match a module, incorrectly
    const numeric = Number(key);
    return String(numeric) === key ? numeric : key;
}
const cache = new Proxy(// Use an empty object as the 'target' so we can implement ownKeys
{}, {
    get (_target, key) {
        if (typeof key !== 'string') return undefined;
        return moduleCache.get(toKey(key));
    },
    set (_target, key, value) {
        if (typeof key !== 'string') return false;
        moduleCache.set(toKey(key), value);
        return true;
    },
    has (_target, key) {
        return typeof key === 'string' && moduleCache.has(toKey(key));
    },
    deleteProperty (_target, key) {
        if (typeof key !== 'string') return false;
        moduleCache.delete(toKey(key));
        return true;
    },
    ownKeys () {
        return Array.from(moduleCache.keys(), String);
    },
    // `ownKeys` alone is not enough: `Object.keys()` filters by enumerability, so
    // it invokes this trap for every key returned above.
    getOwnPropertyDescriptor (_target, key) {
        if (typeof key !== 'string') return undefined;
        const id = toKey(key);
        if (!moduleCache.has(id)) return undefined;
        return {
            value: moduleCache.get(id),
            writable: true,
            enumerable: true,
            configurable: true
        };
    }
});
})]);})()

//# sourceMappingURL=%5Broot-of-the-server%5D__0qgugt7lkol5s._.js.map