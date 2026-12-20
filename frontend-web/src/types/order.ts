export type OrderStatus = "PENDING" | "DIPROSES" | "SELESAI" | "DIBATALKAN";
export type OrderSource = "WA_AI" | "ON_SITE";
export type DeliveryType = "AMBIL" | "KIRIM";
export type PaymentStatus = "BELUM_LUNAS" | "LUNAS";
export type PaymentMethod = "TUNAI" | "QRIS" | "TRANSFER";

export interface OrderAddon {
    menuId: string;
    /** Snapshot nama & harga saat transaksi dibuat agar riwayat tidak berubah saat menu diedit */
    nameSnapshot: string;
    unitPriceSnapshot: number;
    qty: number;
    sateQtySnapshot?: number;
    lontongQtySnapshot?: number;
}

export interface Order {
    id: string;
    orderDate: string; // Format YYYY-MM-DD (WIB)
    customerName: string;
    phone?: string | null;
    source: OrderSource;
    pickupTime: string; // Format HH:mm
    deliveryType: DeliveryType;
    deliveryAddress: string;
    /** Total fisik untuk produksi dapur (termasuk kontribusi paket/bundle) */
    sateQty: number;
    lontongQty: number;
    addons: OrderAddon[];
    notes?: string | null;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    /** null saat belum dibayar (tampil sebagai "-" di UI) */
    paymentMethod: PaymentMethod | null;
    /** Total resmi yang dihitung & disimpan backend */
    totalAmount: number;
    revisionCount: number;
    createdAt: string;
    updatedAt: string;
}

export interface CreateOrderPayload {
    customerName: string;
    phone?: string;
    source: OrderSource;
    pickupTime: string;
    deliveryType: DeliveryType;
    deliveryAddress: string;
    sateQty: number;
    lontongQty: number;
    addons: Array<{ menuId: string; qty: number }>;
    notes?: string;
    /** Tautan ID pesanan saat memproses koreksi dari WA AI */
    targetOrderId?: string;
}

export interface PayOrderPayload {
    paymentMethod: PaymentMethod;
    amountReceived?: number;
}