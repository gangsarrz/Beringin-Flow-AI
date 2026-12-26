'use client';

import type { AppTab } from '@/types';
import { getRolePermissions } from '@/utils/badges';
import { selectActiveOrderCount } from '@/store/selectors';
import { useAppStore } from '@/store/AppStoreContext';

const NAV_TABS: Array<{ id: AppTab; label: string }> = [
    { id: 'queue', label: 'Dashboard Antrean' },
    { id: 'order-input', label: '+ Input Pesanan' },
    { id: 'menu-crud', label: 'Kelola Menu' },
    { id: 'owner-summary', label: 'Rekap & Insight Pemilik' },
    { id: 'receipt-settings', label: 'Nota & Printer' },
    { id: 'users-crud', label: 'Kelola User' },
];

export function SubHeaderTabs() {
    const store = useAppStore();
    const { currentRole, currentTab, dispatch } = store;
    const permissions = getRolePermissions(currentRole);
    const activeOrderCount = selectActiveOrderCount(store);
    const visibleTabs = NAV_TABS.filter((tab) => {
        switch (tab.id) {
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
                return currentRole === 'PEMILIK';
        }
    });

    return (
        <nav
            aria-label="Navigasi utama"
            className="sticky top-16 z-20 overflow-x-auto border-t border-border bg-muted/40"
        >
            <div className="mx-auto max-w-7xl px-4 py-1.5 sm:px-6">
                <div className="inline-flex items-center gap-1 rounded-lg bg-muted p-1 text-muted-foreground">
                    {visibleTabs.map((tab) => {
                        const active = currentTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                aria-current={active ? 'page' : undefined}
                                onClick={() => dispatch({ type: 'SET_TAB', tab: tab.id })}
                                className={`nav-tab inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs transition-all ${
                                    active
                                        ? 'bg-success font-semibold text-white shadow-sm'
                                        : 'font-medium text-[#525252] transition-colors hover:bg-[#EAEAEA] hover:text-[#171826]'
                                }`}
                            >
                                {tab.label}
                                {tab.id === 'queue' && (
                                    <span
                                        className={`ml-1.5 rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                                            active
                                                ? 'bg-white text-[#077D1F]'
                                                : 'bg-primary text-white'
                                        }`}
                                    >
                                        {activeOrderCount}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
