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
    const [state, dispatch] = useReducer(appReducer, undefined, createInitialAppState);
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

    const showToast = useCallback(
        (message: string) => {
            const id = nextToastId.current++;
            setToasts((current) => [...current, { id, message }]);
            const timer = window.setTimeout(() => {
                toastTimers.current.delete(id);
                setToasts((current) => current.filter((toast) => toast.id !== id));
            }, 3000);
            toastTimers.current.set(id, timer);
        },
        []
    );

    useEffect(
        () => () => {
            toastTimers.current.forEach((timer) => window.clearTimeout(timer));
            toastTimers.current.clear();
        },
        []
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
