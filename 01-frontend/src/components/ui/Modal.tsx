'use client';

import { useEffect, useRef } from 'react';
import type { MouseEvent as ReactMouseEvent, ReactNode } from 'react';

interface ModalProps {
    open: boolean;
    onClose: () => void;
    children: ReactNode;
    className?: string;
    labelledBy?: string;
}

export function Modal({
    open,
    onClose,
    children,
    className = '',
    labelledBy,
}: ModalProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const restoreFocusRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (!open) return;
        restoreFocusRef.current =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
        const panel = panelRef.current;
        const focusableSelector =
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const getFocusable = () =>
            panel
                ? Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector))
                : [];
        const focusable = getFocusable();
        const firstFocusable = focusable[0];
        if (firstFocusable) firstFocusable.focus();
        else panel?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
                return;
            }
            if (event.key !== 'Tab') return;

            const items = getFocusable();
            const first = items[0];
            const last = items[items.length - 1];
            if (!first || !last) {
                event.preventDefault();
                panel?.focus();
            } else if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            restoreFocusRef.current?.focus();
            restoreFocusRef.current = null;
        };
    }, [open, onClose]);

    if (!open) return null;

    const stopPropagation = (event: ReactMouseEvent<HTMLDivElement>) => {
        event.stopPropagation();
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-2xs"
            onClick={onClose}
            role="presentation"
        >
            <div
                ref={panelRef}
                aria-labelledby={labelledBy}
                aria-modal="true"
                className={`max-h-[90vh] w-full overflow-y-auto rounded-lg border border-border bg-card text-card-foreground shadow-lg ${className}`}
                onClick={stopPropagation}
                role="dialog"
                tabIndex={-1}
            >
                {children}
            </div>
        </div>
    );
}
