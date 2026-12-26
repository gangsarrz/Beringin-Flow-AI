'use client';

import { formatRupiah } from '@/utils/curency';
import { getQueueProductionSummary } from '@/utils/oderCalculations';
import { useAppStore } from '@/store/AppStoreContext';

export function QueueKpiCards() {
    const { orders, menuItems } = useAppStore();
    const summary = getQueueProductionSummary(orders, menuItems);

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-border bg-card p-5 text-card-foreground shadow-2xs">
                <div className="flex items-center justify-between space-y-0 pb-2">
                    <span className="text-xs font-medium text-muted-foreground">
                        Total Tusuk Sate (Aktif)
                    </span>
                    <svg
                        className="h-4 w-4 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                        />
                    </svg>
                </div>
                <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-semibold tracking-tight tabular-nums">
                        {summary.totalSate}
                    </span>
                    <span className="text-xs text-muted-foreground">tusuk</span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                    Akumulasi Pending + Diproses
                </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-5 text-card-foreground shadow-2xs">
                <div className="flex items-center justify-between space-y-0 pb-2">
                    <span className="text-xs font-medium text-muted-foreground">
                        Lontong &amp; Tambahan
                    </span>
                    <svg
                        className="h-4 w-4 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                        />
                    </svg>
                </div>
                <div className="flex items-baseline gap-2">
                    <div>
                        <span className="text-2xl font-semibold tracking-tight tabular-nums">
                            {summary.totalLontong}
                        </span>
                        <span className="text-xs text-muted-foreground"> lontong</span>
                    </div>
                    <span className="text-muted-foreground">•</span>
                    <div>
                        <span className="text-lg font-semibold tracking-tight tabular-nums">
                            {summary.totalAddons}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            {' '}minum/snack
                        </span>
                    </div>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                    Siap saji sesuai antrean jam
                </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-5 text-card-foreground shadow-2xs">
                <div className="flex items-center justify-between space-y-0 pb-2">
                    <span className="text-xs font-medium text-muted-foreground">
                        Pesanan Aktif
                    </span>
                    <svg
                        className="h-4 w-4 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                </div>
                <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-semibold tracking-tight tabular-nums">
                        {summary.activeOrderCount}
                    </span>
                    <span className="text-xs text-muted-foreground">antrean</span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                    Terurut berdasarkan jam pengambilan
                </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-5 text-card-foreground shadow-2xs">
                <div className="flex items-center justify-between space-y-0 pb-2">
                    <span className="text-xs font-medium text-muted-foreground">
                        Pendapatan Lunas
                    </span>
                    <svg
                        className="h-4 w-4 text-muted-foreground"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                    </svg>
                </div>
                <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-2xl font-semibold tracking-tight tabular-nums">
                        {formatRupiah(summary.paidRevenue)}
                    </span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                    {summary.unpaidCount} transaksi belum dibayar
                </p>
            </div>
        </div>
    );
}
