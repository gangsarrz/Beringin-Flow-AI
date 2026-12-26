import type { OrderSource, PaymentMethod, PaymentStatus } from './order';

export type ReceiptBlockKey =
    | 'HEADER'
    | 'CUSTOMER'
    | 'ITEMS'
    | 'NOTES'
    | 'STATUS'
    | 'FOOTER';

export type ThermalPaperSize = '58mm' | '80mm';

export type PrinterConnectionType = 'BROWSER' | 'BLUETOOTH' | 'USB';

export type PrintCopiesCount = '1' | '2';

export interface ReceiptBlockMeta {
    label: string;
    desc: string;
}

export type ReceiptBlockMetaMap = Record<ReceiptBlockKey, ReceiptBlockMeta>;

export interface PrinterConfig {
    storeName: string;
    storeSubtitle: string;
    storePhone: string;
    footerMessage: string;
    showTime: boolean;
    showSource: boolean;
    showNotes: boolean;
    showCashier: boolean;
    blockOrder: ReceiptBlockKey[];
    paperSize: ThermalPaperSize;
    connectionType: PrinterConnectionType;
    printCopies: PrintCopiesCount;
    autoPrint: boolean;
}

/** Alias agar penamaan tetap kompatibel dengan `state.receiptSettings` pada prototipe. */
export type ReceiptSettings = PrinterConfig;

export interface PrintableOrderAddon {
    menuId?: string;
    name: string;
    price: number;
    qty: number;
    sateQty?: number;
    lontongQty?: number;
}

/**
 * Menerima baik objek Order nyata maupun sampleOrder pada live preview nota
 * (yang tidak mewajibkan `menuId` pada setiap addon).
 */
export interface PrintableOrder {
    id: string;
    date?: string;
    customerName: string;
    pickupTime: string;
    source: OrderSource;
    sateQty: number;
    lontongQty: number;
    addons: PrintableOrderAddon[];
    notes?: string;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;
}

export interface ReceiptLineItem {
    label: string;
    subtotal: number;
}

export interface ReceiptStructuredData {
    orderId: string;
    dateDisplay: string;
    customerName: string;
    pickupTime: string;
    sourceLabel: string;
    lines: ReceiptLineItem[];
    total: number;
    notes: string;
    isPaid: boolean;
    paymentMethodLabel: string;
    statusText: string;
    blockOrder: ReceiptBlockKey[];
}