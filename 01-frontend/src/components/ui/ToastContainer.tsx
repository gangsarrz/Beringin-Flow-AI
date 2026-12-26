'use client';

import { useAppStore } from '@/store/AppStoreContext';

export function ToastContainer() {
    const { toasts, dismissToast } = useAppStore();

    return (
        <div
            id="toast-container"
            aria-live="polite"
            aria-relevant="additions"
            className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
        >
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className="pointer-events-auto flex items-center justify-between gap-3 rounded-lg border border-border bg-raisin px-4 py-3 text-xs font-medium text-cultured shadow-lg"
                    role="status"
                >
                    <span>{toast.message}</span>
                    <button
                        type="button"
                        aria-label="Tutup notifikasi"
                        onClick={() => dismissToast(toast.id)}
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-cultured/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                    >
                        <svg
                            className="h-3.5 w-3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 6l12 12M18 6L6 18"
                            />
                        </svg>
                    </button>
                </div>
            ))}
        </div>
    );
}
