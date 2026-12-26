'use client';

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useReducer,
    useRef,
    useState,
} from 'react';
import type { Dispatch, ReactNode } from 'react';
import { DEFAULT_PRINTER_CONFIG } from '@/data/receipt';
import {
    categoriesApi,
    menusApi,
    ordersApi,
    receiptApi,
} from '@/services/apiServices';
import type { AppAction, AppReducerState } from './appReducer';
import { appReducer, createInitialAppState } from './appReducer';

export interface AppToast {
    id: number;
    message: string;
}

export interface AppStoreContextValue extends AppReducerState {
    dispatch: Dispatch<AppAction>;
    toasts: AppToast[];
    showToast: (message: string) => void;
    dismissToast: (id: number) => void;
    editOrderId: string | null;
    setEditOrderId: (orderId: string | null) => void;
    cashierOrderId: string | null;
    setCashierOrderId: (orderId: string | null) => void;
    thermalSummaryMode: '58mm' | '80mm' | null;
    setThermalSummaryMode: (mode: '58mm' | '80mm' | null) => void;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
    const [state, rawDispatch] = useReducer(
        appReducer,
        undefined,
        createInitialAppState
    );
    const stateRef = useRef(state);
    stateRef.current = state;

    const [toasts, setToasts] = useState<AppToast[]>([]);
    const [editOrderId, setEditOrderId] = useState<string | null>(null);
    const [cashierOrderId, setCashierOrderId] = useState<string | null>(null);
    const [thermalSummaryMode, setThermalSummaryMode] = useState<
        '58mm' | '80mm' | null
    >(null);
    const nextToastId = useRef(1);
    const toastTimers = useRef(new Map<number, number>());

    const dismissToast = useCallback((id: number) => {
        const timer = toastTimers.current.get(id);
        if (timer !== undefined) {
            window.clearTimeout(timer);
            toastTimers.current.delete(id);
        }
        setToasts((current) => current.filter((toast) => toast.id !== id));
    }, []);

    const showToast = useCallback((message: string) => {
        const id = nextToastId.current++;
        setToasts((current) => [...current, { id, message }]);
        const timer = window.setTimeout(() => {
            toastTimers.current.delete(id);
            setToasts((current) => current.filter((toast) => toast.id !== id));
        }, 3000);
        toastTimers.current.set(id, timer);
    }, []);

    useEffect(
        () => () => {
            toastTimers.current.forEach((timer) => window.clearTimeout(timer));
            toastTimers.current.clear();
        },
        []
    );

    useEffect(() => {
        let cancelled = false;

        async function hydrateFromBackend() {
            const [ordersRes, menusRes, catsRes, receiptRes] =
                await Promise.allSettled([
                    ordersApi.list(),
                    menusApi.list(),
                    categoriesApi.list(),
                    receiptApi.get(),
                ]);

            if (cancelled) return;

            if (ordersRes.status === 'fulfilled') {
                rawDispatch({ type: 'SET_ORDERS', orders: ordersRes.value });
            }
            if (menusRes.status === 'fulfilled') {
                rawDispatch({ type: 'SET_MENUS', menuItems: menusRes.value });
            }
            if (catsRes.status === 'fulfilled') {
                rawDispatch({
                    type: 'SET_CATEGORIES',
                    categories: catsRes.value,
                });
            }
            if (receiptRes.status === 'fulfilled') {
                rawDispatch({
                    type: 'SET_RECEIPT_SETTINGS',
                    settings: receiptRes.value,
                });
            }
        }

        hydrateFromBackend().catch(() => undefined);

        return () => {
            cancelled = true;
        };
    }, []);

    const dispatch = useCallback<Dispatch<AppAction>>(
        (action) => {
            const prevState = stateRef.current;
            rawDispatch(action);

            void (async () => {
                try {
                    switch (action.type) {
                        case 'CREATE_ORDER': {
                            await ordersApi.create(action.order);
                            const freshOrders = await ordersApi.list();
                            rawDispatch({
                                type: 'SET_ORDERS',
                                orders: freshOrders,
                            });
                            break;
                        }
                        case 'REVISE_ORDER': {
                            await ordersApi.revise(
                                action.orderId,
                                action.changes
                            );
                            const freshOrders = await ordersApi.list();
                            rawDispatch({
                                type: 'SET_ORDERS',
                                orders: freshOrders,
                            });
                            break;
                        }
                        case 'SET_ORDER_STATUS': {
                            await ordersApi.updateStatus(
                                action.orderId,
                                action.status
                            );
                            break;
                        }
                        case 'CANCEL_ORDER': {
                            await ordersApi.updateStatus(
                                action.orderId,
                                'DIBATALKAN'
                            );
                            break;
                        }
                        case 'MARK_ORDER_PAID': {
                            await ordersApi.markPaid(action.orderId, {
                                paymentMethod: action.paymentMethod,
                            });
                            break;
                        }
                        case 'DELETE_ORDER': {
                            await ordersApi.remove(action.orderId);
                            break;
                        }
                        case 'SAVE_MENU_ITEM': {
                            if (action.values.id) {
                                await menusApi.update(
                                    action.values.id,
                                    action.values
                                );
                            } else {
                                await menusApi.create(action.values);
                            }
                            const freshMenus = await menusApi.list();
                            rawDispatch({
                                type: 'SET_MENUS',
                                menuItems: freshMenus,
                            });
                            break;
                        }
                        case 'DELETE_MENU_ITEM': {
                            await menusApi.remove(action.menuId);
                            break;
                        }
                        case 'TOGGLE_MENU_AVAILABILITY': {
                            const target = prevState.menuItems.find(
                                (item) => item.id === action.menuId
                            );
                            if (target) {
                                await menusApi.toggleAvailability(
                                    action.menuId,
                                    !target.available
                                );
                            }
                            break;
                        }
                        case 'UPDATE_RECEIPT_SETTINGS': {
                            await receiptApi.update({
                                ...prevState.receiptSettings,
                                ...action.settings,
                            });
                            break;
                        }
                        case 'REORDER_RECEIPT_BLOCK': {
                            const nextOrder = [
                                ...prevState.receiptSettings.blockOrder,
                            ];
                            const [moved] = nextOrder.splice(
                                action.fromIndex,
                                1
                            );
                            if (moved) {
                                nextOrder.splice(action.toIndex, 0, moved);
                                await receiptApi.update({
                                    ...prevState.receiptSettings,
                                    blockOrder: nextOrder,
                                });
                            }
                            break;
                        }
                        case 'RESET_RECEIPT_SETTINGS': {
                            await receiptApi.update({
                                ...DEFAULT_PRINTER_CONFIG,
                                blockOrder: [
                                    ...DEFAULT_PRINTER_CONFIG.blockOrder,
                                ],
                            });
                            break;
                        }
                        default:
                            break;
                    }
                } catch (err) {
                    if (
                        action.type === 'SAVE_MENU_ITEM' ||
                        action.type === 'DELETE_MENU_ITEM' ||
                        action.type === 'TOGGLE_MENU_AVAILABILITY'
                    ) {
                        rawDispatch({
                            type: 'SET_MENUS',
                            menuItems: prevState.menuItems,
                        });
                    }
                    const msg =
                        err instanceof Error
                            ? err.message
                            : 'Gagal menyinkronkan data ke server';
                    showToast(`Sync API: ${msg}`);
                }
            })();
        },
        [showToast]
    );

    const value = useMemo<AppStoreContextValue>(
        () => ({
            ...state,
            dispatch,
            toasts,
            showToast,
            dismissToast,
            editOrderId,
            setEditOrderId,
            cashierOrderId,
            setCashierOrderId,
            thermalSummaryMode,
            setThermalSummaryMode,
        }),
        [
            state,
            dispatch,
            toasts,
            showToast,
            dismissToast,
            editOrderId,
            cashierOrderId,
            thermalSummaryMode,
        ]
    );

    return (
        <AppStoreContext.Provider value={value}>
            {children}
        </AppStoreContext.Provider>
    );
}

export function useAppStore(): AppStoreContextValue {
    const context = useContext(AppStoreContext);
    if (!context) {
        throw new Error('useAppStore harus dipakai di dalam <AppStoreProvider>.');
    }
    return context;
}
