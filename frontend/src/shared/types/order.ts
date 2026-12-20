export type Role = "KASIR" | "DAPUR" | "PEMILIK";

export type AppTab =
    | "queue"
    | "order-input"
    | "menu-crud"
    | "owner-summary"
    | "receipt-settings";

export type OrderInputMode = "ON_SITE" | "PRE_ORDER";
export type OrderIntent = "BARU" | "UBAH" | "BATAL";
export type OrderSource = "WA_AI" | "ON_SITE";
export type DeliveryType = "AMBIL" | "KIRIM";
export type OrderStatus = "PENDING" | "DIPROSES" | "SELESAI" | "DIBATALKAN";
export type PaymentStatus = "LUNAS" | "BELUM_LUNAS";
export type PaymentMethod = "TUNAI" | "QRIS" | "TRANSFER" | "-";
export type CashCalcMode = "ADD" | "SUB";
export type OwnerPeriod = "DAILY" | "WEEKLY" | "MONTHLY";
export type QueueViewMode = "GRID" | "LIST" | "KANBAN";
export type CategoryColor = "amber" | "emerald" | "sky" | "violet" | "rose" | "zinc";

export type ReceiptBlockKey =
    | "HEADER"
    | "CUSTOMER"
    | "ITEMS"
    | "NOTES"
    | "STATUS"
    | "FOOTER";

export type PaperSize = "58mm" | "80mm";
export type PrinterConnectionType = "BROWSER" | "BLUETOOTH" | "USB";

export interface Category {
    id: string;
    name: string;
    icon: string;
    color: CategoryColor;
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
    internal?: boolean;
    sateQty?: number;
    lontongQty?: number;
}

export interface OrderAddon {
    menuId: string;
    name: string;
    price: number;
    qty: number;
    sateQty?: number;
    lontongQty?: number;
}

export interface Order {
    id: string;
    date: string;
    customerName: string;
    phone?: string;
    source: OrderSource;
    pickupTime: string;
    deliveryType: DeliveryType;
    deliveryAddress: string;
    sateQty: number;
    lontongQty: number;
    addons: OrderAddon[];
    notes?: string;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;
    revisionCount: number;
    updatedAt?: string;
}

export interface ReceiptSettings {
    storeName: string;
    storeSubtitle: string;
    storePhone: string;
    footerMessage: string;
    showTime: boolean;
    showSource: boolean;
    showNotes: boolean;
    showCashier: boolean;
    blockOrder: ReceiptBlockKey[];
    paperSize: PaperSize;
    connectionType: PrinterConnectionType;
    printCopies: string;
    autoPrint: boolean;
}

export interface ChartConfig {
    trend: {
        revenue: boolean;
        sate: boolean;
        lontong: boolean;
    };
    proportion: {
        channelDonut: boolean;
        paymentBars: boolean;
        categoryMix: boolean;
    };
}

export interface PaginationEntry {
    page: number;
    pageSize: number;
}

export interface PaginationState {
    queue: PaginationEntry;
    menu: PaginationEntry;
    ownerTx: PaginationEntry;
}

export interface ExtractedWaPayload {
    intent: OrderIntent;
    customer_name: string;
    pickup_time: string;
    items: {
        sate_ayam: number;
        lontong: number;
        es_teh: number;
    };
}