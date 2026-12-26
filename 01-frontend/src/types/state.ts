import type { Category, CategoryFilterValue, MenuItem } from './menu';
import type {
    CashCalcMode,
    HistoricalOrder,
    KanbanColumnKey,
    Order,
    OrderCart,
    OrderInputMode,
    OrderSourceFilter,
    OrderStatusFilter,
    OwnerPeriod,
    QueueViewMode,
    AiExtractedPayload,
} from './order';
import type { PrinterConfig } from './printer';
import type { AppTab, AuditLogMessage, UserRole } from './role';

export interface TrendMetricConfig {
    revenue: boolean;
    sate: boolean;
    lontong: boolean;
}

export interface ProportionSectionConfig {
    channelDonut: boolean;
    paymentBars: boolean;
    categoryMix: boolean;
}

export interface ChartConfig {
    trend: TrendMetricConfig;
    proportion: ProportionSectionConfig;
}

export interface PaginationState {
    page: number;
    pageSize: number;
}

export type PaginationKey = 'queue' | 'menu' | 'ownerTx';

export type AppPagination = Record<PaginationKey, PaginationState>;

export interface PaginationResult<T> {
    items: T[];
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    startIdx: number;
    endIdx: number;
}

export interface ToastItem {
    id: string;
    message: string;
}

export interface AppState {
    currentRole: UserRole;
    currentTab: AppTab;
    orderInputMode: OrderInputMode;
    cashCalcMode: CashCalcMode;
    ownerPeriod: OwnerPeriod;
    queueFilter: OrderStatusFilter;
    queueSourceFilter: OrderSourceFilter;
    queueViewMode: QueueViewMode;
    activeKanbanCol: KanbanColumnKey;
    onsiteCatFilter: CategoryFilterValue;
    menuCrudFilter: CategoryFilterValue;
    onsiteCart: OrderCart;
    lastExtractedPayload: AiExtractedPayload | null;
    chartConfig: ChartConfig;
    receiptSettings: PrinterConfig;
    draggedReceiptBlockIdx: number | null;
    pagination: AppPagination;
    categories: Category[];
    menuItems: MenuItem[];
    orders: Order[];
    historicalOrders: HistoricalOrder[];
    auditLogs: AuditLogMessage[];
}