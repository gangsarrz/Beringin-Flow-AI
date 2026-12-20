'use client';

import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { PaginationBar } from '@/components/ui/PaginationBar';
import type { Order } from '@/types';
import {
    filterAndSortQueueOrders,
} from '@/utils/oderCalculations';
import { paginateItems } from '@/utils/pagination';
import {
    selectFilteredQueueOrders,
} from '@/store/selectors';
import { useAppStore } from '@/store/AppStoreContext';
import { EditOrderModal } from './EditOrderModal';
import { QueueGridView } from './QueueGridView';
import { QueueKanbanView } from './QueueKanbanView';
import { QueueKpiCards } from './QueueKpiCards';
import { QueueListView } from './QueueListView';
import { QueueToolbar } from './QueueToolbar';

function KitchenSummaryModal() {
    const {
        orders,
        setThermalSummaryMode,
        thermalSummaryMode,
    } = useAppStore();
    const activeOrders = filterAndSortQueueOrders(orders, 'ALL', '').filter(
        (order) => order.status === 'PENDING' || order.status === 'DIPROSES'
    );
    const totalSate = activeOrders.reduce((sum, order) => sum + order.sateQty, 0);
    const totalLontong = activeOrders.reduce(
        (sum, order) => sum + order.lontongQty,
        0
    );
    const close = () => setThermalSummaryMode(null);

    return (
        <Modal
            open={thermalSummaryMode !== null}
            onClose={close}
            labelledBy="kitchen-summary-title"
            className="max-w-md space-y-4 p-6"
        >
            <div className="flex items-start justify-between">
                <div>
                    <h2
                        id="kitchen-summary-title"
                        className="text-base font-semibold leading-none"
                    >
                        Rekap Antrean Produksi
                    </h2>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                        Format ringkas thermal {thermalSummaryMode ?? '58mm'} untuk bagian
                        pembakaran.
                    </p>
                </div>
                <button
                    type="button"
                    aria-label="Tutup"
                    onClick={close}
                    className="text-lg leading-none text-muted-foreground hover:text-foreground"
                >
                    &times;
                </button>
            </div>

            <div
                data-paper-size={thermalSummaryMode ?? '58mm'}
                className="thermal-receipt mx-auto space-y-2 rounded-md border border-dashed border-paper bg-cultured p-4 text-xs text-raisin shadow-xs"
            >
                <div className="border-b border-dashed border-paper pb-2 text-center font-bold">
                    REKAP ANTREAN PRODUKSI DAPUR
                    <br />
                    <span className="text-[10px] font-normal text-spanish-strong">
                        Sate Beringin Pak Mail • 19 Nov 2026
                    </span>
                </div>
                <div className="max-h-52 space-y-1 overflow-y-auto py-1">
                    {activeOrders.length === 0 ? (
                        <div className="py-3 text-center text-paper">
                            Tidak ada antrean aktif
                        </div>
                    ) : (
                        activeOrders.map((order) => (
                            <div
                                key={order.id}
                                className="border-b border-paper py-1"
                            >
                                <div className="flex justify-between font-bold">
                                    <span>
                                        {order.pickupTime} • #{order.id}
                                    </span>
                                    <span>
                                        {order.sateQty}S / {order.lontongQty}L
                                    </span>
                                </div>
                                <div className="text-[10px] text-spanish-strong">
                                    {order.customerName}
                                    {order.notes ? ` (${order.notes})` : ''}
                                </div>
                            </div>
                        ))
                    )}
                </div>
                <div className="space-y-0.5 border-t border-dashed border-paper pt-2 font-bold">
                    <div className="flex justify-between">
                        <span>TOTAL SATE AKTIF:</span>
                        <span>{totalSate} tusuk</span>
                    </div>
                    <div className="flex justify-between">
                        <span>TOTAL LONTONG AKTIF:</span>
                        <span>{totalLontong} buah</span>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <button
                    type="button"
                    onClick={close}
                    className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent"
                >
                    Tutup
                </button>
                <button
                    type="button"
                    onClick={() => window.print()}
                    className="h-9 rounded-md bg-primary px-3 text-xs font-medium text-white hover:bg-[#9A3412] active:bg-[#7C2D12]"
                >
                    Cetak Rekap
                </button>
            </div>
        </Modal>
    );
}

export function QueueDashboardView() {
    const store = useAppStore();
    const {
        dispatch,
        orders,
        pagination,
        queueSourceFilter,
        queueViewMode,
    } = store;
    const [searchQuery, setSearchQuery] = useState('');

    const allMatchingQueueOrders =
        queueViewMode === 'KANBAN'
            ? filterAndSortQueueOrders(orders, queueSourceFilter, searchQuery)
            : selectFilteredQueueOrders(store, searchQuery);
    const pageResult = paginateItems(
        allMatchingQueueOrders,
        pagination.queue
    );

    return (
        <div className="space-y-6">
            <QueueKpiCards />
            <QueueToolbar
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
            />

            {queueViewMode === 'KANBAN' ? (
                <QueueKanbanView orders={allMatchingQueueOrders} />
            ) : queueViewMode === 'LIST' ? (
                <QueueListView orders={pageResult.items} />
            ) : (
                <QueueGridView orders={pageResult.items} />
            )}

            {queueViewMode !== 'KANBAN' && pageResult.totalItems > 0 && (
                <PaginationBar<Order>
                    result={pageResult}
                    onPageChange={(page) =>
                        dispatch({ type: 'SET_PAGE', key: 'queue', page })
                    }
                    onPageSizeChange={(pageSize) =>
                        dispatch({
                            type: 'SET_PAGE_SIZE',
                            key: 'queue',
                            pageSize,
                        })
                    }
                />
            )}

            <EditOrderModal />
            <KitchenSummaryModal />
        </div>
    );
}
