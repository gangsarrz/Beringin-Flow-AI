'use client';

import type { Order, OrderStatus } from '@/types';
import {
    getDeliveryBadgeMeta,
    getRolePermissions,
    getSourceBadgeMeta,
    getStatusBadgeMeta,
} from '@/utils/badges';
import { formatRupiah } from '@/utils/curency';
import { formatTimeHHMM } from '@/utils/dateTime';
import {
    calculateOrderTotal,
    getOrderItemsSummary,
} from '@/utils/oderCalculations';
import { useAppStore } from '@/store/AppStoreContext';

interface QueueGridViewProps {
    orders: Order[];
}

function nextStatus(order: Order): OrderStatus | null {
    if (order.status === 'PENDING') return 'DIPROSES';
    if (order.status === 'DIPROSES') return 'SELESAI';
    return null;
}

export function QueueGridView({ orders }: QueueGridViewProps) {
    const store = useAppStore();
    const {
        currentRole,
        dispatch,
        menuItems,
        setCashierOrderId,
        setEditOrderId,
        showToast,
    } = store;
    const permissions = getRolePermissions(currentRole);

    const advanceStatus = (order: Order, status: OrderStatus) => {
        dispatch({
            type: 'SET_ORDER_STATUS',
            orderId: order.id,
            status,
            updatedAt: formatTimeHHMM(new Date()),
        });
        showToast(`Status #${order.id} → ${status}`);
    };

    const addItems = (order: Order) => {
        dispatch({ type: 'SET_ORDER_INPUT_MODE', mode: 'ON_SITE' });
        dispatch({ type: 'LOAD_ORDER_INTO_ONSITE_CART', orderId: order.id });
        dispatch({ type: 'SET_TAB', tab: 'order-input' });
        showToast(`Pesanan #${order.id} dimuat. Silakan tambah/ubah item.`);
    };

    if (orders.length === 0) {
        return (
            <div className="rounded-lg border border-dashed border-border bg-card p-10 text-center text-xs text-muted-foreground">
                Tidak ada pesanan yang sesuai filter saat ini.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {orders.map((order) => {
                const total = calculateOrderTotal(order, menuItems);
                const itemsText = getOrderItemsSummary(order, menuItems);
                const sourceBadge = getSourceBadgeMeta(order.source);
                const deliveryBadge = getDeliveryBadgeMeta(order.deliveryType);
                const statusBadge = getStatusBadgeMeta(order.status);
                const next = nextStatus(order);

                return (
                    <article
                        key={order.id}
                        className={`flex flex-col justify-between gap-4 rounded-lg border border-border bg-card p-5 text-card-foreground shadow-2xs ${
                            order.status === 'DIBATALKAN' ? 'opacity-60' : ''
                        }`}
                    >
                        <div className="space-y-3">
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="font-mono text-xs font-bold">
                                            #{order.id}
                                        </span>
                                        <span className="rounded bg-secondary px-2 py-0.5 font-mono text-xs font-semibold">
                                            {order.pickupTime} WIB
                                        </span>
                                        <span className={sourceBadge.className}>
                                            {sourceBadge.label}
                                        </span>
                                        <span className={deliveryBadge.className}>
                                            {deliveryBadge.label}
                                        </span>
                                    </div>
                                    <h3 className="mt-1.5 text-sm font-semibold">
                                        {order.customerName}
                                    </h3>
                                    {order.deliveryType === 'KIRIM' &&
                                        order.deliveryAddress && (
                                            <p className="mt-0.5 text-[11px] font-medium text-sky-700">
                                                Antar ke: {order.deliveryAddress}
                                            </p>
                                        )}
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className={statusBadge.className}>
                                        {statusBadge.label}
                                    </span>
                                    <span
                                        className={`font-mono text-[10px] ${
                                            order.paymentStatus === 'LUNAS'
                                                ? 'font-semibold text-emerald-600'
                                                : 'text-amber-700'
                                        }`}
                                    >
                                        {order.paymentStatus === 'LUNAS'
                                            ? `LUNAS (${order.paymentMethod})`
                                            : 'BELUM LUNAS'}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-1 rounded-md border border-border bg-muted/30 p-3 text-xs">
                                <div className="font-semibold">{itemsText}</div>
                                {order.notes && (
                                    <div className="pt-1 text-[11px] text-amber-800">
                                        Catatan: {order.notes}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                            <div>
                                <span className="block text-[11px] text-muted-foreground">
                                    Total Tagihan
                                </span>
                                <span className="font-mono text-sm font-bold">
                                    {formatRupiah(total)}
                                </span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {next === 'DIPROSES' && (
                                    <button
                                        type="button"
                                        onClick={() => advanceStatus(order, 'DIPROSES')}
                                        className="h-8 rounded-md bg-primary px-3 text-xs font-medium text-white hover:bg-[#9A3412] active:bg-[#7C2D12]"
                                    >
                                        Mulai Proses
                                    </button>
                                )}
                                {next === 'SELESAI' && (
                                    <button
                                        type="button"
                                        onClick={() => advanceStatus(order, 'SELESAI')}
                                        className="h-8 rounded-md bg-success px-3 text-xs font-medium text-white hover:bg-[#066519] active:bg-[#055215]"
                                    >
                                        Tandai Selesai
                                    </button>
                                )}
                                {permissions.canAccessOrderInput &&
                                    (order.status === 'PENDING' ||
                                        order.status === 'DIPROSES') && (
                                        <button
                                            type="button"
                                            onClick={() => addItems(order)}
                                            className="h-8 rounded-md border border-input bg-background px-2.5 text-xs font-medium hover:bg-accent"
                                        >
                                            + Tambah Item
                                        </button>
                                    )}
                                {permissions.canEditOrPayOrder &&
                                    order.status !== 'DIBATALKAN' && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => setEditOrderId(order.id)}
                                                className="h-8 rounded-md border border-input bg-background px-2.5 text-xs font-medium hover:bg-accent"
                                            >
                                                Ubah
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setCashierOrderId(order.id)}
                                                className="h-8 rounded-md border border-input bg-background px-2.5 text-xs font-medium hover:bg-accent"
                                            >
                                                {order.paymentStatus === 'LUNAS'
                                                    ? 'Nota'
                                                    : 'Kasir'}
                                            </button>
                                        </>
                                    )}
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
