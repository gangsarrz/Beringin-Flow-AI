'use client';

import { useMemo, useState } from 'react';
import type { OrderSourceFilter, PaymentStatusFilter } from '@/types';
import { PaginationBar } from '@/components/ui/PaginationBar';
import { useAppStore } from '@/store/AppStoreContext';
import { selectOwnerPeriodData } from '@/store/selectors';
import { paginateItems } from '@/utils/pagination';
import {
    calculateOrderTotal,
    getOrderItemsSummary,
} from '@/utils/oderCalculations';
import { formatRupiah } from '@/utils/curency';
import { formatIsoDateShortID } from '@/utils/dateTime';
import { getSourceBadgeMeta } from '@/utils/badges';

export function OwnerTransactionsTable() {
    const store = useAppStore();
    const { dispatch, menuItems, pagination } = store;
    const [paymentFilter, setPaymentFilter] =
        useState<PaymentStatusFilter>('ALL');
    const [sourceFilter, setSourceFilter] = useState<OrderSourceFilter>('ALL');
    const periodData = selectOwnerPeriodData(store);
    const filteredRecords = useMemo(
        () =>
            periodData.list.filter((order) => {
                const matchesPayment =
                    paymentFilter === 'ALL' ||
                    order.paymentStatus === paymentFilter;
                const matchesSource =
                    sourceFilter === 'ALL' || order.source === sourceFilter;
                return matchesPayment && matchesSource;
            }),
        [paymentFilter, periodData.list, sourceFilter]
    );
    const page = paginateItems(filteredRecords, pagination.ownerTx);
    const footerTotal = filteredRecords.reduce(
        (sum, order) =>
            order.status === 'DIBATALKAN'
                ? sum
                : sum + calculateOrderTotal(order, menuItems),
        0
    );

    const changePaymentFilter = (value: string) => {
        if (
            value === 'ALL' ||
            value === 'LUNAS' ||
            value === 'BELUM_LUNAS'
        ) {
            setPaymentFilter(value);
            dispatch({ type: 'SET_PAGE', key: 'ownerTx', page: 1 });
        }
    };
    const changeSourceFilter = (value: string) => {
        if (value === 'ALL' || value === 'WA_AI' || value === 'ON_SITE') {
            setSourceFilter(value);
            dispatch({ type: 'SET_PAGE', key: 'ownerTx', page: 1 });
        }
    };

    return (
        <section className="overflow-hidden rounded-lg border border-border">
            <div className="flex flex-col justify-between gap-3 border-b border-border bg-muted/30 p-4 sm:flex-row sm:items-center">
                <div>
                    <h3 className="text-sm font-semibold">
                        Daftar Transaksi & Rincian Pendapatan
                    </h3>
                    <p className="text-[11px] text-muted-foreground">
                        {periodData.subtitle}
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <select
                        aria-label="Filter status bayar"
                        value={paymentFilter}
                        onChange={(event) =>
                            changePaymentFilter(event.currentTarget.value)
                        }
                        className="h-8 rounded-md border border-input bg-background px-2.5 text-xs font-medium"
                    >
                        <option value="ALL">Status Bayar: Semua</option>
                        <option value="LUNAS">Lunas</option>
                        <option value="BELUM_LUNAS">Belum Lunas</option>
                    </select>
                    <select
                        aria-label="Filter kanal"
                        value={sourceFilter}
                        onChange={(event) =>
                            changeSourceFilter(event.currentTarget.value)
                        }
                        className="h-8 rounded-md border border-input bg-background px-2.5 text-xs font-medium"
                    >
                        <option value="ALL">Kanal: Semua</option>
                        <option value="WA_AI">WA Pre-Order</option>
                        <option value="ON_SITE">On-Site</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                    <thead>
                        <tr className="border-b border-border bg-muted/40 text-[11px] font-medium text-muted-foreground">
                            <th className="whitespace-nowrap px-4 py-3">
                                Tanggal & ID
                            </th>
                            <th className="px-4 py-3">Pelanggan</th>
                            <th className="px-4 py-3">Kanal</th>
                            <th className="min-w-52 px-4 py-3">
                                Rincian Pesanan
                            </th>
                            <th className="px-4 py-3">Metode & Status</th>
                            <th className="whitespace-nowrap px-4 py-3 text-right">
                                Nominal
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-xs">
                        {page.items.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="px-4 py-10 text-center text-muted-foreground"
                                >
                                    Tidak ada transaksi yang sesuai filter pada
                                    periode ini.
                                </td>
                            </tr>
                        ) : (
                            page.items.map((order) => {
                                const sourceMeta = getSourceBadgeMeta(
                                    order.source
                                );
                                const isCancelled =
                                    order.status === 'DIBATALKAN';
                                return (
                                    <tr
                                        key={order.id}
                                        className={
                                            isCancelled
                                                ? 'transition-colors hover:bg-muted/30 opacity-55 line-through'
                                                : 'transition-colors hover:bg-muted/30'
                                        }
                                    >
                                        <td className="whitespace-nowrap px-4 py-3 align-top">
                                            <div className="font-mono font-semibold text-foreground">
                                                #{order.id}
                                            </div>
                                            <div className="mt-0.5 text-[10px] text-muted-foreground">
                                                {formatIsoDateShortID(order.date)}{' '}
                                                • {order.pickupTime}
                                            </div>
                                        </td>
                                        <td className="max-w-40 px-4 py-3 align-top">
                                            <div className="truncate font-medium text-foreground">
                                                {order.customerName}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 align-top">
                                            <span
                                                className={sourceMeta.className}
                                            >
                                                {sourceMeta.label}
                                            </span>
                                        </td>
                                        <td className="min-w-52 px-4 py-3 align-top leading-relaxed text-muted-foreground">
                                            {getOrderItemsSummary(
                                                order,
                                                menuItems
                                            )}
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-3 align-top">
                                            {isCancelled ? (
                                                <span className="rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[10px] font-medium text-rose-800">
                                                    DIBATALKAN
                                                </span>
                                            ) : order.paymentStatus ===
                                              'LUNAS' ? (
                                                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-800">
                                                    LUNAS (
                                                    {order.paymentMethod})
                                                </span>
                                            ) : (
                                                <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                                                    BELUM LUNAS
                                                </span>
                                            )}
                                        </td>
                                        <td
                                            className={`whitespace-nowrap px-4 py-3 text-right align-top font-mono text-sm font-semibold ${
                                                isCancelled
                                                    ? 'line-through opacity-60'
                                                    : 'text-foreground'
                                            }`}
                                        >
                                            {formatRupiah(
                                                calculateOrderTotal(
                                                    order,
                                                    menuItems
                                                )
                                            )}
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                    <tfoot className="border-t border-border bg-muted/30 text-xs font-semibold">
                        <tr>
                            <td
                                colSpan={5}
                                className="px-4 py-3 text-right text-muted-foreground"
                            >
                                Total Pendapatan Sesuai Filter (Non-Batal):
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-sm font-bold">
                                {formatRupiah(footerTotal)}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <div className="border-t border-border bg-background">
                <PaginationBar
                    result={page}
                    onPageChange={(nextPage) =>
                        dispatch({
                            type: 'SET_PAGE',
                            key: 'ownerTx',
                            page: nextPage,
                        })
                    }
                    onPageSizeChange={(pageSize) =>
                        dispatch({
                            type: 'SET_PAGE_SIZE',
                            key: 'ownerTx',
                            pageSize,
                        })
                    }
                    className="flex flex-col justify-between gap-3 px-4 py-3 text-xs sm:flex-row sm:items-center"
                />
            </div>
        </section>
    );
}
