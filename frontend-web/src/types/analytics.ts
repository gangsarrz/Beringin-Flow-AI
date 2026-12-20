import type { OrderSource, PaymentMethod } from "@/types/order";

export type AnalyticsPeriod = "DAILY" | "WEEKLY" | "MONTHLY";

export interface TrendBucket {
    label: string;
    revenue: number;
    sateQty: number;
    lontongQty: number;
    orderCount: number;
}

export interface CategoryMixItem {
    categoryId: string;
    categoryName: string;
    revenue: number;
    qtySold: number;
}

export interface PeakHourBucket {
    hourLabel: string; // Misal "17:00"
    orderCount: number;
}

export interface AnalyticsSummary {
    period: AnalyticsPeriod;
    totalRevenue: number;
    totalOrders: number;
    totalSateQty: number;
    totalLontongQty: number;
    sourceBreakdown: Record<OrderSource, number>;
    paymentBreakdown: Record<PaymentMethod, number>;
    categoryMix: CategoryMixItem[];
    trend: TrendBucket[];
    peakHours: PeakHourBucket[];
}

export interface AuditLogEntry {
    id: string;
    actorName: string;
    actorRole: string;
    action: string;
    targetType: "ORDER" | "MENU" | "CATEGORY" | "SETTINGS" | "AUTH";
    targetId?: string | null;
    summary: string;
    createdAt: string;
}