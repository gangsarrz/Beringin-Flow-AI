import { INITIAL_CHART_CONFIG, INITIAL_PAGINATION } from '@/data/orders';
import { DEFAULT_PRINTER_CONFIG } from '@/data/receipt';
import type { AppAction, AppReducerState } from './actions';
import { catalogReducer } from './reducers/catalogReducer';
import { orderReducer } from './reducers/orderReducer';
import { uiReducer } from './reducers/uiReducer';

export type { AppAction, AppReducerState } from './actions';

export function createInitialAppState(): AppReducerState {
    return {
        isAuthenticated: false,
        currentRole: 'PEMILIK',
        currentTab: 'queue',
        orderInputMode: 'ON_SITE',
        cashCalcMode: 'ADD',
        ownerPeriod: 'DAILY',
        queueFilter: 'ALL',
        queueSourceFilter: 'ALL',
        queueViewMode: 'GRID',
        activeKanbanCol: 'PENDING',
        onsiteCatFilter: 'ALL',
        menuCrudFilter: 'ALL',
        onsiteCart: {},
        lastExtractedPayload: null,
        chartConfig: {
            trend: { ...INITIAL_CHART_CONFIG.trend },
            proportion: { ...INITIAL_CHART_CONFIG.proportion },
        },
        receiptSettings: {
            ...DEFAULT_PRINTER_CONFIG,
            blockOrder: [...DEFAULT_PRINTER_CONFIG.blockOrder],
        },
        draggedReceiptBlockIdx: null,
        pagination: {
            queue: { ...INITIAL_PAGINATION.queue },
            menu: { ...INITIAL_PAGINATION.menu },
            ownerTx: { ...INITIAL_PAGINATION.ownerTx },
        },
        categories: [],
        menuItems: [],
        orders: [],
        historicalOrders: [],
        auditLogs: [],
    };
}

export function appReducer(
    state: AppReducerState,
    action: AppAction
): AppReducerState {
    return (
        uiReducer(state, action) ??
        catalogReducer(state, action) ??
        orderReducer(state, action) ??
        state
    );
}
