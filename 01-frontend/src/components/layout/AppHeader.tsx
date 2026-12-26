'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BRAND_ASSETS, DEMO_REFERENCE_DATE_LABEL } from '@/data/presets';
import { formatLiveClock } from '@/utils/dateTime';
import { useAppStore } from '@/store/AppStoreContext';
import { api } from '@/utils/api';

export function AppHeader() {
    const { dispatch, currentRole } = useAppStore();
    const router = useRouter();
    const [clock, setClock] = useState('--:--:--');
    const [userInfo, setUserInfo] = useState<{ name: string; role: string } | null>(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            try {
                const raw = localStorage.getItem('beringin_user');
                if (raw) {
                    const parsed = JSON.parse(raw);
                    setUserInfo({
                        name: parsed.name || parsed.full_name || parsed.username || 'Pengguna',
                        role: (parsed.role || currentRole || '').toLowerCase(),
                    });
                }
            } catch {
                // ignore parse error
            }
        }
    }, [currentRole]);

    async function handleLogout() {
        try {
            await api.post('/api/auth/logout');
        } catch {
            // ignore network error on logout
        } finally {
            if (typeof window !== 'undefined') {
                localStorage.removeItem('beringin_token');
                localStorage.removeItem('token');
                localStorage.removeItem('beringin_user');
            }
            dispatch({ type: 'LOGOUT' });
            router.replace('/login');
        }
    }

    useEffect(() => {
        const updateClock = () =>
            setClock(formatLiveClock(new Date(), DEMO_REFERENCE_DATE_LABEL));
        updateClock();
        const timer = window.setInterval(updateClock, 1000);
        return () => window.clearInterval(timer);
    }, []);

    return (
        <header className="sticky top-0 z-30 w-full border-b border-border bg-background/95 backdrop-blur-xs">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-2.5">
                    <img
                        src={BRAND_ASSETS.logoHeader}
                        alt="Logo Sate Beringin Pak Mail"
                        className="h-12 w-[136px] shrink-0 object-contain"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <div
                        id="live-clock"
                        className="hidden items-center rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-muted-foreground md:flex"
                    >
                        {clock}
                    </div>
                    <div className="flex items-center gap-2 rounded-md border border-border bg-muted/30 px-2.5 py-1">
                        <span className="text-xs font-semibold text-foreground">
                            {userInfo?.name ?? 'Pengguna'}
                        </span>
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium uppercase text-amber-800">
                            {userInfo?.role ?? currentRole.toLowerCase()}
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        title="Keluar"
                        aria-label="Keluar"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-input bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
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
                                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </header>
    );
}
