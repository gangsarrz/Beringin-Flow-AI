'use client';

import { AppHeader } from '@/components/layout/AppHeader';
import { SubHeaderTabs } from '@/components/layout/SubHeaderTabs';
import { LoginView } from '@/features/auth/LoginView';
import type { AppTab } from '@/types';
import { useAppStore } from '@/store/AppStoreContext';

const TAB_CONTENT: Record<AppTab, { title: string; placeholder: string }> = {
    queue: {
        title: 'Dashboard Antrean',
        placeholder: 'Konten antrean pesanan akan tersedia pada Tahap 3.',
    },
    'order-input': {
        title: 'Input & Pencatatan Pesanan Baru',
        placeholder: 'Form input pesanan akan tersedia pada Tahap 4.',
    },
    'menu-crud': {
        title: 'Kelola Menu',
        placeholder: 'Pengelolaan menu akan tersedia pada Tahap 5.',
    },
    'owner-summary': {
        title: 'Rekap & Insight Pemilik',
        placeholder: 'Ringkasan pemilik akan tersedia pada Tahap 6.',
    },
    'receipt-settings': {
        title: 'Nota & Printer',
        placeholder: 'Pengaturan nota dan printer akan tersedia pada Tahap 6.',
    },
};

export default function HomePage() {
    const { isAuthenticated, currentTab } = useAppStore();
    if (!isAuthenticated) return <LoginView />;

    const content = TAB_CONTENT[currentTab];

    return (
        <div id="app-shell" className="flex min-h-screen flex-col">
            <AppHeader />
            <SubHeaderTabs />
            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
                <section className="space-y-6">
                    <div className="rounded-lg border border-border bg-card p-6 text-card-foreground shadow-2xs">
                        <h1 className="text-base font-semibold tracking-tight">
                            {content.title}
                        </h1>
                        <p className="mt-2 text-xs text-muted-foreground">
                            {content.placeholder}
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
}
