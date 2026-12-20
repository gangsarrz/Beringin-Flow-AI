"use client";

import React, { useEffect, useState } from "react";
import { DEMO_CURRENT_DATE_LABEL } from "@/shared/store/initialState";
import type { AppTab, Role } from "@/shared/types/order";

interface AppShellProps {
    currentRole: Role;
    currentTab: AppTab;
    activeOrdersCount: number;
    onTabChange: (tab: AppTab) => void;
    onLogout: () => void;
    roleSwitcherSlot?: React.ReactNode;
    children: React.ReactNode;
}

const NAV_TABS: Array<{ id: AppTab; label: string; restrictedFromKitchen?: boolean }> = [
    { id: "queue", label: "Dashboard Antrean" },
    { id: "order-input", label: "+ Input Pesanan", restrictedFromKitchen: true },
    { id: "menu-crud", label: "Kelola Menu", restrictedFromKitchen: true },
    { id: "owner-summary", label: "Rekap & Insight Pemilik", restrictedFromKitchen: true },
    { id: "receipt-settings", label: "Nota & Printer", restrictedFromKitchen: true },
];

export function AppShell({
    currentRole,
    currentTab,
    activeOrdersCount,
    onTabChange,
    onLogout,
    roleSwitcherSlot,
    children,
}: AppShellProps) {
    const [timeText, setTimeText] = useState("--:--:--");

    useEffect(() => {
        const tick = () => setTimeText(new Date().toTimeString().slice(0, 8));
        tick();
        const timer = window.setInterval(tick, 1000);
        return () => window.clearInterval(timer);
    }, []);

    const visibleTabs = NAV_TABS.filter(
        (tab) => !(currentRole === "DAPUR" && tab.restrictedFromKitchen)
    );

    return (
        <div id="app-shell" className="min-h-screen flex flex-col">
            {/* Top Header */}
            <header className="sticky top-0 z-30 w-full border-b border-border bg-background/95 backdrop-blur-xs">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                    {/* Brand Logo */}
                    <div className="flex items-center gap-2.5 min-w-0">
                        <img
                            src="/assets/brand/logo-header.webp"
                            alt="Logo Sate Beringin Pak Mail"
                            className="h-12 w-[136px] object-contain shrink-0"
                        />
                    </div>

                    {/* Live Clock, Role Switcher & Logout */}
                    <div className="flex items-center gap-2">
                        <div
                            id="live-clock"
                            className="hidden md:flex items-center px-2.5 py-1 rounded-md border border-border bg-muted/50 font-mono text-xs text-muted-foreground"
                        >
                            {DEMO_CURRENT_DATE_LABEL} • {timeText}
                        </div>

                        {roleSwitcherSlot}

                        <button
                            type="button"
                            onClick={onLogout}
                            title="Keluar"
                            aria-label="Keluar"
                            className="h-8 w-8 inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground text-muted-foreground transition-colors"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Sub-Header Tabs Navigation */}
                <div className="border-t border-border bg-muted/40 overflow-x-auto">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5">
                        <div className="inline-flex items-center rounded-lg bg-muted p-1 text-muted-foreground gap-1">
                            {visibleTabs.map((tab) => {
                                const isActive = currentTab === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => onTabChange(tab.id)}
                                        className={`nav-tab inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs transition-all ${isActive
                                                ? "font-semibold bg-success text-white shadow-sm"
                                                : "font-medium text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]"
                                            }`}
                                    >
                                        {tab.label}
                                        {tab.id === "queue" && (
                                            <span
                                                className={`ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] font-mono ${isActive
                                                        ? "bg-white text-[#077D1F]"
                                                        : "bg-primary text-white"
                                                    }`}
                                            >
                                                {activeOrdersCount}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content Container */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
                {children}
            </main>
        </div>
    );
}