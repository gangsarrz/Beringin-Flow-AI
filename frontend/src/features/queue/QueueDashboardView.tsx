'use client';

import { useState } from 'react';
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
        </div>
    );
}
