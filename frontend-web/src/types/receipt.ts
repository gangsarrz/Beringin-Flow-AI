export type ReceiptBlockKey =
    | "header"
    | "meta"
    | "items"
    | "totals"
    | "payment"
    | "footer";

export type PaperWidth = "58mm" | "80mm";

export interface ReceiptSettings {
    storeName: string;
    storeAddress: string;
    storePhone: string;
    footerNote: string;
    paperWidth: PaperWidth;
    showLogo: boolean;
    showCashierName: boolean;
    showOrderSource: boolean;
    showNotes: boolean;
    blockOrder: ReceiptBlockKey[];
}