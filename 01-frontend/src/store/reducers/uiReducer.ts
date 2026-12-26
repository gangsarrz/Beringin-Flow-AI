import type { AppState, AppTab, UserRole } from '@/types';
import { DEFAULT_PRINTER_CONFIG } from '@/data/receipt';
import { getRolePermissions } from '@/utils/badges';
import { buildCartFromOrder } from '@/utils/oderCalculations';
import { reorderReceiptBlocks } from '@/utils/receipt';
import type { AppAction, AppReducerState } from '../actions';

function canAccessTab(role: UserRole, tab: AppTab): boolean {
    const permissions = getRolePermissions(role);
    switch (tab) {
        case 'queue':
            return true;
        case 'order-input':
            return permissions.canAccessOrderInput;
        case 'menu-crud':
            return permissions.canAccessMenuCrud;
        case 'owner-summary':
            return permissions.canAccessOwnerSummary;
        case 'receipt-settings':
            return permissions.canAccessReceiptSettings;
        case 'users-crud':
            return role === 'PEMILIK';
        default:
            return false;
    }
}

function resetPage(state: AppReducerState, key: keyof AppState['pagination']): AppState['pagination'] {
    return {
        ...state.pagination,
        [key]: { ...state.pagination[key], page: 1 },
    };
}

export function uiReducer(
    state: AppReducerState,
    action: AppAction
): AppReducerState | null {
    switch (action.type) {
        case 'LOGIN':
            return { ...state, isAuthenticated: true, currentRole: action.role, currentTab: 'queue' };

        case 'LOGOUT':
            return { ...state, isAuthenticated: false, currentTab: 'queue' };

        case 'SWITCH_ROLE':
            return {
                ...state,
                currentRole: action.role,
                currentTab: canAccessTab(action.role, state.currentTab) ? state.currentTab : 'queue',
            };

        case 'SET_TAB':
            return {
                ...state,
                currentTab: canAccessTab(state.currentRole, action.tab) ? action.tab : 'queue',
            };

        case 'SET_ORDER_INPUT_MODE':
            return { ...state, orderInputMode: action.mode };

        case 'SET_CASH_CALC_MODE':
            return { ...state, cashCalcMode: action.mode };

        case 'SET_OWNER_PERIOD':
            return { ...state, ownerPeriod: action.period, pagination: resetPage(state, 'ownerTx') };

        case 'SET_QUEUE_FILTER':
            return { ...state, queueFilter: action.filter, pagination: resetPage(state, 'queue') };

        case 'SET_QUEUE_SOURCE_FILTER':
            return { ...state, queueSourceFilter: action.filter, pagination: resetPage(state, 'queue') };

        case 'SET_QUEUE_VIEW_MODE':
            return { ...state, queueViewMode: action.mode };

        case 'SET_ACTIVE_KANBAN_COLUMN':
            return { ...state, activeKanbanCol: action.column };

        case 'SET_ONSITE_CATEGORY_FILTER':
            return { ...state, onsiteCatFilter: action.filter };

        case 'SET_MENU_CRUD_FILTER':
            return { ...state, menuCrudFilter: action.filter, pagination: resetPage(state, 'menu') };

        case 'SET_ONSITE_CART_ITEM': {
            const nextCart = { ...state.onsiteCart };
            if (action.quantity <= 0) delete nextCart[action.menuId];
            else nextCart[action.menuId] = action.quantity;
            return { ...state, onsiteCart: nextCart };
        }

        case 'INCREMENT_ONSITE_CART_ITEM':
            return {
                ...state,
                onsiteCart: {
                    ...state.onsiteCart,
                    [action.menuId]: (state.onsiteCart[action.menuId] || 0) + (action.amount ?? 1),
                },
            };

        case 'DECREMENT_ONSITE_CART_ITEM': {
            const nextQty = (state.onsiteCart[action.menuId] || 0) - (action.amount ?? 1);
            const nextCart = { ...state.onsiteCart };
            if (nextQty <= 0) delete nextCart[action.menuId];
            else nextCart[action.menuId] = nextQty;
            return { ...state, onsiteCart: nextCart };
        }

        case 'LOAD_ORDER_INTO_ONSITE_CART': {
            const order = state.orders.find((o) => o.id === action.orderId);
            if (!order) return state;
            return { ...state, onsiteCart: buildCartFromOrder(order, state.menuItems) };
        }

        case 'CLEAR_ONSITE_CART':
            return { ...state, onsiteCart: {} };

        case 'SET_LAST_EXTRACTED_PAYLOAD':
            return { ...state, lastExtractedPayload: action.payload };

        case 'TOGGLE_CHART_CONFIG': {
            const currentChart = state.chartConfig[action.section] as unknown as Record<string, boolean>;
            return {
                ...state,
                chartConfig: {
                    ...state.chartConfig,
                    [action.section]: { ...currentChart, [action.key]: !currentChart[action.key] },
                },
            };
        }

        case 'SET_RECEIPT_SETTINGS':
            return { ...state, receiptSettings: action.settings };

        case 'UPDATE_RECEIPT_SETTINGS':
            return {
                ...state,
                receiptSettings: {
                    ...state.receiptSettings,
                    ...action.settings,
                    blockOrder: action.settings.blockOrder
                        ? [...action.settings.blockOrder]
                        : [...state.receiptSettings.blockOrder],
                },
            };

        case 'SET_DRAGGED_RECEIPT_BLOCK':
            return { ...state, draggedReceiptBlockIdx: action.index };

        case 'RESET_RECEIPT_SETTINGS':
            return {
                ...state,
                receiptSettings: { ...DEFAULT_PRINTER_CONFIG, blockOrder: [...DEFAULT_PRINTER_CONFIG.blockOrder] },
                draggedReceiptBlockIdx: null,
            };

        case 'REORDER_RECEIPT_BLOCK':
            return {
                ...state,
                receiptSettings: {
                    ...state.receiptSettings,
                    blockOrder: reorderReceiptBlocks(state.receiptSettings.blockOrder, action.fromIndex, action.toIndex),
                },
                draggedReceiptBlockIdx: null,
            };

        case 'SET_PAGE':
            return {
                ...state,
                pagination: { ...state.pagination, [action.key]: { ...state.pagination[action.key], page: action.page } },
            };

        case 'SET_PAGE_SIZE':
            return {
                ...state,
                pagination: { ...state.pagination, [action.key]: { page: 1, pageSize: action.pageSize } },
            };

        default:
            return null;
    }
}
