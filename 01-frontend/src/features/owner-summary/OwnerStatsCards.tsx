'use client';

import { formatRupiah } from '@/utils/curency';
import { getOwnerSummaryMetrics } from '@/utils/oderCalculations';
import { selectOwnerPeriodData } from '@/store/selectors';
import { useAppStore } from '@/store/AppStoreContext';

export function OwnerStatsCards() {
    const store = useAppStore();
    const metrics = getOwnerSummaryMetrics(
        selectOwnerPeriodData(store).list,
        store.menuItems
    );

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-md border border-border bg-muted/20 p-4">
                <p className="text-xs text-muted-foreground">
                    Total Pendapatan (Lunas)
                </p>
                <p className="mt-1 text-xl font-semibold">
                    {formatRupiah(metrics.paidRevenue)}
                </p>
                <p className="mt-1 text-[11px] font-medium text-amber-700">
                    Piutang / Belum lunas: {formatRupiah(metrics.unpaidRevenue)}
                </p>
            </div>
            <div className="rounded-md border border-border bg-muted/20 p-4">
                <p className="text-xs text-muted-foreground">
                    Total Produksi Terjual
                </p>
                <p className="mt-1 text-xl font-semibold tabular-nums">
                    {metrics.totalSate.toLocaleString('id-ID')} tusuk
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                    Lontong: {metrics.totalLontong.toLocaleString('id-ID')} buah
                    {' • '}Tambahan: {metrics.totalAddons}
                </p>
            </div>
            <div className="rounded-md border border-border bg-muted/20 p-4">
                <p className="text-xs text-muted-foreground">
                    Total Transaksi Valid
                </p>
                <p className="mt-1 text-xl font-semibold tabular-nums">
                    {metrics.validTxCount} Transaksi
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                    {metrics.waCount} WA Pre-Order {' • '}
                    {metrics.onsiteCount} On-Site
                </p>
            </div>
            <div className="rounded-md border border-border bg-muted/20 p-4">
                <p className="text-xs text-muted-foreground">
                    Rata-Rata Nilai Order
                </p>
                <p className="mt-1 text-xl font-semibold">
                    {formatRupiah(metrics.avgOrderValue)}
                </p>
                <p className="mt-1 text-[11px] font-medium text-emerald-600">
                    {metrics.revisionCount} Revisi {' • '}
                    {metrics.cancelCount} Batal
                </p>
            </div>
        </div>
    );
}
