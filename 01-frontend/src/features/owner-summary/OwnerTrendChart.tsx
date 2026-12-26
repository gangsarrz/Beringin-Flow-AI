'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { useAppStore } from '@/store/AppStoreContext';
import { selectOwnerPeriodData } from '@/store/selectors';
import { buildOwnerTrendBuckets } from '@/utils/oderCalculations';
import { formatRupiah } from '@/utils/curency';

const TREND_METRICS = [
    { key: 'revenue', label: 'Pendapatan (Rp)', colorClass: 'bg-raisin' },
    { key: 'sate', label: 'Tusuk Sate', colorClass: 'bg-amber-500' },
    { key: 'lontong', label: 'Lontong Terjual', colorClass: 'bg-emerald-500' },
] as const;

export function OwnerTrendChart() {
    const store = useAppStore();
    const { chartConfig, dispatch, menuItems, ownerPeriod } = store;
    const [popoverOpen, setPopoverOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);
    const periodData = selectOwnerPeriodData(store);
    const validOrders = periodData.list.filter(
        (order) => order.status !== 'DIBATALKAN'
    );
    const buckets = buildOwnerTrendBuckets(
        ownerPeriod,
        validOrders,
        menuItems
    );
    const trend = chartConfig.trend;
    const maxRevenue = Math.max(1, ...buckets.map((bucket) => bucket.rev));
    const maxSate = Math.max(1, ...buckets.map((bucket) => bucket.sate));
    const maxLontong = Math.max(
        1,
        ...buckets.map((bucket) => bucket.lontong)
    );
    const activeCount = TREND_METRICS.filter(
        (metric) => trend[metric.key]
    ).length;

    useEffect(() => {
        const handleDocumentClick = (event: MouseEvent) => {
            if (
                event.target instanceof Node &&
                !popoverRef.current?.contains(event.target)
            ) {
                setPopoverOpen(false);
            }
        };
        document.addEventListener('click', handleDocumentClick);
        return () =>
            document.removeEventListener('click', handleDocumentClick);
    }, []);

    const chartTitle =
        ownerPeriod === 'DAILY'
            ? 'Distribusi Pendapatan & Sate per Jam (Harian)'
            : ownerPeriod === 'WEEKLY'
              ? 'Tren Pendapatan & Sate 7 Hari Terakhir (Mingguan)'
              : 'Tren Pendapatan & Sate per Pekan (Bulanan)';
    const chartSubtitle =
        ownerPeriod === 'DAILY'
            ? 'Memetakan lonjakan pesanan dari siang hingga malam hari.'
            : ownerPeriod === 'WEEKLY'
              ? 'Perbandingan performa penjualan harian (13 – 19 Nov 2026).'
              : 'Akumulasi penjualan mingguan sepanjang November 2026.';

    const toggleMetric = (key: (typeof TREND_METRICS)[number]['key']) => {
        dispatch({ type: 'TOGGLE_CHART_CONFIG', section: 'trend', key });
    };

    const gridColumns: CSSProperties = {
        gridTemplateColumns: `repeat(${buckets.length}, minmax(0, 1fr))`,
    };

    return (
        <section className="space-y-4 rounded-lg border border-border bg-card p-5 lg:col-span-7">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                    <h3 className="text-sm font-semibold">{chartTitle}</h3>
                    <p className="text-[11px] text-muted-foreground">
                        {chartSubtitle}
                    </p>
                </div>
                <div className="flex items-center gap-2 self-start">
                    <div className="inline-flex flex-wrap items-center gap-2.5 text-[11px] text-muted-foreground">
                        {TREND_METRICS.filter(
                            (metric) => trend[metric.key]
                        ).map((metric) => (
                            <span
                                key={metric.key}
                                className="inline-flex items-center gap-1"
                            >
                                <span
                                    className={`h-2 w-2 rounded-xs ${metric.colorClass}`}
                                />
                                {metric.key === 'revenue'
                                    ? 'Omzet'
                                    : metric.key === 'sate'
                                      ? 'Sate'
                                      : 'Lontong'}
                            </span>
                        ))}
                    </div>
                    <div ref={popoverRef} className="relative">
                        <button
                            type="button"
                            aria-expanded={popoverOpen}
                            aria-controls="popover-trend-chart"
                            onClick={() =>
                                setPopoverOpen((current) => !current)
                            }
                            className="inline-flex h-7 items-center gap-1 rounded-md border border-input bg-background px-2.5 text-[11px] font-medium shadow-2xs transition-colors hover:bg-accent"
                        >
                            <svg
                                className="h-3.5 w-3.5 text-muted-foreground"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                                />
                            </svg>
                            Metrik
                        </button>
                        {popoverOpen && (
                            <div
                                id="popover-trend-chart"
                                className="absolute right-0 z-20 mt-1.5 w-52 space-y-2 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-md"
                            >
                                <div className="border-b border-border pb-1.5 text-[11px] font-semibold">
                                    Tampilkan di Grafik Tren
                                </div>
                                {TREND_METRICS.map((metric) => (
                                    <label
                                        key={metric.key}
                                        className="flex cursor-pointer items-center gap-2 py-0.5 text-xs"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={trend[metric.key]}
                                            onChange={() =>
                                                toggleMetric(metric.key)
                                            }
                                            className="h-3.5 w-3.5 rounded border-input accent-brand"
                                        />
                                        <span
                                            className={`h-2 w-2 rounded-xs ${metric.colorClass}`}
                                        />
                                        <span>{metric.label}</span>
                                    </label>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {activeCount === 0 ? (
                <div className="flex h-44 items-center justify-center rounded-md border border-dashed border-border text-xs text-muted-foreground">
                    Pilih minimal satu metrik pada tombol{' '}
                    <strong className="mx-1">Metrik</strong> di kanan atas.
                </div>
            ) : (
                <>
                    <div
                        className="grid h-44 items-end gap-3 border-b border-border px-2 pt-4"
                        style={gridColumns}
                    >
                        {buckets.map((bucket) => {
                            const revenuePct = Math.round(
                                (bucket.rev / maxRevenue) * 100
                            );
                            const satePct = Math.round(
                                (bucket.sate / maxSate) * 100
                            );
                            const lontongPct = Math.round(
                                (bucket.lontong / maxLontong) * 100
                            );
                            return (
                                <div
                                    key={bucket.label}
                                    className="group flex h-full flex-col items-center justify-end gap-1.5"
                                >
                                    <div className="text-center font-mono text-[10px] leading-tight text-muted-foreground opacity-85 group-hover:opacity-100">
                                        {trend.revenue && (
                                            <div>
                                                {bucket.rev > 0
                                                    ? `${(bucket.rev / 1000).toFixed(0)}k`
                                                    : '0'}
                                            </div>
                                        )}
                                        {trend.sate && (
                                            <div className="text-amber-600">
                                                {bucket.sate}S
                                            </div>
                                        )}
                                        {trend.lontong && (
                                            <div className="text-emerald-600">
                                                {bucket.lontong}L
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex h-28 w-full max-w-[52px] items-end justify-center gap-1">
                                        {trend.revenue && (
                                            <div
                                                title={`Pendapatan: ${formatRupiah(bucket.rev)}`}
                                                style={{
                                                    height: `${Math.max(4, revenuePct)}%`,
                                                }}
                                                className="flex-1 rounded-t-xs bg-raisin transition-all duration-300"
                                            />
                                        )}
                                        {trend.sate && (
                                            <div
                                                title={`Sate: ${bucket.sate} tusuk`}
                                                style={{
                                                    height: `${Math.max(4, satePct)}%`,
                                                }}
                                                className="flex-1 rounded-t-xs bg-amber-500 transition-all duration-300"
                                            />
                                        )}
                                        {trend.lontong && (
                                            <div
                                                title={`Lontong: ${bucket.lontong} buah`}
                                                style={{
                                                    height: `${Math.max(4, lontongPct)}%`,
                                                }}
                                                className="flex-1 rounded-t-xs bg-emerald-500 transition-all duration-300"
                                            />
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <div
                        className="grid gap-3 px-2 pt-2 text-center"
                        style={gridColumns}
                    >
                        {buckets.map((bucket) => (
                            <span
                                key={bucket.label}
                                className="font-mono text-[11px] font-medium text-muted-foreground"
                            >
                                {bucket.label}
                            </span>
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}
