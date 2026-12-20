"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
    DEFAULT_RECEIPT_SETTINGS,
    INITIAL_AUDIT_LOGS,
    INITIAL_CATEGORIES,
    INITIAL_CHART_CONFIG,
    INITIAL_HISTORICAL_ORDERS,
    INITIAL_MENU_ITEMS,
    INITIAL_ORDERS,
    INITIAL_PAGINATION,
} from "@/shared/store/initialState";
import type {
    AppTab,
    Category,
    ChartConfig,
    MenuItem,
    Order,
    PaginationState,
    ReceiptSettings,
    Role,
} from "@/shared/types/order";

interface AppStateContextValue {
    isAuthenticated: boolean;
    currentRole: Role;
    currentTab: AppTab;
    categories: Category[];
    menuItems: MenuItem[];
    orders: Order[];
    historicalOrders: Order[];
    auditLogs: string[];
    receiptSettings: ReceiptSettings;
    chartConfig: ChartConfig;
    pagination: PaginationState;
    activeOrdersCount: number;

    loginAs: (role: Role) => void;
    logout: () => void;
    switchRole: (role: Role) => void;
    setCurrentTab: (tab: AppTab) => void;

    setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
    setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
    setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
    setReceiptSettings: React.Dispatch<React.SetStateAction<ReceiptSettings>>;
    resetReceiptSettings: () => void;
    setChartConfig: React.Dispatch<React.SetStateAction<ChartConfig>>;
    setPage: (key: keyof PaginationState, page: number) => void;
    setPageSize: (key: keyof PaginationState, pageSize: number) => void;
    addAuditLog: (message: string) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentRole, setCurrentRole] = useState<Role>("KASIR");
    const [currentTab, setCurrentTabState] = useState<AppTab>("queue");

    const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
    const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
    const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
    const [historicalOrders] = useState<Order[]>(INITIAL_HISTORICAL_ORDERS);
    const [auditLogs, setAuditLogs] = useState<string[]>(INITIAL_AUDIT_LOGS);
    const [receiptSettings, setReceiptSettings] = useState<ReceiptSettings>(
        DEFAULT_RECEIPT_SETTINGS
    );
    const [chartConfig, setChartConfig] = useState<ChartConfig>(INITIAL_CHART_CONFIG);
    const [pagination, setPagination] = useState<PaginationState>(INITIAL_PAGINATION);

    const activeOrdersCount = useMemo(
        () => orders.filter((o) => o.status === "PENDING" || o.status === "DIPROSES").length,
        [orders]
    );

    const loginAs = useCallback((role: Role) => {
        setCurrentRole(role);
        setCurrentTabState("queue");
        setIsAuthenticated(true);
    }, []);

    const logout = useCallback(() => {
        setIsAuthenticated(false);
    }, []);

    const switchRole = useCallback((role: Role) => {
        setCurrentRole(role);
        if (role === "DAPUR") {
            setCurrentTabState("queue");
        }
    }, []);

    const setCurrentTab = useCallback(
        (tab: AppTab) => {
            if (currentRole === "DAPUR" && tab !== "queue") {
                setCurrentTabState("queue");
                return;
            }
            setCurrentTabState(tab);
        },
        [currentRole]
    );

    const resetReceiptSettings = useCallback(() => {
        setReceiptSettings(DEFAULT_RECEIPT_SETTINGS);
    }, []);

    const setPage = useCallback((key: keyof PaginationState, page: number) => {
        setPagination((prev) => ({
            ...prev,
            [key]: { ...prev[key], page },
        }));
    }, []);

    const setPageSize = useCallback((key: keyof PaginationState, pageSize: number) => {
        setPagination((prev) => ({
            ...prev,
            [key]: { page: 1, pageSize },
        }));
    }, []);

    const addAuditLog = useCallback((message: string) => {
        setAuditLogs((prev) => [message, ...prev]);
    }, []);

    const value = useMemo<AppStateContextValue>(
        () => ({
            isAuthenticated,
            currentRole,
            currentTab,
            categories,
            menuItems,
            orders,
            historicalOrders,
            auditLogs,
            receiptSettings,
            chartConfig,
            pagination,
            activeOrdersCount,
            loginAs,
            logout,
            switchRole,
            setCurrentTab,
            setCategories,
            setMenuItems,
            setOrders,
            setReceiptSettings,
            resetReceiptSettings,
            setChartConfig,
            setPage,
            setPageSize,
            addAuditLog,
        }),
        [
            isAuthenticated,
            currentRole,
            currentTab,
            categories,
            menuItems,
            orders,
            historicalOrders,
            auditLogs,
            receiptSettings,
            chartConfig,
            pagination,
            activeOrdersCount,
            loginAs,
            logout,
            switchRole,
            setCurrentTab,
            resetReceiptSettings,
            setPage,
            setPageSize,
            addAuditLog,
        ]
    );

    return (
        <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
    );
}

export function useAppState(): AppStateContextValue {
    const ctx = useContext(AppStateContext);
    if (!ctx) {
        throw new Error("useAppState harus dipakai di dalam <AppStateProvider>.");
    }
    return ctx;
}