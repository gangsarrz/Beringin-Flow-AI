'use client';

import type { OwnerPeriod } from '@/types';
import { ThermalSummaryModal } from '@/features/cashier/ThermalSummaryModal';
import { useAppStore } from '@/store/AppStoreContext';
import { selectOwnerPeriodData } from '@/store/selectors';
import { OwnerInsightsRow } from './OwnerInsightsRow';
import { OwnerProportionCard } from './OwnerProportionCard';
import { OwnerStatsCards } from './OwnerStatsCards';
import { OwnerTransactionsTable } from './OwnerTransactionsTable';
import { OwnerTrendChart } from './OwnerTrendChart';

const OWNER_PERIODS: { key: OwnerPeriod; label: string }[] = [
    { key: 'DAILY', label: 'Harian' },
    { key: 'WEEKLY', label: 'Mingguan' },
    { key: 'MONTHLY', label: 'Bulanan' },
];

export function OwnerSummaryView() {
    const store = useAppStore();
    const { dispatch, ownerPeriod, receiptSettings, setThermalSummaryMode } =
        store;
    const periodData = selectOwnerPeriodData(store);

    return (
        <>
            <div className="rounded-lg border border-border bg-card p-6 text-card-foreground shadow-2xs">
                <div className="space-y-6">
                    <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 lg:flex-row lg:items-center">
                        <div>
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-base font-semibold tracking-tight">
                                    Rekapitulasi Pendapatan & Daftar Transaksi
                                </h2>
                                <span className="rounded-full border border-border bg-secondary px-2 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground">
                                    {periodData.label}
                                </span>
                            </div>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Laporan penjualan, rincian transaksi
                                lunas/belum lunas, dan analisis operasional
                                untuk Bpk. Abdul Nasir.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
                            <div
                                className="inline-flex items-center rounded-lg border border-border bg-muted p-1"
                                aria-label="Periode rekap"
                            >
                                {OWNER_PERIODS.map((period) => (
                                    <button
                                        key={period.key}
                                        type="button"
                                        aria-pressed={
                                            ownerPeriod === period.key
                                        }
                                        onClick={() =>
                                            dispatch({
                                                type: 'SET_OWNER_PERIOD',
                                                period: period.key,
                                            })
                                        }
                                        className={`h-7 rounded-md px-3 text-xs transition-all ${
                                            ownerPeriod === period.key
                                                ? 'bg-primary font-semibold text-white shadow-sm hover:bg-[#9A3412] active:bg-[#7C2D12]'
                                                : 'font-medium text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                                        }`}
                                    >
                                        {period.label}
                                    </button>
                                ))}
                            </div>
                            <button
                                type="button"
                                onClick={() =>
                                    setThermalSummaryMode(
                                        receiptSettings.paperSize
                                    )
                                }
                                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-xs font-medium text-white shadow-2xs transition-colors hover:bg-[#9A3412] active:bg-[#7C2D12]"
                            >
                                <svg
                                    className="h-3.5 w-3.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                                    />
                                </svg>
                                Cetak Report
                            </button>
                        </div>
                    </div>

                    <OwnerStatsCards />

                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                        <OwnerTrendChart />
                        <OwnerProportionCard />
                    </div>

                    <OwnerTransactionsTable />
                    <OwnerInsightsRow />
                </div>
            </div>
            <ThermalSummaryModal />
        </>
    );
}
