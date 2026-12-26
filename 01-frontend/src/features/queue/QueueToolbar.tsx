'use client';

import type { OrderSourceFilter, OrderStatusFilter, QueueViewMode } from '@/types';
import { selectQueueStatusCounts } from '@/store/selectors';
import { useAppStore } from '@/store/AppStoreContext';

interface QueueToolbarProps {
    searchQuery: string;
    onSearchQueryChange: (value: string) => void;
}

const STATUS_FILTERS: Array<{ value: OrderStatusFilter; label: string }> = [
    { value: 'ALL', label: 'Semua' },
    { value: 'PENDING', label: 'Pending' },
    { value: 'DIPROSES', label: 'Diproses' },
    { value: 'SELESAI', label: 'Selesai' },
    { value: 'DIBATALKAN', label: 'Dibatalkan' },
];

const SOURCE_FILTERS: Array<{ value: OrderSourceFilter; label: string }> = [
    { value: 'ALL', label: 'Semua Kanal' },
    { value: 'WA_AI', label: 'WA Pre-Order' },
    { value: 'ON_SITE', label: 'On-Site' },
];

const VIEW_MODES: Array<{
    value: QueueViewMode;
    label: string;
    title: string;
    iconPath: string;
}> = [
    {
        value: 'GRID',
        label: 'Detail',
        title: 'Tampilan Kartu Detail (Grid)',
        iconPath:
            'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z',
    },
    {
        value: 'LIST',
        label: 'List',
        title: 'Tampilan Daftar Ringkas (List)',
        iconPath: 'M4 6h16M4 12h16M4 18h16',
    },
    {
        value: 'KANBAN',
        label: 'Kanban',
        title: 'Tampilan Papan Alur Dapur (Kanban)',
        iconPath:
            'M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2',
    },
];

export function QueueToolbar({
    searchQuery,
    onSearchQueryChange,
}: QueueToolbarProps) {
    const store = useAppStore();
    const { dispatch, queueFilter, queueSourceFilter, queueViewMode, setThermalSummaryMode } =
        store;
    const statusCounts = selectQueueStatusCounts(store, searchQuery);

    return (
        <div className="space-y-3">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
                <div className="flex flex-wrap items-center gap-2">
                    <div
                        className={`inline-flex flex-wrap items-center gap-1 ${
                            queueViewMode === 'KANBAN' ? 'hidden' : ''
                        }`}
                    >
                        {STATUS_FILTERS.map((filter) => {
                            const active = queueFilter === filter.value;
                            return (
                                <button
                                    key={filter.value}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() =>
                                        dispatch({
                                            type: 'SET_QUEUE_FILTER',
                                            filter: filter.value,
                                        })
                                    }
                                    className={`inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors ${
                                        active
                                            ? 'border border-raisin bg-raisin text-white shadow-sm'
                                            : 'border border-[#E2E2E2] bg-white text-[#171826] hover:bg-[#F5F5F5]'
                                    }`}
                                >
                                    <span>{filter.label}</span>
                                    <span
                                        className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                                            active
                                                ? 'bg-white/20 text-white'
                                                : 'bg-[#F5F5F5] text-[#525252]'
                                        }`}
                                    >
                                        {statusCounts[filter.value]}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <span
                        className={`hidden h-4 w-px bg-border sm:inline-block ${
                            queueViewMode === 'KANBAN' ? 'sm:hidden' : ''
                        }`}
                    />

                    <div className="inline-flex items-center rounded-md border border-input bg-muted/40 p-0.5">
                        {SOURCE_FILTERS.map((filter) => {
                            const active = queueSourceFilter === filter.value;
                            return (
                                <button
                                    key={filter.value}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() =>
                                        dispatch({
                                            type: 'SET_QUEUE_SOURCE_FILTER',
                                            filter: filter.value,
                                        })
                                    }
                                    className={`h-7 rounded-sm px-2.5 text-[11px] font-medium transition-colors ${
                                        active
                                            ? 'bg-success text-white shadow-sm'
                                            : 'text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                                    }`}
                                >
                                    {filter.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div className="relative min-w-[180px] flex-1 sm:w-56 sm:flex-none">
                        <svg
                            className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(event) => {
                                const value = event.currentTarget.value;
                                onSearchQueryChange(value);
                                dispatch({
                                    type: 'SET_PAGE',
                                    key: 'queue',
                                    page: 1,
                                });
                            }}
                            placeholder="Cari pelanggan / kode..."
                            aria-label="Cari pelanggan atau kode pesanan"
                            className="h-8 w-full rounded-md border border-input bg-background pl-8 pr-3 text-xs shadow-2xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>

                    <div
                        className="inline-flex items-center rounded-md border border-input bg-muted/40 p-0.5"
                        title="Mode Tampilan Antrean"
                    >
                        {VIEW_MODES.map((mode) => {
                            const active = queueViewMode === mode.value;
                            return (
                                <button
                                    key={mode.value}
                                    type="button"
                                    title={mode.title}
                                    aria-label={mode.title}
                                    aria-pressed={active}
                                    onClick={() =>
                                        dispatch({
                                            type: 'SET_QUEUE_VIEW_MODE',
                                            mode: mode.value,
                                        })
                                    }
                                    className={`inline-flex h-7 items-center gap-1 rounded-sm px-2 text-[11px] font-medium transition-colors ${
                                        active
                                            ? 'bg-raisin text-white shadow-sm'
                                            : 'text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                                    }`}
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
                                            d={mode.iconPath}
                                        />
                                    </svg>
                                    <span className="hidden sm:inline">{mode.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    <button
                        type="button"
                        aria-label="Cetak Rekap Dapur"
                        onClick={() => setThermalSummaryMode('58mm')}
                        className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md border border-input bg-background px-3 text-xs font-medium shadow-2xs transition-colors hover:bg-accent hover:text-accent-foreground"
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
                        Cetak Rekap
                    </button>
                </div>
            </div>
        </div>
    );
}
