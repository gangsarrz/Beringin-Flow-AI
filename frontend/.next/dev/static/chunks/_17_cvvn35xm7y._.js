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
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useRouterBFCache", {
    enumerable: true,
    get: function() {
        return useRouterBFCache;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
// When the flag is disabled, only track the currently active tree
const MAX_BF_CACHE_ENTRIES = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 1;
function useRouterBFCache(activeTree, activeRenderTree, activeStateKey) {
    // The currently active entry. The entries form a linked list, sorted in
    // order of most recently active. This allows us to reuse parts of the list
    // without cloning, unless there's a reordering or removal.
    // TODO: Once we start tracking back/forward history at each route level,
    // we should use the history order instead. In other words, when traversing
    // to an existing entry as a result of a popstate event, we should maintain
    // the existing order instead of moving it to the front of the list. I think
    // an initial implementation of this could be to pass an incrementing id
    // to history.pushState/replaceState, then use that here for ordering.
    const [prevActiveEntry, setPrevActiveEntry] = (0, _react.useState)(()=>{
        const initialEntry = {
            tree: activeTree,
            renderTree: activeRenderTree,
            stateKey: activeStateKey,
            next: null
        };
        return initialEntry;
    });
    if (prevActiveEntry.tree === activeTree) {
        // Fast path. The active tree hasn't changed, so we can reuse the
        // existing state.
        return prevActiveEntry;
    }
    // The route tree changed. Note that this doesn't mean that the tree changed
    // *at this level* — the change may be due to a child route. Either way, we
    // need to either add or update the router tree in the bfcache.
    //
    // The rest of the code looks more complicated than it actually is because we
    // can't mutate the state in place; we have to copy-on-write.
    // Create a new entry for the active cache key. This is the head of the new
    // linked list.
    const newActiveEntry = {
        tree: activeTree,
        renderTree: activeRenderTree,
        stateKey: activeStateKey,
        next: null
    };
    // We need to append the old list onto the new list. If the head of the new
    // list was already present in the cache, then we'll need to clone everything
    // that came before it. Then we can reuse the rest.
    let n = 1;
    let oldEntry = prevActiveEntry;
    let clonedEntry = newActiveEntry;
    while(oldEntry !== null && n < MAX_BF_CACHE_ENTRIES){
        if (oldEntry.stateKey === activeStateKey) {
            // Fast path. This entry in the old list that corresponds to the key that
            // is now active. We've already placed a clone of this entry at the front
            // of the new list. We can reuse the rest of the old list without cloning.
            // NOTE: We don't need to worry about eviction in this case because we
            // haven't increased the size of the cache, and we assume the max size
            // is constant across renders. If we were to change it to a dynamic limit,
            // then the implementation would need to account for that.
            clonedEntry.next = oldEntry.next;
            break;
        } else {
            // Clone the entry and append it to the list.
            n++;
            const entry = {
                tree: oldEntry.tree,
                renderTree: oldEntry.renderTree,
                stateKey: oldEntry.stateKey,
                next: null
            };
            clonedEntry.next = entry;
            clonedEntry = entry;
        }
        oldEntry = oldEntry.next;
    }
    setPrevActiveEntry(newActiveEntry);
    return newActiveEntry;
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// Browser variant of `./client-boundary-params`. In the browser the params and
// searchParams are created at render time rather than dynamically tracked.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createClientParams: null,
    createClientSearchParams: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createClientParams: function() {
        return _paramsbrowser.createRenderParamsFromClient;
    },
    createClientSearchParams: function() {
        return _searchparamsbrowser.createRenderSearchParamsFromClient;
    }
});
const _paramsbrowser = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)");
const _searchparamsbrowser = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/client-page.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientPageRoot", {
    enumerable: true,
    get: function() {
        return ClientPageRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientPageRoot({ Component, serverProvidedParams }) {
    let searchParams;
    let params;
    if (serverProvidedParams !== null) {
        searchParams = serverProvidedParams.searchParams;
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params as
        // props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
        // This is an intentional behavior change: when Cache Components is enabled,
        // client segments receive the "canonical" search params, not the
        // rewritten ones. Users should either call useSearchParams directly or pass
        // the rewritten ones in from a Server Component.
        // TODO: Log a deprecation error when this object is accessed
        searchParams = (0, _routeparams.urlSearchParamsToParsedUrlQuery)((0, _react.use)(_hooksclientcontextsharedruntime.SearchParamsContext));
    }
    const clientSearchParams = (0, _clientboundaryparams.createClientSearchParams)(searchParams);
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        params: clientParams,
        searchParams: clientSearchParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/client-segment.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientSegmentRoot", {
    enumerable: true,
    get: function() {
        return ClientSegmentRoot;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _react = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
const _clientboundaryparams = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/client-boundary-params.browser.js [app-client] (ecmascript)");
function ClientSegmentRoot({ Component, slots, serverProvidedParams }) {
    let params;
    if (serverProvidedParams !== null) {
        params = serverProvidedParams.params;
    } else {
        // When Cache Components is enabled, the server does not pass the params
        // as props; they are parsed on the client and passed via context.
        const layoutRouterContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
        params = layoutRouterContext !== null ? layoutRouterContext.parentParams : {};
    }
    const clientParams = (0, _clientboundaryparams.createClientParams)(params);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(Component, {
        ...slots,
        params: clientParams
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return _impl.InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return _impl.PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return _impl.RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return _impl.SlotMarker;
    }
});
const _impl = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)");
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/instant-validation/impl.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InstantValidationBoundaryContext: null,
    PlaceValidationBoundaryBelowThisLevel: null,
    RenderValidationBoundaryAtThisLevel: null,
    SlotMarker: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InstantValidationBoundaryContext: function() {
        return InstantValidationBoundaryContext;
    },
    PlaceValidationBoundaryBelowThisLevel: function() {
        return PlaceValidationBoundaryBelowThisLevel;
    },
    RenderValidationBoundaryAtThisLevel: function() {
        return RenderValidationBoundaryAtThisLevel;
    },
    SlotMarker: function() {
        return SlotMarker;
    }
});
const InstantValidationBoundaryContext = null;
const PlaceValidationBoundaryBelowThisLevel = null;
const RenderValidationBoundaryAtThisLevel = null;
const SlotMarker = null;
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/layout-router.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    LoadingBoundaryProvider: null,
    default: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    LoadingBoundaryProvider: function() {
        return LoadingBoundaryProvider;
    },
    /**
 * OuterLayoutRouter handles the current segment as well as <Offscreen> rendering of other segments.
 * It can be rendered next to each other with a different `parallelRouterKey`, allowing for Parallel routes.
 */ default: function() {
        return OuterLayoutRouter;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/.bun/@swc+helpers@0.5.24/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _unresolvedthenable = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/unresolved-thenable.js [app-client] (ecmascript)");
const _errorboundary = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/error-boundary.js [app-client] (ecmascript)");
const _disablesmoothscroll = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)");
const _redirectboundary = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/redirect-boundary.js [app-client] (ecmascript)");
const _errorboundary1 = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/http-access-fallback/error-boundary.js [app-client] (ecmascript)");
const _boundary = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/instant-validation/boundary.js [app-client] (ecmascript)");
const _createsegmentkey = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/router-reducer/create-segment-key.browser.js [app-client] (ecmascript)");
const _bfcachestatemanager = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/bfcache-state-manager.js [app-client] (ecmascript)");
const _apppaths = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/router/utils/app-paths.js [app-client] (ecmascript)");
const _hooksclientcontextsharedruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/hooks-client-context.shared-runtime.js [app-client] (ecmascript)");
const _routeparams = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/route-params.js [app-client] (ecmascript)");
const _rendertree = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/render-tree.js [app-client] (ecmascript)");
/**
 * Resolve the root scroll padding used by the viewport check.
 *
 * Computed lengths serialize as pixels, but percentages remain relative to
 * the scrollport. Preserve the existing behavior for values that still
 * contain unresolved CSS math.
 */ function getScrollPaddingTopInPixels(htmlElement, viewportHeight) {
    const scrollPaddingTop = getComputedStyle(htmlElement).scrollPaddingTop;
    const value = Number.parseFloat(scrollPaddingTop);
    if (!Number.isFinite(value) || value < 0) {
        return 0;
    }
    if (scrollPaddingTop.endsWith('px')) {
        return value;
    }
    if (scrollPaddingTop.endsWith('%')) {
        return value / 100 * viewportHeight;
    }
    return 0;
}
/**
 * Check where the top corner of the HTMLElement is relative to the usable
 * viewport.
 *
 * Scroll padding is resolved lazily so an empty Fragment does not trigger a
 * computed style read. The caller caches the value for the second check.
 */ function getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) {
    const rects = instance.getClientRects();
    if (rects.length === 0) {
        return 0;
    }
    let elementTop = Number.POSITIVE_INFINITY;
    for(let i = 0; i < rects.length; i++){
        const rect = rects[i];
        if (rect.top < elementTop) {
            elementTop = rect.top;
        }
    }
    return elementTop >= getScrollPaddingTop() && elementTop <= viewportHeight ? 1 : 2;
}
/**
 * Find the DOM node for a hash fragment.
 * If `top` the page has to scroll to the top of the page. This mirrors the browser's behavior.
 * If the hash fragment is an id, the page has to scroll to the element with that id.
 * If the hash fragment is a name, the page has to scroll to the first element with that name.
 */ function getHashFragmentDomNode(hashFragment) {
    // If the hash fragment is `top` the page has to scroll to the top of the page.
    if (hashFragment === 'top') {
        return document.body;
    }
    // If the hash fragment is an id, the page has to scroll to the element with that id.
    return document.getElementById(hashFragment) ?? // If the hash fragment is a name, the page has to scroll to the first element with that name.
    document.getElementsByName(hashFragment)[0] ?? null;
}
/**
 * Uses Fragment refs for scrolling.
 * Does not focus the first host descendant.
 */ function InnerScrollHandler(props) {
    const childrenRef = _react.default.useRef(null);
    (0, _react.useLayoutEffect)(()=>{
        const { scrollRef: scrollHandlerRef, renderTree } = props;
        const scrollRef = scrollHandlerRef.forceScroll ? scrollHandlerRef.scrollRef : renderTree.data.scrollRef;
        if (scrollRef === null || !scrollRef.current) return;
        let instance = null;
        const hashFragment = scrollHandlerRef.hashFragment;
        if (hashFragment) {
            instance = getHashFragmentDomNode(hashFragment);
            if (instance === null) {
                // A missing hash target is still a handled scroll intent. Do not
                // fall back to the route Fragment or leave the intent pending.
                scrollRef.current = false;
                scrollHandlerRef.onlyHashChange = false;
                scrollHandlerRef.hashFragment = null;
                return;
            }
        } else {
            instance = childrenRef.current;
        }
        // If there is no DOM node this layout-router level is skipped. It'll be handled higher-up in the tree.
        if (instance === null) {
            return;
        }
        let didHandleScroll = false;
        (0, _disablesmoothscroll.disableSmoothScrollDuringRouteTransition)(()=>{
            const htmlElement = document.documentElement;
            let viewportHeight = null;
            let initialTargetState = null;
            let scrollPaddingTop = null;
            const getScrollPaddingTop = ()=>{
                if (scrollPaddingTop === null) {
                    // Reuse the style and layout update from the geometry read.
                    scrollPaddingTop = getScrollPaddingTopInPixels(htmlElement, viewportHeight);
                }
                return scrollPaddingTop;
            };
            if (!hashFragment) {
                // Store the current viewport height because reading `clientHeight` causes a reflow,
                // and it won't change during this function.
                viewportHeight = htmlElement.clientHeight;
                initialTargetState = getScrollTargetState(instance, viewportHeight, getScrollPaddingTop);
                // An empty Fragment is not a scroll target. In particular, avoid
                // React's sibling fallback and leave the scroll signal available
                // for another changed segment.
                if (initialTargetState === 0) {
                    return;
                }
            }
            didHandleScroll = true;
            // Mark as scrolled so no other segment scrolls for this navigation.
            scrollRef.current = false;
            // This handler intentionally leaves focus untouched; resetting focus on
            // navigation is deferred.
            // In case of hash scroll, we only need to scroll the element into view
            if (hashFragment) {
                instance.scrollIntoView();
                return;
            }
            // If the element's top edge is already in the viewport, exit early.
            if (initialTargetState === 1) {
                return;
            }
            // Otherwise, try scrolling go the top of the document to be backward compatible with pages
            // scrollIntoView() called on `<html/>` element scrolls horizontally on chrome and firefox (that shouldn't happen)
            // We could use it to scroll horizontally following RTL but that also seems to be broken - it will always scroll left
            // scrollLeft = 0 also seems to ignore RTL and manually checking for RTL is too much hassle so we will scroll just vertically
            htmlElement.scrollTop = 0;
            // Scroll to domNode if domNode is not in viewport when scrolled to top of document
            if (getScrollTargetState(instance, viewportHeight, getScrollPaddingTop) === 2) {
                // Scroll into view doesn't scroll horizontally by default when not needed
                instance.scrollIntoView();
            }
        }, {
            // We will force layout by querying domNode position
            dontForceLayout: true,
            onlyHashChange: scrollHandlerRef.onlyHashChange
        });
        if (!didHandleScroll) {
            return;
        }
        // Mutate after scrolling so that it can be read by `disableSmoothScrollDuringRouteTransition`
        scrollHandlerRef.onlyHashChange = false;
        scrollHandlerRef.hashFragment = null;
    }, // but be prepared for lots of manual testing.
    undefined);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Fragment, {
        ref: childrenRef,
        children: props.children
    });
}
function ScrollHandler({ children, renderTree }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerScrollHandler, {
        scrollRef: context.scrollRef,
        renderTree: renderTree,
        children: children
    });
}
/**
 * InnerLayoutRouter handles rendering the provided segment based on the cache.
 */ function InnerLayoutRouter({ tree, segmentPath, debugNameContext, renderTree, params, url, isActive }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.GlobalLayoutRouterContext);
    const parentNavPromises = (0, _react.useContext)(_hooksclientcontextsharedruntime.NavigationPromisesContext);
    if (!context) {
        throw new Error('invariant global layout router not mounted');
    }
    // `rsc` represents the renderable node for this segment.
    // If this segment has a `prefetchRsc`, it's the statically prefetched data.
    // We should use that on initial render instead of `rsc`. Then we'll switch
    // to `rsc` when the dynamic response streams in.
    //
    // If no prefetch data is available, then we go straight to rendering `rsc`.
    const resolvedPrefetchRsc = renderTree.data.prefetchRsc !== null ? renderTree.data.prefetchRsc : renderTree.data.rsc;
    // We use `useDeferredValue` to handle switching between the prefetched and
    // final values. The second argument is returned on initial render, then it
    // re-renders with the first argument.
    const rsc = (0, _react.useDeferredValue)(renderTree.data.rsc, resolvedPrefetchRsc);
    // `rsc` is either a React node or a promise for a React node, except we
    // special case `null` to represent that this segment's data is missing. If
    // it's a promise, we need to unwrap it so we can determine whether or not the
    // data is missing.
    let resolvedRsc;
    if ((0, _rendertree.isDeferredRsc)(rsc)) {
        const unwrappedRsc = (0, _react.use)(rsc);
        if (unwrappedRsc === null) {
            // If the promise was resolved to `null`, it means the data for this
            // segment was not returned by the server. Suspend indefinitely. When this
            // happens, the router is responsible for triggering a new state update to
            // un-suspend this segment.
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = unwrappedRsc;
    } else {
        // This is not a deferred RSC promise. Don't need to unwrap it.
        if (rsc === null) {
            (0, _react.use)(_unresolvedthenable.unresolvedThenable);
        }
        resolvedRsc = rsc;
    }
    // In dev, we create a NavigationPromisesContext containing the instrumented promises that provide
    // `useSelectedLayoutSegment` and `useSelectedLayoutSegments`.
    // Promises are cached outside of render to survive suspense retries.
    let navigationPromises = null;
    if ("TURBOPACK compile-time truthy", 1) {
        const { createNestedLayoutNavigationPromises } = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/navigation-devtools.js [app-client] (ecmascript)");
        navigationPromises = createNestedLayoutNavigationPromises(tree, parentNavPromises);
    }
    let children = resolvedRsc;
    if (navigationPromises) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_hooksclientcontextsharedruntime.NavigationPromisesContext.Provider, {
            value: navigationPromises,
            children: resolvedRsc
        });
    }
    children = /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: tree,
            parentRenderTree: renderTree,
            parentSegmentPath: segmentPath,
            parentParams: params,
            // This is always set to null as we enter a child segment. It's
            // populated by LoadingBoundaryProvider the next time we reach a
            // loading boundary.
            parentLoadingData: null,
            debugNameContext: debugNameContext,
            // TODO-APP: overriding of url for parallel routes
            url: url,
            isActive: isActive
        },
        children: children
    });
    return children;
}
function LoadingBoundaryProvider({ loading, children }) {
    // Provides the data needed to render a loading.tsx boundary, via context.
    //
    // loading.tsx creates a Suspense boundary around each of a layout's child
    // slots. (Might be bit confusing to think about the data flow, but: if
    // loading.tsx and layout.tsx are in the same directory, they are assigned
    // to the same render tree.)
    //
    // This provider component does not render the Suspense boundary directly;
    // that's handled by LoadingBoundary.
    //
    // TODO: For simplicity, we should combine this provider with LoadingBoundary
    // and render the Suspense boundary directly. The only real benefit of doing
    // it separately is so that when there are multiple parallel routes, we only
    // send the boundary data once, rather than once per child. But that's a
    // negligible benefit and can be achieved via caching instead.
    const parentContext = (0, _react.use)(_approutercontextsharedruntime.LayoutRouterContext);
    if (parentContext === null) {
        return children;
    }
    // All values except for parentLoadingData are the same as the parent context.
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_approutercontextsharedruntime.LayoutRouterContext.Provider, {
        value: {
            parentTree: parentContext.parentTree,
            parentRenderTree: parentContext.parentRenderTree,
            parentSegmentPath: parentContext.parentSegmentPath,
            parentParams: parentContext.parentParams,
            parentLoadingData: loading,
            debugNameContext: parentContext.debugNameContext,
            url: parentContext.url,
            isActive: parentContext.isActive
        },
        children: children
    });
}
/**
 * Renders suspense boundary with the provided "loading" property as the fallback.
 * If no loading property is provided it renders the children without a suspense boundary.
 */ function LoadingBoundary({ name, loading, children }) {
    // TODO: For LoadingBoundary, and the other built-in boundary types, don't
    // wrap in an extra function component if no user-defined boundary is
    // provided. In other words, inline this conditional wrapping logic into
    // the parent component. More efficient and keeps unnecessary junk out of
    // the component stack.
    if (loading !== null) {
        const loadingRsc = loading[0];
        const loadingStyles = loading[1];
        const loadingScripts = loading[2];
        return /*#__PURE__*/ (0, _jsxruntime.jsx)(_react.Suspense, {
            name: name,
            fallback: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_jsxruntime.Fragment, {
                children: [
                    loadingStyles,
                    loadingScripts,
                    loadingRsc
                ]
            }),
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
function OuterLayoutRouter({ parallelRouterKey, error, errorStyles, errorScripts, templateStyles, templateScripts, template, notFound, forbidden, unauthorized, segmentViewBoundaries }) {
    const context = (0, _react.useContext)(_approutercontextsharedruntime.LayoutRouterContext);
    if (!context) {
        throw new Error('invariant expected layout router to be mounted');
    }
    const { parentTree, parentRenderTree, parentSegmentPath, parentParams, parentLoadingData, url, isActive, debugNameContext } = context;
    // Get the render tree for this segment by reading it from the parent segment's
    // child map.
    const parentTreeSegment = parentTree[0];
    const segmentPath = parentSegmentPath === null ? // the code. We should clean this up.
    [
        parallelRouterKey
    ] : parentSegmentPath.concat([
        parentTreeSegment,
        parallelRouterKey
    ]);
    // The "state" key of a segment is the one passed to React. In the browser it
    // represents the identity of the UI tree. Whenever the state key changes,
    // the tree is recreated and the state is reset. In the App Router model,
    // search params do not cause state to be lost, so two segments with the same
    // segment path but different search params should have the same state key.
    // On the server, the key describes the segment's structure instead, so it
    // stays the same when unknown params become known during HTML resume.
    //
    // Whether the data can be reused is tracked separately, by the segment
    // cache's vary paths.
    const activeTree = parentTree[1][parallelRouterKey];
    const activeRenderTree = parentRenderTree.slots?.get(parallelRouterKey);
    if (activeTree === undefined || activeRenderTree === undefined) {
        // Could not find a matching segment. The client tree is inconsistent with
        // the server tree. Suspend indefinitely; the router will have already
        // detected the inconsistency when handling the server response, and
        // triggered a refresh of the page to recover.
        (0, _react.use)(_unresolvedthenable.unresolvedThenable);
    }
    let maybeValidationBoundaryId = null;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const activeSegment = activeTree[0];
    const activeStateKey = (0, _createsegmentkey.createSegmentKey)(activeSegment);
    // At each level of the route tree, not only do we render the currently
    // active segment — we also render the last N segments that were active at
    // this level inside a hidden <Activity> boundary, to preserve their state
    // if or when the user navigates to them again.
    //
    // bfcacheEntry is a linked list of FlightRouterStates.
    let bfcacheEntry = (0, _bfcachestatemanager.useRouterBFCache)(activeTree, activeRenderTree, activeStateKey);
    let children = [];
    do {
        const tree = bfcacheEntry.tree;
        const renderTree = bfcacheEntry.renderTree;
        const stateKey = bfcacheEntry.stateKey;
        const segment = tree[0];
        /*
    - Error boundary
      - Only renders error boundary if error component is provided.
      - Rendered for each segment to ensure they have their own error state.
      - When gracefully degrade for bots, skip rendering error boundary.
    - Loading boundary
      - Only renders suspense boundary if loading components is provided.
      - Rendered for each segment to ensure they have their own loading state.
      - Passed to the router during rendering to ensure it can be immediately rendered when suspending on a Flight fetch.
  */ let segmentBoundaryTriggerNode = null;
        let segmentViewStateNode = null;
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentBoundaryTriggerNode, SegmentViewStateNode } = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            const pagePrefix = (0, _apppaths.normalizeAppPath)(url);
            segmentViewStateNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentViewStateNode, {
                page: pagePrefix
            }, pagePrefix);
            segmentBoundaryTriggerNode = /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
                children: /*#__PURE__*/ (0, _jsxruntime.jsx)(SegmentBoundaryTriggerNode, {})
            });
        }
        let params = parentParams;
        if (Array.isArray(segment)) {
            // This segment contains a route param. Accumulate these as we traverse
            // down the router tree. The result represents the set of params that
            // the layout/page components are permitted to access below this point.
            const paramName = segment[0];
            const paramCacheKey = segment[1];
            const paramType = segment[2];
            const paramValue = (0, _routeparams.getParamValueFromCacheKey)(paramCacheKey, paramType);
            if (paramValue !== null) {
                params = {
                    ...parentParams,
                    [paramName]: paramValue
                };
            }
        }
        const debugName = getBoundaryDebugNameFromSegment(segment);
        // `debugNameContext` represents the nearest non-"virtual" parent segment.
        // `getBoundaryDebugNameFromSegment` returns undefined for virtual segments.
        // So if `debugName` is undefined, the context is passed through unchanged.
        const childDebugNameContext = debugName ?? debugNameContext;
        // In practical terms, clicking this name in the Suspense DevTools
        // should select the child slots of that layout.
        //
        // So the name we apply to the Activity boundary is actually based on
        // the nearest parent segments.
        //
        // We skip over "virtual" parents, i.e. ones inserted by Next.js that
        // don't correspond to application-defined code.
        const isVirtual = debugName === undefined;
        const debugNameToDisplay = isVirtual ? undefined : debugNameContext;
        let templateValue = /*#__PURE__*/ (0, _jsxruntime.jsxs)(ScrollHandler, {
            renderTree: renderTree,
            children: [
                /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary.ErrorBoundary, {
                    errorComponent: error,
                    errorStyles: errorStyles,
                    errorScripts: errorScripts,
                    children: /*#__PURE__*/ (0, _jsxruntime.jsx)(LoadingBoundary, {
                        name: debugNameToDisplay,
                        // TODO: The loading module data for a segment is stored on the
                        // parent, then applied to each of that parent segment's
                        // parallel route slots. In the simple case where there's only
                        // one parallel route (the `children` slot), this is no
                        // different from if the loading module data were stored on the
                        // child directly. But I'm not sure this actually makes sense
                        // when there are multiple parallel routes. It's not a huge
                        // issue because you always have the option to define a narrower
                        // loading boundary for a particular slot. But this sort of
                        // smells like an implementation accident to me.
                        loading: parentLoadingData,
                        children: /*#__PURE__*/ (0, _jsxruntime.jsx)(_errorboundary1.HTTPAccessFallbackBoundary, {
                            notFound: notFound,
                            forbidden: forbidden,
                            unauthorized: unauthorized,
                            children: /*#__PURE__*/ (0, _jsxruntime.jsxs)(_redirectboundary.RedirectBoundary, {
                                children: [
                                    /*#__PURE__*/ (0, _jsxruntime.jsx)(InnerLayoutRouter, {
                                        url: url,
                                        tree: tree,
                                        params: params,
                                        renderTree: renderTree,
                                        segmentPath: segmentPath,
                                        debugNameContext: childDebugNameContext,
                                        isActive: isActive && stateKey === activeStateKey
                                    }),
                                    segmentBoundaryTriggerNode
                                ]
                            })
                        })
                    })
                }),
                segmentViewStateNode
            ]
        });
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        let child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(_approutercontextsharedruntime.TemplateContext.Provider, {
            value: templateValue,
            children: [
                templateStyles,
                templateScripts,
                template
            ]
        }, stateKey);
        if ("TURBOPACK compile-time truthy", 1) {
            const { SegmentStateProvider } = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/next-devtools/userspace/app/segment-explorer-node.js [app-client] (ecmascript)");
            child = /*#__PURE__*/ (0, _jsxruntime.jsxs)(SegmentStateProvider, {
                children: [
                    child,
                    segmentViewBoundaries
                ]
            }, stateKey);
        }
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        children.push(child);
        bfcacheEntry = bfcacheEntry.next;
    }while (bfcacheEntry !== null)
    return children;
}
function getBoundaryDebugNameFromSegment(segment) {
    if (segment === '/') {
        // Reached the root
        return '/';
    }
    if (typeof segment === 'string') {
        if (isVirtualLayout(segment)) {
            return undefined;
        } else {
            return segment + '/';
        }
    }
    const paramCacheKey = segment[1];
    return paramCacheKey + '/';
}
function isVirtualLayout(segment) {
    return(// (like __PAGE__ and __DEFAULT__) to avoid collisions with
    // user-defined route groups.
    segment === '(__SLOT__)');
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/components/render-from-template-context.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return RenderFromTemplateContext;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/.bun/@swc+helpers@0.5.24/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
function RenderFromTemplateContext() {
    const children = (0, _react.useContext)(_approutercontextsharedruntime.TemplateContext);
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: children
    });
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedParams = new WeakMap();
function makeDynamicallyTrackedParamsWithDevWarnings(underlyingParams) {
    const cachedParams = CachedParams.get(underlyingParams);
    if (cachedParams) {
        return cachedParams;
    }
    const promise = Promise.resolve(underlyingParams);
    const proxiedProperties = new Set();
    Object.keys(underlyingParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (proxiedProperties.has(prop)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('params', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return _reflect.ReflectAdapter.set(target, prop, value, receiver);
        },
        ownKeys (target) {
            warnForEnumeration();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingParams;
    CachedParams.set(underlyingParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A param property was accessed directly with ${expression}. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForEnumeration() {
    console.error(`params are being enumerated. ` + `\`params\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderParamsFromClient(clientParams) {
    return makeDynamicallyTrackedParamsWithDevWarnings(clientParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/request/params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderParamsFromClient;
    }
});
const createRenderParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/request/params.browser.dev.js [app-client] (ecmascript)").createRenderParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const _reflect = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)");
const _reflectutils = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)");
const CachedSearchParams = new WeakMap();
function makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams) {
    const cachedSearchParams = CachedSearchParams.get(underlyingSearchParams);
    if (cachedSearchParams) {
        return cachedSearchParams;
    }
    const proxiedProperties = new Set();
    const promise = Promise.resolve(underlyingSearchParams);
    Object.keys(underlyingSearchParams).forEach((prop)=>{
        if (_reflectutils.wellKnownProperties.has(prop)) {
        // These properties cannot be shadowed because they need to be the
        // true underlying value for Promises to work correctly at runtime
        } else {
            proxiedProperties.add(prop);
        }
    });
    const proxiedPromise = new Proxy(promise, {
        get (target, prop, receiver) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeStringPropertyAccess)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return _reflect.ReflectAdapter.get(target, prop, receiver);
        },
        set (target, prop, value, receiver) {
            if (typeof prop === 'string') {
                proxiedProperties.delete(prop);
            }
            return Reflect.set(target, prop, value, receiver);
        },
        has (target, prop) {
            if (typeof prop === 'string') {
                if (!_reflectutils.wellKnownProperties.has(prop) && (proxiedProperties.has(prop) || // We are accessing a property that doesn't exist on the promise nor
                // the underlying searchParams.
                Reflect.has(target, prop) === false)) {
                    const expression = (0, _reflectutils.describeHasCheckingStringProperty)('searchParams', prop);
                    warnForSyncAccess(expression);
                }
            }
            return Reflect.has(target, prop);
        },
        ownKeys (target) {
            warnForSyncSpread();
            return Reflect.ownKeys(target);
        }
    });
    proxiedPromise.status = 'fulfilled';
    proxiedPromise.value = underlyingSearchParams;
    CachedSearchParams.set(underlyingSearchParams, proxiedPromise);
    return proxiedPromise;
}
function warnForSyncAccess(expression) {
    console.error(`A searchParam property was accessed directly with ${expression}. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function warnForSyncSpread() {
    console.error(`The keys of \`searchParams\` were accessed directly. ` + `\`searchParams\` is a Promise and must be unwrapped with \`React.use()\` before accessing its properties. ` + `Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis`);
}
function createRenderSearchParamsFromClient(underlyingSearchParams) {
    return makeUntrackedSearchParamsWithDevWarnings(underlyingSearchParams);
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/request/search-params.browser.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "createRenderSearchParamsFromClient", {
    enumerable: true,
    get: function() {
        return createRenderSearchParamsFromClient;
    }
});
const createRenderSearchParamsFromClient = ("TURBOPACK compile-time truthy", 1) ? __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/client/request/search-params.browser.dev.js [app-client] (ecmascript)").createRenderSearchParamsFromClient : "TURBOPACK unreachable";
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status && isValidElement(node._payload.value) ? node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/lib/metadata/generate/icon-mark.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IconMark", {
    enumerable: true,
    get: function() {
        return IconMark;
    }
});
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const IconMark = ()=>{
    if (typeof window !== 'undefined') {
        return null;
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)("meta", {
        name: "\xabnxt-icon\xbb"
    });
};
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/server/web/spec-extension/adapters/reflect.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReflectAdapter", {
    enumerable: true,
    get: function() {
        return ReflectAdapter;
    }
});
class ReflectAdapter {
    static get(target, prop, receiver) {
        const value = Reflect.get(target, prop, receiver);
        if (typeof value === 'function') {
            return value.bind(target);
        }
        return value;
    }
    static set(target, prop, value, receiver) {
        return Reflect.set(target, prop, value, receiver);
    }
    static has(target, prop) {
        return Reflect.has(target, prop);
    }
    static deleteProperty(target, prop) {
        return Reflect.deleteProperty(target, prop);
    }
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/router/utils/disable-smooth-scroll.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * Run function with `scroll-behavior: auto` applied to `<html/>`.
 * This css change will be reverted after the function finishes.
 */ Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "disableSmoothScrollDuringRouteTransition", {
    enumerable: true,
    get: function() {
        return disableSmoothScrollDuringRouteTransition;
    }
});
function disableSmoothScrollDuringRouteTransition(fn, options = {}) {
    // if only the hash is changed, we don't need to disable smooth scrolling
    // we only care to prevent smooth scrolling when navigating to a new page to avoid jarring UX
    if (options.onlyHashChange) {
        fn();
        return;
    }
    const htmlElement = document.documentElement;
    const hasDataAttribute = htmlElement.dataset.scrollBehavior === 'smooth';
    if (!hasDataAttribute) {
        // Warn if smooth scrolling is detected but no data attribute is present
        if (("TURBOPACK compile-time value", "development") === 'development' && getComputedStyle(htmlElement).scrollBehavior === 'smooth') {
            const { warnOnce } = __turbopack_context__.r("[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
            warnOnce('Detected `scroll-behavior: smooth` on the `<html>` element. To disable smooth scrolling during route transitions, ' + 'add `data-scroll-behavior="smooth"` to your <html> element. ' + 'Learn more: https://nextjs.org/docs/messages/missing-data-scroll-behavior');
        }
        // No smooth scrolling configured, run directly without style manipulation
        fn();
        return;
    }
    // Proceed with temporarily disabling smooth scrolling
    const existing = htmlElement.style.scrollBehavior;
    htmlElement.style.scrollBehavior = 'auto';
    if (!options.dontForceLayout) {
        // In Chrome-based browsers we need to force reflow before calling `scrollTo`.
        // Otherwise it will not pickup the change in scrollBehavior
        // More info here: https://github.com/vercel/next.js/issues/40719#issuecomment-1336248042
        htmlElement.getClientRects();
    }
    fn();
    htmlElement.style.scrollBehavior = existing;
}
}),"[project]/node_modules/.bun/next@16.5.3+d8c1f0af9bf0673a/node_modules/next/dist/shared/lib/utils/reflect-utils.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// This regex will have fast negatives meaning valid identifiers may not pass
// this test. However this is only used during static generation to provide hints
// about why a page bailed out of some or all prerendering and we can use bracket notation
// for example while `ಠ_ಠ` is a valid identifier it's ok to print `searchParams['ಠ_ಠ']`
// even if this would have been fine too `searchParams.ಠ_ಠ`
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    describeHasCheckingStringProperty: null,
    describeStringPropertyAccess: null,
    wellKnownProperties: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    describeHasCheckingStringProperty: function() {
        return describeHasCheckingStringProperty;
    },
    describeStringPropertyAccess: function() {
        return describeStringPropertyAccess;
    },
    wellKnownProperties: function() {
        return wellKnownProperties;
    }
});
const isDefinitelyAValidIdentifier = /^[A-Za-z_$][A-Za-z0-9_$]*$/;
function describeStringPropertyAccess(target, prop) {
    if (isDefinitelyAValidIdentifier.test(prop)) {
        return `\`${target}.${prop}\``;
    }
    return `\`${target}[${JSON.stringify(prop)}]\``;
}
function describeHasCheckingStringProperty(target, prop) {
    const stringifiedProp = JSON.stringify(prop);
    return `\`Reflect.has(${target}, ${stringifiedProp})\`, \`${stringifiedProp} in ${target}\`, or similar`;
}
const wellKnownProperties = new Set([
    'hasOwnProperty',
    'isPrototypeOf',
    'propertyIsEnumerable',
    'toString',
    'valueOf',
    'toLocaleString',
    // Promise prototype
    'then',
    'catch',
    'finally',
    // React Promise extension
    'status',
    // 'value',
    // 'error',
    // React introspection
    'displayName',
    '_debugInfo',
    // Common tested properties
    'toJSON',
    '$$typeof',
    '__esModule',
    // Tested by flight when checking for iterables
    '@@iterator'
]);
})]);})()

//# sourceMappingURL=_17_cvvn35xm7y._.js.map