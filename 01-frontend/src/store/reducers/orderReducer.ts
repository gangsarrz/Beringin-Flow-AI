import { generateNextOrderId } from '@/utils/oderCalculations';
import type { AppAction, AppReducerState } from '../actions';

export function orderReducer(
    state: AppReducerState,
    action: AppAction
): AppReducerState | null {
    switch (action.type) {
        case 'SET_ORDERS':
            return { ...state, orders: action.orders };

        case 'CREATE_ORDER': {
            const nextOrder = {
                ...action.order,
                id: generateNextOrderId(state.orders.length),
                updatedAt: action.order.updatedAt ?? new Date().toISOString(),
                revisionCount: action.order.revisionCount ?? 0,
            };
            return {
                ...state,
                orders: [...state.orders, nextOrder],
                auditLogs: action.auditMessage
                    ? [action.auditMessage, ...state.auditLogs]
                    : state.auditLogs,
            };
        }

        case 'REVISE_ORDER': {
            const target = state.orders.find((o) => o.id === action.orderId);
            if (!target) return state;
            return {
                ...state,
                orders: state.orders.map((o) =>
                    o.id === action.orderId ? { ...o, ...action.changes } : o
                ),
                auditLogs: action.auditMessage
                    ? [action.auditMessage, ...state.auditLogs]
                    : state.auditLogs,
            };
        }

        case 'CANCEL_ORDER': {
            const target = state.orders.find((o) => o.id === action.orderId);
            if (!target) return state;
            return {
                ...state,
                orders: state.orders.map((o) =>
                    o.id === action.orderId
                        ? { ...o, status: 'DIBATALKAN', updatedAt: action.updatedAt }
                        : o
                ),
                auditLogs: [
                    `Pesanan ${target.id} (${target.customerName}) dibatalkan.`,
                    ...state.auditLogs,
                ],
            };
        }

        case 'DELETE_ORDER': {
            const target = state.orders.find((o) => o.id === action.orderId);
            if (!target) return state;
            return {
                ...state,
                orders: state.orders.filter((o) => o.id !== action.orderId),
                auditLogs: [
                    `Pesanan ${target.id} (${target.customerName}) dihapus.`,
                    ...state.auditLogs,
                ],
            };
        }

        case 'SET_ORDER_STATUS':
            return {
                ...state,
                orders: state.orders.map((o) =>
                    o.id === action.orderId
                        ? { ...o, status: action.status, updatedAt: action.updatedAt }
                        : o
                ),
                auditLogs: action.auditMessage
                    ? [action.auditMessage, ...state.auditLogs]
                    : state.auditLogs,
            };

        case 'MARK_ORDER_PAID':
            return {
                ...state,
                orders: state.orders.map((o) =>
                    o.id === action.orderId
                        ? {
                              ...o,
                              paymentStatus: 'LUNAS',
                              paymentMethod: action.paymentMethod,
                              updatedAt: action.updatedAt,
                          }
                        : o
                ),
                auditLogs: action.auditMessage
                    ? [action.auditMessage, ...state.auditLogs]
                    : state.auditLogs,
            };

        case 'PREPEND_AUDIT_LOG':
            return { ...state, auditLogs: [action.message, ...state.auditLogs] };

        default:
            return null;
    }
}
