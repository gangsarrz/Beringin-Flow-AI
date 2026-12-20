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

interface QueueListViewProps {
    orders: Order[];
}

export function QueueListView({ orders }: QueueListViewProps) {
    const {
        currentRole,
        dispatch,
        menuItems,
        setCashierOrderId,
        setEditOrderId,
    } = useAppStore();
    const permissions = getRolePermissions(currentRole);

    if (orders.length === 0) {
        return (
            <div className="rounded-lg border border-dashed border-border bg-card p-10 text-center text-xs text-muted-foreground">
                Tidak ada pesanan yang sesuai filter saat ini.
            </div>
        );
    }

    const advanceStatus = (orderId: string, status: OrderStatus) => {
        dispatch({
            type: 'SET_ORDER_STATUS',
            orderId,
            status,
            updatedAt: formatTimeHHMM(new Date()),
        });
    };

    return (
        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-2xs">
            <table className="w-full border-collapse text-left">
                <thead>
                    <tr className="border-b border-border bg-muted/40 text-[11px] font-medium text-muted-foreground">
                        <th className="px-4 py-3">Jam &amp; ID</th>
                        <th className="px-4 py-3">Pelanggan</th>
                        <th className="px-4 py-3">Rincian Item</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Tagihan</th>
                        <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border text-xs">
                    {orders.map((order) => {
                        const total = calculateOrderTotal(order, menuItems);
                        const sourceBadge = getSourceBadgeMeta(order.source);
                        const deliveryBadge = getDeliveryBadgeMeta(order.deliveryType);
                        const statusBadge = getStatusBadgeMeta(order.status);

                        return (
                            <tr
                                key={order.id}
                                className={`transition-colors hover:bg-muted/30 ${
                                    order.status === 'DIBATALKAN' ? 'opacity-60' : ''
                                }`}
                            >
                                <td className="whitespace-nowrap px-4 py-3 font-mono">
                                    <div className="font-bold">{order.pickupTime}</div>
                                    <div className="text-[10px] text-muted-foreground">
                                        #{order.id}
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="font-semibold">{order.customerName}</div>
                                    <div className="mt-0.5 flex flex-wrap gap-1">
                                        <span className={sourceBadge.className}>
                                            {sourceBadge.label}
                                        </span>
                                        <span className={deliveryBadge.className}>
                                            {deliveryBadge.label}
                                        </span>
                                    </div>
                                    {order.deliveryType === 'KIRIM' &&
                                        order.deliveryAddress && (
                                            <div className="mt-0.5 text-[10px] text-sky-700">
                                                Antar: {order.deliveryAddress}
                                            </div>
                                        )}
                                </td>
                                <td className="px-4 py-3">
                                    <div className="font-medium">
                                        {getOrderItemsSummary(order, menuItems)}
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-4 py-3">
                                    <span className={statusBadge.className}>
                                        {statusBadge.label}
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-right font-mono">
                                    <div className="font-semibold">{formatRupiah(total)}</div>
                                    <div
                                        className={`text-[10px] ${
                                            order.paymentStatus === 'LUNAS'
                                                ? 'font-semibold text-emerald-600'
                                                : 'text-amber-700'
                                        }`}
                                    >
                                        {order.paymentStatus === 'LUNAS'
                                            ? 'LUNAS'
                                            : 'BELUM LUNAS'}
                                    </div>
                                </td>
                                <td className="space-x-1 whitespace-nowrap px-4 py-3 text-right">
                                    {order.status === 'PENDING' && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                advanceStatus(order.id, 'DIPROSES')
                                            }
                                            className="h-7 rounded-md bg-primary px-2 text-[11px] font-medium text-white hover:bg-[#9A3412] active:bg-[#7C2D12]"
                                        >
                                            Proses
                                        </button>
                                    )}
                                    {order.status === 'DIPROSES' && (
                                        <button
                                            type="button"
                                            onClick={() => advanceStatus(order.id, 'SELESAI')}
                                            className="h-7 rounded-md bg-success px-2 text-[11px] font-medium text-white hover:bg-[#066519] active:bg-[#055215]"
                                        >
                                            Selesai
                                        </button>
                                    )}
                                    {permissions.canEditOrPayOrder &&
                                        order.status !== 'DIBATALKAN' && (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() => setEditOrderId(order.id)}
                                                    className="h-7 rounded-md border border-input bg-background px-2 text-[11px] font-medium hover:bg-accent"
                                                >
                                                    Ubah
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setCashierOrderId(order.id)
                                                    }
                                                    className="h-7 rounded-md border border-input bg-background px-2 text-[11px] font-medium hover:bg-accent"
                                                >
                                                    {order.paymentStatus === 'LUNAS'
                                                        ? 'Nota'
                                                        : 'Kasir'}
                                                </button>
                                            </>
                                        )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
