'use client';

import { Fragment } from 'react';
import type { ReactNode } from 'react';
import type {
    MenuItem,
    Order,
    PrintableOrder,
    PrinterConfig,
    ReceiptBlockKey,
    UserRole,
} from '@/types';
import { formatRupiah } from '@/utils/curency';
import { buildReceiptStructuredData } from '@/utils/receipt';

interface ReceiptPaperProps {
    order: Order | PrintableOrder;
    config: PrinterConfig;
    menuItems: MenuItem[];
    currentRole: UserRole;
    isPaidOverride?: boolean | null;
    className?: string;
}

export function ReceiptPaper({
    order,
    config,
    menuItems,
    currentRole,
    isPaidOverride = null,
    className = '',
}: ReceiptPaperProps) {
    const receipt = buildReceiptStructuredData(
        order,
        config,
        menuItems,
        isPaidOverride
    );
    const blocks: Record<ReceiptBlockKey, ReactNode> = {
        HEADER: (
            <div className="border-b border-dashed border-paper pb-2 text-center">
                <div className="text-sm font-bold tracking-tight">
                    {config.storeName}
                </div>
                {config.storeSubtitle && (
                    <div className="text-[11px] text-spanish-strong">
                        {config.storeSubtitle}
                    </div>
                )}
                {config.storePhone && (
                    <div className="text-[10px] text-spanish-strong">
                        {config.storePhone}
                    </div>
                )}
                <div className="mt-0.5 text-[10px] text-spanish-strong">
                    #{receipt.orderId} • {receipt.dateDisplay}
                    {config.showCashier ? ` • ${currentRole}` : ''}
                </div>
            </div>
        ),
        CUSTOMER: (
            <div className="space-y-0.5 text-[11px]">
                <div className="flex justify-between gap-2">
                    <span className="text-spanish-strong">Pelanggan:</span>
                    <span className="text-right font-semibold">
                        {receipt.customerName}
                    </span>
                </div>
                {config.showTime && (
                    <div className="flex justify-between gap-2">
                        <span className="text-spanish-strong">Jam Ambil:</span>
                        <span>{receipt.pickupTime} WIB</span>
                    </div>
                )}
                {config.showSource && (
                    <div className="flex justify-between gap-2">
                        <span className="text-spanish-strong">Kanal:</span>
                        <span>{receipt.sourceLabel}</span>
                    </div>
                )}
            </div>
        ),
        ITEMS: (
            <div className="space-y-1 border-y border-dashed border-paper py-2 text-[11px]">
                {receipt.lines.map((line, index) => (
                    <div
                        key={`${line.label}-${index}`}
                        className="flex justify-between gap-2"
                    >
                        <span>{line.label}</span>
                        <span className="shrink-0">
                            {formatRupiah(line.subtotal)}
                        </span>
                    </div>
                ))}
                <div className="mt-1 flex justify-between gap-2 border-t border-dotted border-paper pt-1.5 text-sm font-bold">
                    <span>TOTAL</span>
                    <span className="shrink-0">
                        {formatRupiah(receipt.total)}
                    </span>
                </div>
            </div>
        ),
        NOTES:
            config.showNotes && receipt.notes ? (
                <div className="text-[10px] italic text-spanish-strong">
                    Catatan: {receipt.notes}
                </div>
            ) : null,
        STATUS: (
            <div className="pt-0.5 text-center text-[10px]">
                Status: <span className="font-bold">{receipt.statusText}</span>
            </div>
        ),
        FOOTER: config.footerMessage ? (
            <div className="whitespace-pre-line border-t border-dashed border-paper pt-1.5 text-center text-[10px] text-spanish-strong">
                {config.footerMessage}
            </div>
        ) : null,
    };

    return (
        <div
            data-paper-size={config.paperSize}
            className={`thermal-receipt mx-auto space-y-2 rounded-md border border-dashed border-paper bg-cultured p-4 font-mono text-xs text-raisin ${className}`}
        >
            {receipt.blockOrder.map((block, index) => (
                <Fragment key={`${block}-${index}`}>{blocks[block]}</Fragment>
            ))}
        </div>
    );
}
