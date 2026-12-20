'use client';

import { useEffect, useState } from 'react';
import { BRAND_ASSETS, DEMO_REFERENCE_DATE_LABEL } from '@/data/presets';
import { formatLiveClock } from '@/utils/dateTime';
import { useAppStore } from '@/store/AppStoreContext';
import { RoleSwitcher } from '@/features/auth/RoleSwitcher';

export function AppHeader() {
    const { dispatch } = useAppStore();
    const [clock, setClock] = useState('--:--:--');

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
                    <RoleSwitcher />
                    <button
                        type="button"
                        onClick={() => dispatch({ type: 'LOGOUT' })}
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
