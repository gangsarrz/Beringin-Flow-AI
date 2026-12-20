import type { WaIntent } from "@/types/ai";
import type { Role } from "@/types/auth";
import type { CategoryColor, CategoryIconKey } from "@/types/menu";
import type { DeliveryType, OrderSource, OrderStatus } from "@/types/order";
import type { ReceiptBlockKey } from "@/types/receipt";

export const APP_ROUTES = {
    LOGIN: "/login",
    QUEUE: "/queue",
    NEW_ORDER: "/orders/new",
    MENU: "/menu",
    ANALYTICS: "/analytics",
    RECEIPT_SETTINGS: "/settings/receipt",
} as const;

export const ROLE_LABELS: Record<Role, string> = {
    KASIR: "Kasir",
    DAPUR: "Dapur",
    PEMILIK: "Pemilik",
};

export const ROLE_DEFAULT_ROUTE: Record<Role, string> = {
    KASIR: APP_ROUTES.NEW_ORDER,
    DAPUR: APP_ROUTES.QUEUE,
    PEMILIK: APP_ROUTES.ANALYTICS,
};

/** Satu sumber kebenaran RBAC untuk middleware.ts, RoleGuard, dan NavTabs */
export const ROLE_ALLOWED_ROUTES: Record<Role, readonly string[]> = {
    KASIR: [APP_ROUTES.NEW_ORDER, APP_ROUTES.QUEUE, APP_ROUTES.RECEIPT_SETTINGS],
    DAPUR: [APP_ROUTES.QUEUE],
    PEMILIK: [
        APP_ROUTES.ANALYTICS,
        APP_ROUTES.QUEUE,
        APP_ROUTES.NEW_ORDER,
        APP_ROUTES.MENU,
        APP_ROUTES.RECEIPT_SETTINGS,
    ],
};

export const NAV_ITEMS = [
    { href: APP_ROUTES.QUEUE, label: "Antrean Dapur" },
    { href: APP_ROUTES.NEW_ORDER, label: "Input Pesanan" },
    { href: APP_ROUTES.MENU, label: "Kelola Menu" },
    { href: APP_ROUTES.ANALYTICS, label: "Rekap & Analitik" },
    { href: APP_ROUTES.RECEIPT_SETTINGS, label: "Pengaturan Nota" },
] as const;

export const ORDER_STATUS_META: Record<
    OrderStatus,
    { label: string; badgeClass: string }
> = {
    PENDING: {
        label: "Pending",
        badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    },
    DIPROSES: {
        label: "Diproses",
        badgeClass: "border-sky-200 bg-sky-50 text-sky-800",
    },
    SELESAI: {
        label: "Selesai",
        badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
    },
    DIBATALKAN: {
        label: "Dibatalkan",
        badgeClass: "border-rose-200 bg-rose-50 text-rose-800",
    },
};

export const ORDER_SOURCE_META: Record<
    OrderSource,
    { label: string; badgeClass: string }
> = {
    WA_AI: {
        label: "WA Pre-Order",
        badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
    },
    ON_SITE: {
        label: "On-Site",
        badgeClass: "border-border bg-muted text-neutral-700",
    },
};

export const DELIVERY_TYPE_META: Record<
    DeliveryType,
    { label: string; badgeClass: string }
> = {
    AMBIL: {
        label: "Ambil",
        badgeClass: "border-border bg-neutral-100 text-neutral-700",
    },
    KIRIM: {
        label: "Kirim / Antar",
        badgeClass: "border-sky-200 bg-sky-50 text-sky-800 font-semibold",
    },
};

export const WA_INTENT_META: Record<
    WaIntent,
    { label: string; badgeClass: string }
> = {
    BARU: {
        label: "Pesanan Baru",
        badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
    },
    UBAH: {
        label: "Ubah Pesanan",
        badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    },
    BATAL: {
        label: "Batal Pesanan",
        badgeClass: "border-rose-200 bg-rose-50 text-rose-800",
    },
    NON_PESANAN: {
        label: "Bukan Pesanan",
        badgeClass: "border-neutral-200 bg-neutral-100 text-neutral-700",
    },
};

export const COLOR_STYLES: Record<
    CategoryColor,
    { label: string; badgeClass: string; dotClass: string }
> = {
    amber: {
        label: "Oranye",
        badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
        dotClass: "bg-amber-500",
    },
    emerald: {
        label: "Hijau",
        badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
        dotClass: "bg-emerald-500",
    },
    sky: {
        label: "Biru",
        badgeClass: "border-sky-200 bg-sky-50 text-sky-800",
        dotClass: "bg-sky-500",
    },
    violet: {
        label: "Ungu",
        badgeClass: "border-violet-200 bg-violet-50 text-violet-800",
        dotClass: "bg-violet-500",
    },
    rose: {
        label: "Merah",
        badgeClass: "border-rose-200 bg-rose-50 text-rose-800",
        dotClass: "bg-rose-500",
    },
    zinc: {
        label: "Abu",
        badgeClass: "border-zinc-200 bg-zinc-100 text-zinc-700",
        dotClass: "bg-zinc-500",
    },
};

/** Metadata kunci ikon (pemetaan ke komponen Lucide dilakukan di features/menu/) */
export const ICON_LIBRARY: ReadonlyArray<{ key: CategoryIconKey; label: string }> = [
    { key: "skewer", label: "Tusuk" },
    { key: "flame", label: "Bakar" },
    { key: "box", label: "Paket" },
    { key: "cup", label: "Minuman" },
    { key: "coffee", label: "Hangat" },
    { key: "snack", label: "Snack" },
    { key: "bowl", label: "Mangkuk" },
    { key: "bag", label: "Bungkus" },
    { key: "utensils", label: "Peralatan" },
    { key: "tag", label: "Label" },
    { key: "leaf", label: "Segar" },
    { key: "star", label: "Favorit" },
];

export const RECEIPT_BLOCK_META: Record<
    ReceiptBlockKey,
    { label: string; description: string }
> = {
    header: { label: "Header Toko", description: "Logo, nama warung, alamat, dan nomor WA" },
    meta: { label: "Info Transaksi", description: "ID order, tanggal, jam ambil, kasir, kanal" },
    items: { label: "Daftar Item", description: "Rincian pesanan, qty, dan catatan" },
    totals: { label: "Total Tagihan", description: "Subtotal dan nominal akhir" },
    payment: { label: "Pembayaran", description: "Metode bayar, nominal diterima, kembalian" },
    footer: { label: "Catatan Bawah", description: "Pesan terima kasih dan info tambahan" },
};

export const PAGE_SIZE_OPTIONS = [4, 5, 10, 20] as const;

export function isRouteAllowed(role: Role, pathname: string): boolean {
    return ROLE_ALLOWED_ROUTES[role].some(
        (route) => pathname === route || pathname.startsWith(`${route}/`),
    );
}