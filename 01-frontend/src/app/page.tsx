'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppHeader } from '@/components/layout/AppHeader';
import { SubHeaderTabs } from '@/components/layout/SubHeaderTabs';
import { CashierModal } from '@/features/cashier/CashierModal';
import { ThermalSummaryModal } from '@/features/cashier/ThermalSummaryModal';
import { MenuCrudView } from '@/features/menu/MenuCrudView';
import { OrderInputView } from '@/features/order-input/OrderInputView';
import { OwnerSummaryView } from '@/features/owner-summary/OwnerSummaryView';
import { QueueDashboardView } from '@/features/queue/QueueDashboardView';
import { ReceiptSettingsView } from '@/features/receipt-settings/ReceiptSettingsView';
import { UsersManagementView } from '@/features/users/UsersManagementView';
import { useAppStore } from '@/store/AppStoreContext';
import { api } from '@/utils/api';
import { getRolePermissions } from '@/utils/badges';
import type { UserRole } from '@/types';

export default function HomePage() {
    const router = useRouter();
    const { currentRole, currentTab, dispatch } = useAppStore();
    const [checkingAuth, setCheckingAuth] = useState(true);

    useEffect(() => {
        const token =
            typeof window !== 'undefined'
                ? localStorage.getItem('beringin_token') || localStorage.getItem('token')
                : null;

        if (!token) {
            router.replace('/login');
            return;
        }

        api.get<{ user?: { role?: string } }>('/api/auth/me')
            .then((res) => {
                const rawRole = (res?.user?.role || '').toUpperCase();
                const mappedRole: UserRole =
                    rawRole === 'OWNER' || rawRole === 'PEMILIK'
                        ? 'PEMILIK'
                        : rawRole === 'DAPUR'
                            ? 'DAPUR'
                            : 'KASIR';
                dispatch({ type: 'SWITCH_ROLE', role: mappedRole });
                setCheckingAuth(false);
            })
            .catch(() => {
                router.replace('/login');
            });
    }, [router, dispatch]);

    if (checkingAuth) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F5F5F5] text-xs text-gray-500">
                Memeriksa sesi...
            </div>
        );
    }

    const permissions = getRolePermissions(currentRole);
    const activeTab = (() => {
        switch (currentTab) {
            case 'queue':
                return <QueueDashboardView />;
            case 'order-input':
                return permissions.canAccessOrderInput ? (
                    <OrderInputView />
                ) : (
                    <QueueDashboardView />
                );
            case 'menu-crud':
                return permissions.canAccessMenuCrud ? (
                    <MenuCrudView />
                ) : (
                    <QueueDashboardView />
                );
            case 'owner-summary':
                return permissions.canAccessOwnerSummary ? (
                    <OwnerSummaryView />
                ) : (
                    <QueueDashboardView />
                );
            case 'receipt-settings':
                return permissions.canAccessReceiptSettings ? (
                    <ReceiptSettingsView />
                ) : (
                    <QueueDashboardView />
                );
            case 'users-crud':
                return currentRole === 'PEMILIK' ? (
                    <UsersManagementView />
                ) : (
                    <QueueDashboardView />
                );
        }
    })();

    return (
        <div id="app-shell" className="flex min-h-screen flex-col">
            <AppHeader />
            <SubHeaderTabs />
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
                {activeTab}
            </main>
            <CashierModal />
            <ThermalSummaryModal />
        </div>
    );
}
