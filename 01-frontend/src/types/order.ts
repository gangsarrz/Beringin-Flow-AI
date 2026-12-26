export type OrderSource = 'WA_AI' | 'ON_SITE';

export type OrderInputMode = 'ON_SITE' | 'PRE_ORDER';

export type DeliveryType = 'AMBIL' | 'KIRIM';

export type OrderStatus = 'PENDING' | 'DIPROSES' | 'SELESAI' | 'DIBATALKAN';

export type PaymentStatus = 'BELUM_LUNAS' | 'LUNAS';

export type PaymentMethod = '-' | 'TUNAI' | 'QRIS' | 'TRANSFER';

export type SettledPaymentMethod = Exclude<PaymentMethod, '-'>;

export type OrderIntent = 'BARU' | 'UBAH' | 'BATAL';

export type CashCalcMode = 'ADD' | 'SUB';

export type QueueViewMode = 'GRID' | 'LIST' | 'KANBAN';

export type KanbanColumnKey = Exclude<OrderStatus, 'DIBATALKAN'>;

export type OrderStatusFilter = 'ALL' | OrderStatus;

export type OrderSourceFilter = 'ALL' | OrderSource;

export type PaymentStatusFilter = 'ALL' | PaymentStatus;

export type OwnerPeriod = 'DAILY' | 'WEEKLY' | 'MONTHLY';

export type WaPresetType = 'NEW' | 'UPDATE' | 'CANCEL';

export interface WaPresetScenario {
    type: WaPresetType;
    label: string;
    message: string;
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
    date: string; // Format 'YYYY-MM-DD'
    customerName: string;
    phone: string;
    source: OrderSource;
    pickupTime: string; // Format 'HH:mm'
    deliveryType: DeliveryType;
    deliveryAddress: string;
    /** Total akumulasi tusuk sate (base + isi paket bundel). */
    sateQty: number;
    /** Total akumulasi lontong (base + isi paket bundel). */
    lontongQty: number;
    addons: OrderAddon[];
    notes: string;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;
    revisionCount: number;
    updatedAt: string; // Format 'HH:mm'
}

/**
 * Riwayat transaksi lama di prototipe tidak selalu memiliki field phone, notes, atau updatedAt.
 */
export type HistoricalOrder = Omit<Order, 'phone' | 'notes' | 'updatedAt'> &
    Partial<Pick<Order, 'phone' | 'notes' | 'updatedAt'>>;

export type OrderRecord = Order | HistoricalOrder;

/** Key = menuId, Value = quantity */
export type OrderCart = Record<string, number>;

export interface OrderQuantityTotals {
    sateQty: number;
    lontongQty: number;
}

export interface QueueProductionSummary {
    activeOrderCount: number;
    totalSate: number;
    totalLontong: number;
    totalAddons: number;
    paidRevenue: number;
    unpaidCount: number;
}

export type OrderStatusCounts = Record<OrderStatusFilter, number>;

export interface OwnerPeriodData {
    label: string;
    subtitle: string;
    list: OrderRecord[];
}

export interface OwnerSummaryMetrics {
    paidRevenue: number;
    unpaidRevenue: number;
    totalSate: number;
    totalLontong: number;
    totalAddons: number;
    validTxCount: number;
    waCount: number;
    onsiteCount: number;
    avgOrderValue: number;
    revisionCount: number;
    cancelCount: number;
}

export interface TrendBucket {
    label: string;
    rev: number;
    sate: number;
    lontong: number;
}

export interface ChannelRevenueBreakdown {
    waRev: number;
    onsiteRev: number;
    waPct: number;
    onsitePct: number;
}

export interface PercentageBarItem {
    label: string;
    amount: number;
    percentage: number;
}

export interface AiExtractedPayload {
    intent: OrderIntent;
    customer_name: string;
    pickup_time: string;
    items: {
        sate_ayam: number;
        lontong: number;
        es_teh: number;
    };
}

export interface AiExtractionResult {
    intent: OrderIntent;
    customerName: string;
    pickupTime: string;
    sateQty: number;
    lontongQty: number;
    tehQty: number;
    detectedNotes: string | null;
    matchedOrderId: string | null;
    warningMessage: string | null;
    payload: AiExtractedPayload;
}