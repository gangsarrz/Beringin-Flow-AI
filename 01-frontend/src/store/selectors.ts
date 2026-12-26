import type {
    AppState,
    MenuItem,
    Order,
    OrderStatusCounts,
    OwnerSummaryMetrics,
    PaginationResult,
    QueueProductionSummary,
} from '@/types';
import {
    filterAndSortQueueOrders,
    getOrderStatusCounts,
    getOrdersByOwnerPeriod,
    getOwnerSummaryMetrics,
    getQueueProductionSummary,
} from '@/utils/oderCalculations';
import { paginateItems } from '@/utils/pagination';

export function selectQueueProductionSummary(
    state: AppState
): QueueProductionSummary {
    return getQueueProductionSummary(state.orders, state.menuItems);
}

export function selectActiveOrderCount(state: AppState): number {
    return selectQueueProductionSummary(state).activeOrderCount;
}

export function selectFilteredQueueOrders(
    state: AppState,
    searchQuery = ''
): Order[] {
    const filtered = filterAndSortQueueOrders(
        state.orders,
        state.queueSourceFilter,
        searchQuery
    );
    return state.queueFilter === 'ALL'
        ? filtered
        : filtered.filter((order) => order.status === state.queueFilter);
}

export function selectQueueOrdersPage(
    state: AppState,
    searchQuery = ''
): PaginationResult<Order> {
    return paginateItems(
        selectFilteredQueueOrders(state, searchQuery),
        state.pagination.queue
    );
}

export function selectQueueStatusCounts(
    state: AppState,
    searchQuery = ''
): OrderStatusCounts {
    const baseOrders = filterAndSortQueueOrders(
        state.orders,
        state.queueSourceFilter,
        searchQuery
    );
    return getOrderStatusCounts(baseOrders);
}

export function selectOwnerPeriodData(state: AppState) {
    return getOrdersByOwnerPeriod(
        state.ownerPeriod,
        state.orders,
        state.historicalOrders
    );
}

export function selectOwnerSummaryMetrics(
    state: AppState
): OwnerSummaryMetrics {
    return getOwnerSummaryMetrics(
        selectOwnerPeriodData(state).list,
        state.menuItems
    );
}

export function selectOwnerTransactionsPage(
    state: AppState
): PaginationResult<ReturnType<typeof selectOwnerPeriodData>['list'][number]> {
    return paginateItems(
        selectOwnerPeriodData(state).list,
        state.pagination.ownerTx
    );
}

export function selectCatalogMenuItems(
    state: AppState,
    searchQuery = '',
    categoryFilter = state.menuCrudFilter
): MenuItem[] {
    const query = searchQuery.trim().toLocaleLowerCase();
    return state.menuItems.filter((item) => {
        if (item.internal === true) return false;
        const matchesCategory =
            categoryFilter === 'ALL' || item.category === categoryFilter;
        const matchesSearch =
            query.length === 0 ||
            item.name.toLocaleLowerCase().includes(query) ||
            item.id.toLocaleLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });
}

export function selectCatalogMenuPage(
    state: AppState,
    searchQuery = ''
): PaginationResult<MenuItem> {
    return paginateItems(
        selectCatalogMenuItems(state, searchQuery),
        state.pagination.menu
    );
}
