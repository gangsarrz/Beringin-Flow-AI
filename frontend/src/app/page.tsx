'use client';

import { AppHeader } from '@/components/layout/AppHeader';
import { SubHeaderTabs } from '@/components/layout/SubHeaderTabs';
import { CashierModal } from '@/features/cashier/CashierModal';
import { ThermalSummaryModal } from '@/features/cashier/ThermalSummaryModal';
import { LoginView } from '@/features/auth/LoginView';
import { MenuCrudView } from '@/features/menu/MenuCrudView';
import { OrderInputView } from '@/features/order-input/OrderInputView';
import { OwnerSummaryView } from '@/features/owner-summary/OwnerSummaryView';
import { QueueDashboardView } from '@/features/queue/QueueDashboardView';
import { ReceiptSettingsView } from '@/features/receipt-settings/ReceiptSettingsView';
import { useAppStore } from '@/store/AppStoreContext';
import { getRolePermissions } from '@/utils/badges';

export default function HomePage() {
    const { currentRole, currentTab, isAuthenticated } = useAppStore();
    if (!isAuthenticated) return <LoginView />;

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
