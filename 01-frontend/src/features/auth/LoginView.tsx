'use client';

import { BRAND_ASSETS, ROLE_OPTIONS } from '@/data/presets';
import type { UserRole } from '@/types';
import { useAppStore } from '@/store/AppStoreContext';

const ROLE_ICON_PATHS: Record<UserRole, string> = {
    KASIR:
        'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z',
    DAPUR:
        'M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z',
    PEMILIK:
        'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
};

export function LoginView() {
    const { dispatch, showToast } = useAppStore();

    const login = (role: UserRole) => {
        dispatch({ type: 'LOGIN', role });
        showToast(`Masuk sebagai ${role}`);
    };

    return (
        <section className="flex min-h-screen flex-col items-center justify-center bg-cultured/80 p-4">
            <div className="w-full max-w-[420px] rounded-lg border border-border bg-card text-card-foreground shadow-xs">
                <div className="space-y-1.5 border-b border-border p-6 pb-4">
                    <div className="flex h-28 w-full items-center justify-center rounded-md bg-white px-3">
                        <img
                            src={BRAND_ASSETS.logoLogin}
                            alt="Sate Beringin Pak Mail"
                            className="h-full w-full object-contain"
                        />
                    </div>
                    <p className="text-center text-sm text-muted-foreground">
                        Sistem Manajemen Pesanan Terpadu Real-Time
                    </p>
                </div>

                <div className="space-y-4 p-6">
                    <div className="space-y-2.5">
                        <p className="text-xs font-medium text-muted-foreground">
                            Masuk Sebagai
                        </p>
                        {ROLE_OPTIONS.map((option) => (
                            <button
                                key={option.role}
                                type="button"
                                onClick={() => login(option.role)}
                                className="group flex w-full items-center justify-between rounded-md border border-border bg-card p-3.5 text-left transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                            >
                                <span className="flex items-center gap-3">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-secondary text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                        <svg
                                            className="h-4 w-4"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            viewBox="0 0 24 24"
                                            aria-hidden="true"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d={ROLE_ICON_PATHS[option.role]}
                                            />
                                        </svg>
                                    </span>
                                    <span>
                                        <span className="block text-sm font-medium leading-none">
                                            {option.title}
                                        </span>
                                        <span className="mt-1 block text-xs text-muted-foreground">
                                            {option.subtitle}
                                        </span>
                                    </span>
                                </span>
                                <svg
                                    className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-foreground"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between rounded-b-lg border-t border-border bg-muted/30 px-6 py-3.5 text-[11px] text-muted-foreground">
                    <span>Operasional Internal UMKM</span>
                    <span className="font-mono">RBAC Enabled</span>
                </div>
            </div>
        </section>
    );
}
