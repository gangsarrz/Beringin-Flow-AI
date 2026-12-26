'use client';

import { useEffect, useRef, useState } from 'react';
import { useAppStore } from '@/store/AppStoreContext';
import { selectOwnerPeriodData } from '@/store/selectors';
import {
    calculateCategoryRevenueMix,
    calculateChannelRevenueBreakdown,
    calculatePaymentMethodBreakdown,
} from '@/utils/oderCalculations';
import { formatRupiah } from '@/utils/curency';

const PROPORTION_SECTIONS = [
    { key: 'channelDonut', label: 'Proporsi Kanal (WA vs On-Site)' },
    { key: 'paymentBars', label: 'Komposisi Metode Bayar' },
    { key: 'categoryMix', label: 'Proporsi Penjualan Kategori' },
] as const;

const CHANNEL_CIRCUMFERENCE = 2 * Math.PI * 34;

export function OwnerProportionCard() {
    const store = useAppStore();
    const { chartConfig, categories, dispatch, menuItems } = store;
    const [popoverOpen, setPopoverOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);
    const validOrders = selectOwnerPeriodData(store).list.filter(
        (order) => order.status !== 'DIBATALKAN'
    );
    const channelBreakdown = calculateChannelRevenueBreakdown(
        validOrders,
        menuItems
    );
    const paymentBreakdown = calculatePaymentMethodBreakdown(
        validOrders,
        menuItems
    );
    const categoryBreakdown = calculateCategoryRevenueMix(
        validOrders,
        categories,
        menuItems
    );
    const proportion = chartConfig.proportion;
    const visibleSectionCount = PROPORTION_SECTIONS.filter(
        (section) => proportion[section.key]
    ).length;
    const waDash =
        (channelBreakdown.waPct / 100) * CHANNEL_CIRCUMFERENCE;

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

    return (
        <section className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-card p-5 lg:col-span-5">
            <div className="flex items-start justify-between gap-2">
                <div>
                    <div>
                        <h3 className="text-sm font-semibold">
                            Proporsi Kanal & Metode Bayar
                        </h3>
                        <p className="text-[11px] text-muted-foreground">
                            Perbandingan WA Pre-Order vs On-Site serta alat
                            bayar.
                        </p>
                    </div>
                </div>
                <div ref={popoverRef} className="relative shrink-0">
                    <button
                        type="button"
                        aria-expanded={popoverOpen}
                        aria-controls="popover-proportion-chart"
                        onClick={() => setPopoverOpen((current) => !current)}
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
                        Tampilan
                    </button>
                    {popoverOpen && (
                        <div
                            id="popover-proportion-chart"
                            className="absolute right-0 z-20 mt-1.5 w-56 space-y-2 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-md"
                        >
                            <div className="border-b border-border pb-1.5 text-[11px] font-semibold">
                                Pilih Visualisasi Panel
                            </div>
                            {PROPORTION_SECTIONS.map((section) => (
                                <label
                                    key={section.key}
                                    className="flex cursor-pointer items-center gap-2 py-0.5 text-xs"
                                >
                                    <input
                                        type="checkbox"
                                        checked={proportion[section.key]}
                                        onChange={() =>
                                            dispatch({
                                                type: 'TOGGLE_CHART_CONFIG',
                                                section: 'proportion',
                                                key: section.key,
                                            })
                                        }
                                        className="h-3.5 w-3.5 rounded border-input accent-brand"
                                    />
                                    {section.label}
                                </label>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {visibleSectionCount === 0 ? (
                <div className="rounded-md border border-dashed border-border py-8 text-center text-xs text-muted-foreground">
                    Pilih minimal satu item pada menu{' '}
                    <strong>Tampilan</strong> di kanan atas.
                </div>
            ) : (
                <div className="space-y-3">
                    {proportion.channelDonut && (
                        <div className="flex items-center gap-4 pt-1">
                            <div className="relative h-24 w-24 shrink-0">
                                <svg
                                    viewBox="0 0 88 88"
                                    className="h-24 w-24 -rotate-90"
                                    aria-label={`Pendapatan kanal: ${channelBreakdown.waPct}% WA`}
                                    role="img"
                                >
                                    <circle
                                        cx="44"
                                        cy="44"
                                        r="34"
                                        fill="none"
                                        stroke="#D9D9D7"
                                        strokeWidth="11"
                                    />
                                    <circle
                                        cx="44"
                                        cy="44"
                                        r="34"
                                        fill="none"
                                        stroke="#FC8019"
                                        strokeWidth="11"
                                        strokeDasharray={`${waDash} ${CHANNEL_CIRCUMFERENCE}`}
                                        strokeLinecap="butt"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="font-mono text-xs font-bold leading-none">
                                        {channelBreakdown.waPct}%
                                    </span>
                                    <span className="mt-1 text-[9px] text-muted-foreground">
                                        WA PO
                                    </span>
                                </div>
                            </div>
                            <div className="min-w-0 flex-1 space-y-2 text-xs">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                        <span className="h-2.5 w-2.5 rounded-xs bg-brand" />
                                        WA Pre-Order
                                    </span>
                                    <span className="font-mono font-semibold">
                                        {channelBreakdown.waPct}%
                                    </span>
                                </div>
                                <div className="pl-4 font-mono text-[11px] text-foreground">
                                    {formatRupiah(channelBreakdown.waRev)}
                                </div>
                                <div className="flex items-center justify-between gap-2 pt-1">
                                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                                        <span className="h-2.5 w-2.5 rounded-xs bg-paper" />
                                        On-Site Toko
                                    </span>
                                    <span className="font-mono font-semibold">
                                        {channelBreakdown.onsitePct}%
                                    </span>
                                </div>
                                <div className="pl-4 font-mono text-[11px] text-foreground">
                                    {formatRupiah(channelBreakdown.onsiteRev)}
                                </div>
                            </div>
                        </div>
                    )}

                    {proportion.paymentBars && (
                        <div
                            className={`space-y-2 border-border ${
                                proportion.channelDonut
                                    ? 'border-t pt-3'
                                    : ''
                            }`}
                        >
                            <div className="text-[11px] font-semibold text-foreground">
                                Komposisi Pembayaran Lunas
                            </div>
                            <div className="space-y-2 text-xs">
                                {paymentBreakdown.map((item) => (
                                    <div key={item.label} className="space-y-1">
                                        <div className="flex justify-between gap-2 text-[11px]">
                                            <span className="font-medium text-muted-foreground">
                                                {item.label}
                                            </span>
                                            <span className="font-mono font-semibold">
                                                {formatRupiah(item.amount)} ({item.percentage}%)
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                                            <div
                                                className="h-full bg-success transition-all duration-300"
                                                style={{
                                                    width: `${item.percentage}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {proportion.categoryMix && (
                        <div
                            className={`space-y-2 border-border ${
                                proportion.channelDonut ||
                                proportion.paymentBars
                                    ? 'border-t pt-3'
                                    : ''
                            }`}
                        >
                            <div className="text-[11px] font-semibold text-foreground">
                                Proporsi Pendapatan per Kategori
                            </div>
                            <div className="space-y-2 text-xs">
                                {categoryBreakdown.map((item) => (
                                    <div key={item.label} className="space-y-1">
                                        <div className="flex justify-between gap-2 text-[11px]">
                                            <span className="truncate font-medium text-muted-foreground">
                                                {item.label}
                                            </span>
                                            <span className="shrink-0 font-mono font-semibold">
                                                {formatRupiah(item.amount)} ({item.percentage}%)
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                                            <div
                                                className="h-full bg-amber-500 transition-all duration-300"
                                                style={{
                                                    width: `${item.percentage}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </section>
    );
}
