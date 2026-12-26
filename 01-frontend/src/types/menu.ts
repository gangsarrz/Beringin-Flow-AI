export type CategoryIconKey =
    | 'skewer'
    | 'flame'
    | 'box'
    | 'cup'
    | 'coffee'
    | 'snack'
    | 'bowl'
    | 'bag'
    | 'utensils'
    | 'tag'
    | 'leaf'
    | 'star';

export type CategoryColorKey =
    | 'amber'
    | 'emerald'
    | 'sky'
    | 'violet'
    | 'rose'
    | 'zinc';

export interface IconLibraryItem {
    label: string;
    svg: string;
}

export type IconLibrary = Record<CategoryIconKey, IconLibraryItem>;

export interface CategoryColorStyle {
    boxClass: string;
    badgeClass: string;
}

export type CategoryColorStyleMap = Record<CategoryColorKey, CategoryColorStyle>;

export interface CategoryVisual extends CategoryColorStyle {
    svg: string;
}

export interface Category {
    id: string;
    name: string;
    icon: CategoryIconKey;
    color: CategoryColorKey;
}

export interface MenuItem {
    id: string;
    name: string;
    category: string;
    price: number;
    unit: string;
    step: number;
    available: boolean;
    image?: string;
    /** True untuk item legacy/internal (MNU-01 s/d MNU-06) sebagai acuan harga satuan dasar. */
    internal?: boolean;
    /** Jumlah tusuk sate yang terkandung dalam 1 porsi menu paket/bundel. */
    sateQty?: number;
    /** Jumlah lontong yang terkandung dalam 1 porsi menu paket/bundel. */
    lontongQty?: number;
}

export type CategoryFilterValue = 'ALL' | (string & {});

export interface MenuFormValues {
    id?: string;
    name: string;
    category: string;
    unit: string;
    price: number;
    step: number;
    available: boolean;
    image?: string;
}

export interface CategoryFormValues {
    id?: string;
    name: string;
    icon: CategoryIconKey;
    color: CategoryColorKey;
}