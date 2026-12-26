'use client';

import { useEffect, useState } from 'react';
import { PaginationBar } from '@/components/ui/PaginationBar';
import type { Order } from '@/types';
import { ordersApi } from '@/services/apiServices';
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
    const [isLoadingOrders, setIsLoadingOrders] = useState(true);
    const [ordersError, setOrdersError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function fetchOrders() {
            try {
                setIsLoadingOrders(true);
                setOrdersError(null);
                const data = await ordersApi.list();
                if (isMounted && Array.isArray(data)) {
                    dispatch({ type: 'SET_ORDERS', orders: data });
                }
            } catch (err) {
                if (isMounted) {
                    dispatch({ type: 'SET_ORDERS', orders: [] });
                    setOrdersError(
                        err instanceof Error
                            ? err.message
                            : 'Gagal memuat data antrian dari API'
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoadingOrders(false);
                }
            }
        }

        fetchOrders();
        return () => {
            isMounted = false;
        };
    }, [dispatch]);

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
            {ordersError && (
                <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                    Gagal mengambil data dari API ({ordersError}).
                </div>
            )}
            {isLoadingOrders && (
                <div className="text-sm text-slate-500">
                    Memuat data antrian dari API...
                </div>
            )}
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
        </div>
    );
}
