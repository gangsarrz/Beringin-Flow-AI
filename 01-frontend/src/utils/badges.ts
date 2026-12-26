import type {
    DeliveryType,
    OrderSource,
    OrderStatus,
    RolePermissions,
    UserRole,
} from '@/types';

export interface BadgeMeta {
    label: string;
    className: string;
}

export function getSourceBadgeMeta(source: OrderSource): BadgeMeta {
    if (source === 'WA_AI') {
        return {
            label: 'WA Pre-Order',
            className:
                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border border-emerald-200 bg-emerald-50 text-emerald-800',
        };
    }
    return {
        label: 'On-Site',
        className:
            'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border border-border bg-muted text-spanish-strong',
    };
}

export function getDeliveryBadgeMeta(deliveryType: DeliveryType): BadgeMeta {
    if (deliveryType === 'KIRIM') {
        return {
            label: 'Kirim / Antar',
            className:
                'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border border-sky-200 bg-sky-50 text-sky-800',
        };
    }
    return {
        label: 'Ambil',
        className:
            'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border border-paper bg-cultured text-spanish-strong',
    };
}

const STATUS_BADGE_CLASS_MAP: Record<OrderStatus, string> = {
    PENDING: 'border-amber-200 bg-amber-50 text-amber-800',
    DIPROSES: 'border-sky-200 bg-sky-50 text-sky-800',
    SELESAI: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    DIBATALKAN: 'border-rose-200 bg-rose-50 text-rose-800',
};

export function getStatusBadgeMeta(status: OrderStatus): BadgeMeta {
    return {
        label: status,
        className: `px-2 py-0.5 rounded-full text-[10px] font-semibold border ${STATUS_BADGE_CLASS_MAP[status]}`,
    };
}

export function getRolePermissions(role: UserRole): RolePermissions {
    const isKitchen = role === 'DAPUR';
    return {
        canAccessOrderInput: !isKitchen,
        canAccessMenuCrud: !isKitchen,
        canAccessOwnerSummary: !isKitchen,
        canAccessReceiptSettings: !isKitchen,
        canEditOrPayOrder: !isKitchen,
    };
}