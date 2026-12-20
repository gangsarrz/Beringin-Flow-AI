export type CategoryColor = "amber" | "emerald" | "sky" | "violet" | "rose" | "zinc";

export type CategoryIconKey =
    | "skewer"
    | "flame"
    | "box"
    | "cup"
    | "coffee"
    | "snack"
    | "bowl"
    | "bag"
    | "utensils"
    | "tag"
    | "leaf"
    | "star";

export interface Category {
    id: string;
    name: string;
    icon: CategoryIconKey;
    color: CategoryColor;
}

export interface MenuItem {
    id: string;
    name: string;
    categoryId: string;
    price: number;
    unit: string;
    step: number;
    available: boolean;
    /** Item internal (misal komponen satuan) disembunyikan dari grid pilihan biasa */
    internal?: boolean;
    imageUrl?: string | null;
    /** Jika menu berupa paket/bundle, isi jumlah kontribusi ke produksi dapur */
    sateQty?: number;
    lontongQty?: number;
}

export interface MenuFormPayload {
    name: string;
    categoryId: string;
    price: number;
    unit: string;
    step: number;
    available: boolean;
    sateQty?: number;
    lontongQty?: number;
    /** Diubah ke FormData saat upload gambar via multer */
    imageFile?: File | null;
}