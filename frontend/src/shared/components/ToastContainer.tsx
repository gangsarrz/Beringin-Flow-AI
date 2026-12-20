"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

interface ToastItem {
    id: number;
    message: string;
    fading: boolean;
}

interface ToastContextValue {
    showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const nextIdRef = useRef(1);
    const timersRef = useRef<number[]>([]);

    useEffect(() => {
        return () => {
            timersRef.current.forEach((id) => window.clearTimeout(id));
            timersRef.current = [];
        };
    }, []);

    const showToast = useCallback((message: string) => {
        const id = nextIdRef.current++;
        setToasts((prev) => [...prev, { id, message, fading: false }]);

        const fadeTimer = window.setTimeout(() => {
            setToasts((prev) =>
                prev.map((t) => (t.id === id ? { ...t, fading: true } : t))
            );
        }, 2800);

        const removeTimer = window.setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3050);

        timersRef.current.push(fadeTimer, removeTimer);
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div
                id="toast-container"
                aria-live="polite"
                className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
            >
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`pointer-events-auto rounded-lg border border-border bg-raisin text-cultured px-4 py-3 text-xs font-medium shadow-lg flex items-center justify-between gap-3 transition-opacity duration-250 ${toast.fading ? "opacity-0" : "opacity-100"
                            }`}
                    >
                        <span>{toast.message}</span>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast(): ToastContextValue {
    const ctx = useContext(ToastContext);
    if (!ctx) {
        throw new Error("useToast harus dipakai di dalam <ToastProvider>.");
    }
    return ctx;
}