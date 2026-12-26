'use client';

import type { PrinterConfig } from '@/types';
import { RECEIPT_PREVIEW_SAMPLE_ORDER } from '@/data/receipt';
import { ReceiptPaper } from '@/features/cashier/ReceiptPaper';
import { useAppStore } from '@/store/AppStoreContext';

interface ReceiptLivePreviewProps {
    config: PrinterConfig;
}

export function ReceiptLivePreview({ config }: ReceiptLivePreviewProps) {
    const { currentRole, menuItems } = useAppStore();

    return (
        <section className="space-y-3 rounded-lg border border-border bg-muted/30 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold">
                    Live Preview Struk Thermal
                </span>
                <span className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10px] font-medium">
                    {config.paperSize} • {config.connectionType}
                </span>
            </div>

            <div className="flex justify-center py-2">
                <div
                    className={`w-full ${
                        config.paperSize === '80mm'
                            ? 'max-w-[340px]'
                            : 'max-w-[260px]'
                    }`}
                >
                    <ReceiptPaper
                        order={RECEIPT_PREVIEW_SAMPLE_ORDER}
                        config={config}
                        menuItems={menuItems}
                        currentRole={currentRole}
                        className="shadow-xs transition-all"
                    />
                </div>
            </div>

            <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                Perubahan template di atas otomatis diterapkan pada modal kasir
                dan cetak ringkasan dapur.
            </p>
        </section>
    );
}
