'use client';

import type { KanbanColumnKey, Order, OrderStatus } from '@/types';
import {
    getDeliveryBadgeMeta,
    getRolePermissions,
    getSourceBadgeMeta,
} from '@/utils/badges';
import { formatRupiah } from '@/utils/curency';
import { formatTimeHHMM } from '@/utils/dateTime';
import {
    calculateOrderTotal,
    getOrderItemsSummary,
} from '@/utils/oderCalculations';
import { useAppStore } from '@/store/AppStoreContext';

interface QueueKanbanViewProps {
    orders: Order[];
}

const KANBAN_COLUMNS: Array<{
    key: KanbanColumnKey;
    title: string;
    dot: string;
    next: OrderStatus | null;
    nextLabel: string;
}> = [
    {
        key: 'PENDING',
        title: 'Pending (Menunggu)',
        dot: 'bg-amber-500',
        next: 'DIPROSES',
        nextLabel: 'Mulai Bakar →',
    },
    {
        key: 'DIPROSES',
        title: 'Sedang Dibakar',
        dot: 'bg-sky-500',
        next: 'SELESAI',
        nextLabel: 'Selesai ✓',
    },
    {
        key: 'SELESAI',
        title: 'Siap Ambil / Selesai',
        dot: 'bg-emerald-500',
        next: null,
        nextLabel: '',
    },
];

const ACTIVE_COLUMN_CLASS: Record<KanbanColumnKey, string> = {
    PENDING: 'bg-[#C2410C] text-white',
    DIPROSES: 'bg-[#0369A1] text-white',
    SELESAI: 'bg-[#077D1F] text-white',
};

export function QueueKanbanView({ orders }: QueueKanbanViewProps) {
    const {
        currentRole,
        activeKanbanCol,
        dispatch,
        menuItems,
        setCashierOrderId,
    } = useAppStore();
    const permissions = getRolePermissions(currentRole);

    const updateStatus = (orderId: string, status: OrderStatus) => {
        dispatch({
            type: 'SET_ORDER_STATUS',
            orderId,
            status,
            updatedAt: formatTimeHHMM(new Date()),
        });
    };

    return (
        <div>
            <div className="mb-3 grid grid-cols-3 gap-1.5 rounded-lg border border-border bg-muted p-1 lg:hidden">
                {KANBAN_COLUMNS.map((column) => {
                    const count = orders.filter(
                        (order) => order.status === column.key
                    ).length;
                    const active = activeKanbanCol === column.key;
                    return (
                        <button
                            key={column.key}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                                dispatch({
                                    type: 'SET_ACTIVE_KANBAN_COLUMN',
                                    column: column.key,
                                })
                            }
                            className={`flex h-8 items-center justify-center gap-1.5 rounded-md px-2 text-[11px] font-medium transition-all ${
                                active
                                    ? `${ACTIVE_COLUMN_CLASS[column.key]} shadow-sm`
                                    : 'text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                            }`}
                        >
                            <span
                                className={`h-2 w-2 shrink-0 rounded-full ${column.dot}`}
                            />
                            <span className="truncate">{column.key}</span>
                            <span className="font-mono text-[10px]">({count})</span>
                        </button>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {KANBAN_COLUMNS.map((column) => {
                    const columnOrders = orders.filter(
                        (order) => order.status === column.key
                    );
                    const totalSate = columnOrders.reduce(
                        (sum, order) => sum + order.sateQty,
                        0
                    );
                    const nextStatus = column.next;
                    const mobileVisibility =
                        activeKanbanCol === column.key ? 'block' : 'hidden lg:block';

                    return (
                        <section
                            key={column.key}
                            className={`${mobileVisibility} space-y-3.5 rounded-lg border border-border bg-muted/30 p-3.5`}
                        >
                            <div className="flex items-center justify-between border-b border-border pb-2.5">
                                <div className="flex items-center gap-2">
                                    <span
                                        className={`h-2.5 w-2.5 rounded-full ${column.dot}`}
                                    />
                                    <h2 className="text-xs font-semibold">{column.title}</h2>
                                    <span className="rounded-full border border-border bg-background px-1.5 py-0.2 font-mono text-[10px]">
                                        {columnOrders.length}
                                    </span>
                                </div>
                                <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                                    {totalSate} tusuk
                                </span>
                            </div>

                            <div className="space-y-2.5">
                                {columnOrders.length === 0 ? (
                                    <div className="rounded-md border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                                        Tidak ada antrean
                                    </div>
                                ) : (
                                    columnOrders.map((order) => {
                                        const sourceBadge = getSourceBadgeMeta(order.source);
                                        const deliveryBadge = getDeliveryBadgeMeta(
                                            order.deliveryType
                                        );
                                        return (
                                            <article
                                                key={order.id}
                                                className="space-y-2.5 rounded-md border border-border bg-background p-3.5 shadow-2xs"
                                            >
                                                <div className="flex items-start justify-between gap-2">
                                                    <div>
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="font-mono text-xs font-bold">
                                                                #{order.id}
                                                            </span>
                                                            <span className="rounded bg-muted px-1.5 py-0.2 font-mono text-[11px] font-semibold">
                                                                {order.pickupTime}
                                                            </span>
                                                        </div>
                                                        <div className="mt-1 text-xs font-semibold">
                                                            {order.customerName}
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col items-end gap-1">
                                                        <span className={sourceBadge.className}>
                                                            {sourceBadge.label}
                                                        </span>
                                                        <span className={deliveryBadge.className}>
                                                            {deliveryBadge.label}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="text-xs font-medium text-foreground">
                                                    {getOrderItemsSummary(order, menuItems)}
                                                </div>
                                                {order.deliveryType === 'KIRIM' &&
                                                    order.deliveryAddress && (
                                                        <div className="rounded border border-sky-200 bg-sky-50/80 px-2 py-1 text-[11px] text-sky-800">
                                                            Antar ke: {order.deliveryAddress}
                                                        </div>
                                                    )}
                                                {order.notes && (
                                                    <div className="rounded border border-amber-200 bg-amber-50/80 px-2 py-1 text-[11px] text-amber-800">
                                                        {order.notes}
                                                    </div>
                                                )}

                                                <div className="flex items-center justify-between gap-2 border-t border-border pt-2">
                                                    <span className="font-mono text-[11px] font-semibold">
                                                        {formatRupiah(
                                                            calculateOrderTotal(order, menuItems)
                                                        )}
                                                    </span>
                                                    <div className="flex items-center gap-1.5">
                                                        {nextStatus && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    updateStatus(
                                                                        order.id,
                                                                        nextStatus
                                                                    )
                                                                }
                                                                className={`h-7 rounded-md px-2.5 text-[11px] font-medium ${
                                                                    nextStatus === 'SELESAI'
                                                                        ? 'bg-success text-white hover:bg-[#066519] active:bg-[#055215]'
                                                                        : 'bg-primary text-white hover:bg-[#9A3412] active:bg-[#7C2D12]'
                                                                }`}
                                                            >
                                                                {column.nextLabel}
                                                            </button>
                                                        )}
                                                        {permissions.canEditOrPayOrder && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setCashierOrderId(order.id)
                                                                }
                                                                className="h-7 rounded-md border border-input bg-background px-2 text-[11px] font-medium hover:bg-accent"
                                                            >
                                                                {order.paymentStatus === 'LUNAS'
                                                                    ? 'Nota'
                                                                    : 'Bayar'}
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            </article>
                                        );
                                    })
                                )}
                            </div>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}
