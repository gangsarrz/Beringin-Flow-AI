import type {
    MenuItem,
    PrintableOrder,
    PrinterConfig,
    ReceiptBlockKey,
    ReceiptLineItem,
    ReceiptStructuredData,
} from '@/types';
import { DEFAULT_RECEIPT_BLOCK_ORDER } from '@/data';
import {
    calculateOrderTotal,
    getLontongPrice,
    getOrderBaseQuantities,
    getSatePrice,
} from './orderCalculations';

/**
 * Membangun data terstruktur struk thermal 58mm / 80mm untuk dirender JSX React
 * dengan menghormati `blockOrder` dan flag visibilitas pada `PrinterConfig`.
 */
export function buildReceiptStructuredData(
    order: PrintableOrder,
    config: PrinterConfig,
    menuItems: MenuItem[],
    isPaidOverride: boolean | null = null
): ReceiptStructuredData {
    const isPaid =
        isPaidOverride !== null ? isPaidOverride : order.paymentStatus === 'LUNAS';
    const base = getOrderBaseQuantities(order, menuItems);
    const satePrice = getSatePrice(menuItems);
    const lontongPrice = getLontongPrice(menuItems);

    const lines: ReceiptLineItem[] = [];
    if (base.sateQty > 0) {
        lines.push({
            label: `${base.sateQty}x Sate Ayam`,
            subtotal: base.sateQty * satePrice,
        });
    }
    if (base.lontongQty > 0) {
        lines.push({
            label: `${base.lontongQty}x Lontong`,
            subtotal: base.lontongQty * lontongPrice,
        });
    }
    (order.addons ?? []).forEach((addon) => {
        lines.push({
            label: `${addon.qty}x ${addon.name}`,
            subtotal: addon.qty * addon.price,
        });
    });

    const paymentMethodLabel =
        order.paymentMethod && order.paymentMethod !== '-'
            ? order.paymentMethod
            : 'TUNAI';

    return {
        orderId: order.id,
        dateDisplay: order.date || '19/11/2026',
        customerName: order.customerName,
        pickupTime: order.pickupTime,
        sourceLabel: order.source === 'WA_AI' ? 'WA Pre-Order' : 'On-Site Toko',
        lines,
        total: calculateOrderTotal(order, menuItems),
        notes: order.notes ?? '',
        isPaid,
        paymentMethodLabel,
        statusText: isPaid ? `LUNAS (${paymentMethodLabel})` : 'BELUM LUNAS',
        blockOrder:
            config.blockOrder.length > 0
                ? config.blockOrder
                : [...DEFAULT_RECEIPT_BLOCK_ORDER],
    };
}

/**
 * Menggeser urutan blok struk (untuk tombol panah ↑/↓ maupun drag & drop).
 */
export function reorderReceiptBlocks(
    blockOrder: ReceiptBlockKey[],
    fromIdx: number,
    toIdx: number
): ReceiptBlockKey[] {
    if (
        fromIdx < 0 ||
        toIdx < 0 ||
        fromIdx >= blockOrder.length ||
        toIdx >= blockOrder.length ||
        fromIdx === toIdx
    ) {
        return blockOrder;
    }

    const next = [...blockOrder];
    const [moved] = next.splice(fromIdx, 1);
    if (!moved) return blockOrder;
    next.splice(toIdx, 0, moved);
    return next;
}