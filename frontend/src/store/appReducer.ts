import type {
    AppState,
    AppTab,
    Category,
    CategoryFormValues,
    CategoryFilterValue,
    ChartConfig,
    MenuFormValues,
    MenuItem,
    Order,
    OrderStatus,
    OwnerPeriod,
    PrinterConfig,
    QueueViewMode,
    UserRole,
} from '@/types';
import { INITIAL_CATEGORIES } from '@/data/categories';
import { INITIAL_MENU_ITEMS } from '@/data/menu';
import {
    INITIAL_AUDIT_LOGS,
    INITIAL_CHART_CONFIG,
    INITIAL_HISTORICAL_ORDERS,
    INITIAL_ORDERS,
    INITIAL_PAGINATION,
} from '@/data/orders';
import { DEFAULT_PRINTER_CONFIG } from '@/data/receipt';
import {
    buildCartFromOrder,
    generateNextCategoryId,
    generateNextMenuId,
    generateNextOrderId,
} from '@/utils/oderCalculations';
import { getRolePermissions } from '@/utils/badges';
import { reorderReceiptBlocks } from '@/utils/receipt';

export interface AppReducerState extends AppState {
    isAuthenticated: boolean;
}

export type AppAction =
    | { type: 'LOGIN'; role: UserRole }
    | { type: 'LOGOUT' }
    | { type: 'SWITCH_ROLE'; role: UserRole }
    | { type: 'SET_TAB'; tab: AppTab }
    | { type: 'SET_ORDER_INPUT_MODE'; mode: AppState['orderInputMode'] }
    | { type: 'SET_CASH_CALC_MODE'; mode: AppState['cashCalcMode'] }
    | { type: 'SET_OWNER_PERIOD'; period: OwnerPeriod }
    | { type: 'SET_QUEUE_FILTER'; filter: AppState['queueFilter'] }
    | { type: 'SET_QUEUE_SOURCE_FILTER'; filter: AppState['queueSourceFilter'] }
    | { type: 'SET_QUEUE_VIEW_MODE'; mode: QueueViewMode }
    | { type: 'SET_ACTIVE_KANBAN_COLUMN'; column: AppState['activeKanbanCol'] }
    | { type: 'SET_ONSITE_CATEGORY_FILTER'; filter: CategoryFilterValue }
    | { type: 'SET_MENU_CRUD_FILTER'; filter: CategoryFilterValue }
    | { type: 'SET_ONSITE_CART_ITEM'; menuId: string; quantity: number }
    | { type: 'INCREMENT_ONSITE_CART_ITEM'; menuId: string; amount?: number }
    | { type: 'DECREMENT_ONSITE_CART_ITEM'; menuId: string; amount?: number }
    | { type: 'LOAD_ORDER_INTO_ONSITE_CART'; orderId: string }
    | { type: 'CLEAR_ONSITE_CART' }
    | { type: 'SET_LAST_EXTRACTED_PAYLOAD'; payload: AppState['lastExtractedPayload'] }
    | {
          type: 'TOGGLE_CHART_CONFIG';
          section: 'trend';
          key: keyof ChartConfig['trend'];
      }
    | {
          type: 'TOGGLE_CHART_CONFIG';
          section: 'proportion';
          key: keyof ChartConfig['proportion'];
      }
    | { type: 'UPDATE_RECEIPT_SETTINGS'; settings: Partial<PrinterConfig> }
    | { type: 'REORDER_RECEIPT_BLOCK'; fromIndex: number; toIndex: number }
    | { type: 'SET_DRAGGED_RECEIPT_BLOCK'; index: number | null }
    | { type: 'RESET_RECEIPT_SETTINGS' }
    | { type: 'SET_PAGE'; key: keyof AppState['pagination']; page: number }
    | { type: 'SET_PAGE_SIZE'; key: keyof AppState['pagination']; pageSize: number }
    | { type: 'SAVE_CATEGORY'; values: CategoryFormValues }
    | { type: 'DELETE_CATEGORY'; categoryId: string }
    | { type: 'SAVE_MENU_ITEM'; values: MenuFormValues }
    | { type: 'DELETE_MENU_ITEM'; menuId: string }
    | { type: 'TOGGLE_MENU_AVAILABILITY'; menuId: string }
    | {
          type: 'CREATE_ORDER';
          order: Omit<Order, 'id' | 'revisionCount' | 'updatedAt'>;
          updatedAt: string;
      }
    | {
          type: 'REVISE_ORDER';
          orderId: string;
          changes: Partial<Omit<Order, 'id' | 'revisionCount' | 'updatedAt'>>;
          updatedAt: string;
      }
    | { type: 'CANCEL_ORDER'; orderId: string; updatedAt: string }
    | { type: 'DELETE_ORDER'; orderId: string; updatedAt: string }
    | {
          type: 'SET_ORDER_STATUS';
          orderId: string;
          status: OrderStatus;
          updatedAt: string;
      }
    | {
          type: 'MARK_ORDER_PAID';
          orderId: string;
          paymentMethod: Exclude<Order['paymentMethod'], '-'>;
          updatedAt: string;
      }
    | { type: 'SET_ORDERS'; orders: Order[] }
    | { type: 'PREPEND_AUDIT_LOG'; message: string };

function copyOrders(orders: Order[]): Order[] {
    return orders.map((order) => ({
        ...order,
        addons: order.addons.map((addon) => ({ ...addon })),
    }));
}

function prependAudit(state: AppReducerState, message: string): string[] {
    return [message, ...state.auditLogs];
}

function resetPage(
    state: AppReducerState,
    key: keyof AppState['pagination']
): AppState['pagination'] {
    return {
        ...state.pagination,
        [key]: { ...state.pagination[key], page: 1 },
    };
}

export function createInitialAppState(): AppReducerState {
    return {
        isAuthenticated: false,
        currentRole: 'KASIR',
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
        categories: INITIAL_CATEGORIES.map((category) => ({ ...category })),
        menuItems: INITIAL_MENU_ITEMS.map((item) => ({ ...item })),
        orders: copyOrders(INITIAL_ORDERS),
        historicalOrders: INITIAL_HISTORICAL_ORDERS.map((order) => ({
            ...order,
            addons: order.addons.map((addon) => ({ ...addon })),
        })),
        auditLogs: [...INITIAL_AUDIT_LOGS],
    };
}

function hasPermissionForTab(role: UserRole, tab: AppTab): boolean {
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
    }
    return false;
}

function saveCategory(
    categories: Category[],
    values: CategoryFormValues
): Category[] {
    if (values.id) {
        return categories.map((category) =>
            category.id === values.id
                ? { ...category, name: values.name, icon: values.icon, color: values.color }
                : category
        );
    }
    return [
        ...categories,
        { id: generateNextCategoryId(categories.length), name: values.name, icon: values.icon, color: values.color },
    ];
}

function saveMenuItem(menuItems: MenuItem[], values: MenuFormValues): MenuItem[] {
    if (values.id) {
        return menuItems.map((item) =>
            item.id === values.id
                ? {
                      ...item,
                      ...values,
                      id: item.id,
                      internal: item.internal,
                      sateQty: item.sateQty,
                      lontongQty: item.lontongQty,
                  }
                : item
        );
    }
    return [
        ...menuItems,
        {
            ...values,
            id: generateNextMenuId(menuItems),
            available: values.available,
            internal: false,
        },
    ];
}

export function appReducer(
    state: AppReducerState,
    action: AppAction
): AppReducerState {
    switch (action.type) {
        case 'LOGIN':
            return {
                ...state,
                isAuthenticated: true,
                currentRole: action.role,
                currentTab: 'queue',
            };
        case 'LOGOUT':
            return { ...state, isAuthenticated: false, currentTab: 'queue' };
        case 'SWITCH_ROLE':
            return {
                ...state,
                currentRole: action.role,
                currentTab:
                    hasPermissionForTab(action.role, state.currentTab)
                        ? state.currentTab
                        : 'queue',
            };
        case 'SET_TAB':
            return hasPermissionForTab(state.currentRole, action.tab)
                ? { ...state, currentTab: action.tab }
                : state;
        case 'SET_ORDER_INPUT_MODE':
            if (!getRolePermissions(state.currentRole).canAccessOrderInput) return state;
            return { ...state, orderInputMode: action.mode };
        case 'SET_CASH_CALC_MODE':
            return { ...state, cashCalcMode: action.mode };
        case 'SET_OWNER_PERIOD':
            return {
                ...state,
                ownerPeriod: action.period,
                pagination: resetPage(state, 'ownerTx'),
            };
        case 'SET_QUEUE_FILTER':
            return {
                ...state,
                queueFilter: action.filter,
                pagination: resetPage(state, 'queue'),
            };
        case 'SET_QUEUE_SOURCE_FILTER':
            return {
                ...state,
                queueSourceFilter: action.filter,
                pagination: resetPage(state, 'queue'),
            };
        case 'SET_QUEUE_VIEW_MODE':
            return { ...state, queueViewMode: action.mode };
        case 'SET_ACTIVE_KANBAN_COLUMN':
            return { ...state, activeKanbanCol: action.column };
        case 'SET_ONSITE_CATEGORY_FILTER':
            return { ...state, onsiteCatFilter: action.filter };
        case 'SET_MENU_CRUD_FILTER':
            return {
                ...state,
                menuCrudFilter: action.filter,
                pagination: resetPage(state, 'menu'),
            };
        case 'SET_ONSITE_CART_ITEM': {
            if (!getRolePermissions(state.currentRole).canAccessOrderInput) return state;
            const quantity = Math.max(0, action.quantity);
            const onsiteCart = { ...state.onsiteCart };
            if (quantity === 0) delete onsiteCart[action.menuId];
            else onsiteCart[action.menuId] = quantity;
            return { ...state, onsiteCart };
        }
        case 'INCREMENT_ONSITE_CART_ITEM':
            if (!getRolePermissions(state.currentRole).canAccessOrderInput) return state;
            return {
                ...state,
                onsiteCart: {
                    ...state.onsiteCart,
                    [action.menuId]:
                        (state.onsiteCart[action.menuId] ?? 0) + Math.max(1, action.amount ?? 1),
                },
            };
        case 'DECREMENT_ONSITE_CART_ITEM': {
            if (!getRolePermissions(state.currentRole).canAccessOrderInput) return state;
            const quantity = Math.max(
                0,
                (state.onsiteCart[action.menuId] ?? 0) - Math.max(1, action.amount ?? 1)
            );
            const onsiteCart = { ...state.onsiteCart };
            if (quantity === 0) delete onsiteCart[action.menuId];
            else onsiteCart[action.menuId] = quantity;
            return { ...state, onsiteCart };
        }
        case 'LOAD_ORDER_INTO_ONSITE_CART': {
            if (!getRolePermissions(state.currentRole).canAccessOrderInput) return state;
            const order = state.orders.find((item) => item.id === action.orderId);
            return order
                ? { ...state, onsiteCart: buildCartFromOrder(order, state.menuItems) }
                : state;
        }
        case 'CLEAR_ONSITE_CART':
            if (!getRolePermissions(state.currentRole).canAccessOrderInput) return state;
            return { ...state, onsiteCart: {} };
        case 'SET_LAST_EXTRACTED_PAYLOAD':
            if (!getRolePermissions(state.currentRole).canAccessOrderInput) return state;
            return { ...state, lastExtractedPayload: action.payload };
        case 'TOGGLE_CHART_CONFIG': {
            if (action.section === 'trend') {
                return {
                    ...state,
                    chartConfig: {
                        ...state.chartConfig,
                        trend: {
                            ...state.chartConfig.trend,
                            [action.key]: !state.chartConfig.trend[action.key],
                        },
                    },
                };
            }
            return {
                ...state,
                chartConfig: {
                    ...state.chartConfig,
                    proportion: {
                        ...state.chartConfig.proportion,
                        [action.key]: !state.chartConfig.proportion[action.key],
                    },
                },
            };
        }
        case 'UPDATE_RECEIPT_SETTINGS':
            if (!getRolePermissions(state.currentRole).canAccessReceiptSettings) return state;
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
            if (!getRolePermissions(state.currentRole).canAccessReceiptSettings) return state;
            return {
                ...state,
                receiptSettings: {
                    ...DEFAULT_PRINTER_CONFIG,
                    blockOrder: [...DEFAULT_PRINTER_CONFIG.blockOrder],
                },
            };
        case 'REORDER_RECEIPT_BLOCK': {
            const blockOrder = reorderReceiptBlocks(
                state.receiptSettings.blockOrder,
                action.fromIndex,
                action.toIndex
            );
            return blockOrder === state.receiptSettings.blockOrder
                ? state
                : {
                      ...state,
                      receiptSettings: { ...state.receiptSettings, blockOrder },
                  };
        }
        case 'SET_PAGE':
            return {
                ...state,
                pagination: {
                    ...state.pagination,
                    [action.key]: {
                        ...state.pagination[action.key],
                        page: Math.max(1, Math.floor(action.page)),
                    },
                },
            };
        case 'SET_PAGE_SIZE':
            return {
                ...state,
                pagination: {
                    ...state.pagination,
                    [action.key]: {
                        page: 1,
                        pageSize: Math.max(1, Math.floor(action.pageSize)),
                    },
                },
            };
        case 'SAVE_CATEGORY': {
            if (!getRolePermissions(state.currentRole).canAccessMenuCrud) return state;
            const previous = action.values.id
                ? state.categories.find((category) => category.id === action.values.id)
                : undefined;
            const categories = saveCategory(state.categories, action.values);
            const menuItems =
                previous && previous.name !== action.values.name
                    ? state.menuItems.map((item) =>
                          item.category === previous.name
                              ? { ...item, category: action.values.name }
                              : item
                      )
                    : state.menuItems;
            return {
                ...state,
                categories,
                menuItems,
                pagination: resetPage(state, 'menu'),
            };
        }
        case 'DELETE_CATEGORY': {
            if (!getRolePermissions(state.currentRole).canAccessMenuCrud) return state;
            const category = state.categories.find((item) => item.id === action.categoryId);
            if (!category) return state;
            const remaining = state.categories.filter((item) => item.id !== action.categoryId);
            const fallbackCategory = remaining[0]?.name;
            return {
                ...state,
                categories: remaining,
                menuItems: fallbackCategory
                    ? state.menuItems.map((item) =>
                          item.category === category.name
                              ? { ...item, category: fallbackCategory }
                              : item
                      )
                    : state.menuItems,
                pagination: resetPage(state, 'menu'),
            };
        }
        case 'SAVE_MENU_ITEM':
            if (!getRolePermissions(state.currentRole).canAccessMenuCrud) return state;
            return {
                ...state,
                menuItems: saveMenuItem(state.menuItems, action.values),
                pagination: resetPage(state, 'menu'),
            };
        case 'DELETE_MENU_ITEM': {
            if (!getRolePermissions(state.currentRole).canAccessMenuCrud) return state;
            const menuItems = state.menuItems.filter((item) => item.id !== action.menuId);
            if (menuItems.length === state.menuItems.length) return state;
            const onsiteCart = { ...state.onsiteCart };
            delete onsiteCart[action.menuId];
            return {
                ...state,
                menuItems,
                onsiteCart,
                pagination: resetPage(state, 'menu'),
            };
        }
        case 'TOGGLE_MENU_AVAILABILITY':
            if (!getRolePermissions(state.currentRole).canAccessMenuCrud) return state;
            return {
                ...state,
                menuItems: state.menuItems.map((item) =>
                    item.id === action.menuId
                        ? { ...item, available: !item.available }
                        : item
                ),
            };
        case 'CREATE_ORDER': {
            if (!getRolePermissions(state.currentRole).canAccessOrderInput) return state;
            const order: Order = {
                ...action.order,
                id: generateNextOrderId(state.orders.length),
                revisionCount: 0,
                updatedAt: action.updatedAt,
                addons: action.order.addons.map((addon) => ({ ...addon })),
            };
            return {
                ...state,
                orders: [order, ...state.orders],
                auditLogs: prependAudit(
                    state,
                    `${action.updatedAt} — Pesanan baru #${order.id} (${order.customerName}) dicatat via ${order.source}.`
                ),
                pagination: resetPage(state, 'queue'),
            };
        }
        case 'REVISE_ORDER': {
            if (!getRolePermissions(state.currentRole).canEditOrPayOrder) return state;
            const order = state.orders.find((item) => item.id === action.orderId);
            if (!order) return state;
            const updated = {
                ...order,
                ...action.changes,
                id: order.id,
                revisionCount: order.revisionCount + 1,
                updatedAt: action.updatedAt,
                addons: action.changes.addons
                    ? action.changes.addons.map((addon) => ({ ...addon }))
                    : order.addons,
            };
            return {
                ...state,
                orders: state.orders.map((item) =>
                    item.id === action.orderId ? updated : item
                ),
                auditLogs: prependAudit(
                    state,
                    `${action.updatedAt} — Revisi #${updated.id} (${updated.customerName}) disimpan.`
                ),
                pagination: resetPage(state, 'queue'),
            };
        }
        case 'CANCEL_ORDER': {
            if (!getRolePermissions(state.currentRole).canEditOrPayOrder) return state;
            const order = state.orders.find((item) => item.id === action.orderId);
            if (!order) return state;
            const updated = { ...order, status: 'DIBATALKAN' as const, updatedAt: action.updatedAt };
            return {
                ...state,
                orders: state.orders.map((item) =>
                    item.id === action.orderId ? updated : item
                ),
                auditLogs: prependAudit(
                    state,
                    `${action.updatedAt} — Pesanan #${updated.id} (${updated.customerName}) DIBATALKAN.`
                ),
                pagination: resetPage(state, 'queue'),
            };
        }
        case 'DELETE_ORDER': {
            if (!getRolePermissions(state.currentRole).canEditOrPayOrder) return state;
            const order = state.orders.find((item) => item.id === action.orderId);
            if (!order) return state;
            return {
                ...state,
                orders: state.orders.filter((item) => item.id !== action.orderId),
                auditLogs: prependAudit(
                    state,
                    `${action.updatedAt} — Pesanan #${order.id} (${order.customerName}) dihapus.`
                ),
                pagination: resetPage(state, 'queue'),
            };
        }
        case 'SET_ORDER_STATUS': {
            const order = state.orders.find((item) => item.id === action.orderId);
            if (!order) return state;
            const updated = { ...order, status: action.status, updatedAt: action.updatedAt };
            return {
                ...state,
                orders: state.orders.map((item) =>
                    item.id === action.orderId ? updated : item
                ),
                auditLogs: prependAudit(
                    state,
                    `${action.updatedAt} — Status #${updated.id} (${updated.customerName}) diubah menjadi ${action.status}.`
                ),
            };
        }
        case 'MARK_ORDER_PAID': {
            if (!getRolePermissions(state.currentRole).canEditOrPayOrder) return state;
            const order = state.orders.find((item) => item.id === action.orderId);
            if (!order) return state;
            const updated: Order = {
                ...order,
                paymentStatus: 'LUNAS',
                paymentMethod: action.paymentMethod,
                status: 'SELESAI',
                updatedAt: action.updatedAt,
            };
            return {
                ...state,
                orders: state.orders.map((item) =>
                    item.id === action.orderId ? updated : item
                ),
                auditLogs: prependAudit(
                    state,
                    `${action.updatedAt} — Tagihan #${updated.id} (${updated.customerName}) LUNAS via ${action.paymentMethod}.`
                ),
            };
        }
        case 'SET_ORDERS':
            return {
                ...state,
                orders: action.orders,
            };

        case 'PREPEND_AUDIT_LOG':
            return { ...state, auditLogs: prependAudit(state, action.message) };
        default:
            return state;
    }
}
