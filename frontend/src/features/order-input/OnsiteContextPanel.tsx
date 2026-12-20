'use client';

import type { Order, PrintableOrder } from '@/types';
import { QUICK_CUSTOMER_PRESETS } from '@/data/presets';
import { getRolePermissions } from '@/utils/badges';
import { formatRupiah } from '@/utils/curency';
import {
    buildOrderItemsFromCart,
    calculateOrderTotal,
    getOrderItemsSummary,
} from '@/utils/oderCalculations';
import { useAppStore } from '@/store/AppStoreContext';

interface OnsiteContextPanelProps {
    onQuickFillCustomer: (customerName: string) => void;
    onAppendOrder: (order: Order) => void;
    onEditOrder: (orderId: string) => void;
}

function createCartLineOrder(
    itemId: string,
    itemName: string,
    itemPrice: number,
    itemSateQty: number,
    itemLontongQty: number,
    quantity: number
): PrintableOrder {
    const isBaseSate = itemId === 'MNU-01';
    const isBaseLontong = itemId === 'MNU-02';
    const addons =
        isBaseSate || isBaseLontong
            ? []
            : [
                  {
                      menuId: itemId,
                      name: itemName,
                      price: itemPrice,
                      qty: quantity,
                      sateQty: itemSateQty,
                      lontongQty: itemLontongQty,
                  },
              ];

    return {
        id: itemId,
        customerName: '',
        pickupTime: '',
        source: 'ON_SITE',
        sateQty: isBaseSate ? quantity : itemSateQty * quantity,
        lontongQty: isBaseLontong ? quantity : itemLontongQty * quantity,
        addons,
        paymentStatus: 'BELUM_LUNAS',
        paymentMethod: '-',
    };
}

function createCartTotalOrder(
    cart: ReturnType<typeof buildOrderItemsFromCart>
): PrintableOrder {
    return {
        id: '',
        customerName: '',
        pickupTime: '',
        source: 'ON_SITE',
        sateQty: cart.sateQty,
        lontongQty: cart.lontongQty,
        addons: cart.addons,
        paymentStatus: 'BELUM_LUNAS',
        paymentMethod: '-',
    };
}

export function OnsiteContextPanel({
    onQuickFillCustomer,
    onAppendOrder,
    onEditOrder,
}: OnsiteContextPanelProps) {
    const store = useAppStore();
    const { currentRole, menuItems, onsiteCart, orders, dispatch } = store;
    const canAccessOrderInput =
        getRolePermissions(currentRole).canAccessOrderInput;

    const cartLines = Object.entries(onsiteCart).flatMap(
        ([menuId, quantity]) => {
            const item = menuItems.find((menu) => menu.id === menuId);
            if (!item || quantity <= 0) return [];
            const lineOrder = createCartLineOrder(
                item.id,
                item.name,
                item.price,
                item.sateQty ?? 0,
                item.lontongQty ?? 0,
                quantity
            );
            return [
                {
                    item,
                    quantity,
                    subtotal: calculateOrderTotal(lineOrder, menuItems),
                },
            ];
        }
    );
    const cartTotal = calculateOrderTotal(
        createCartTotalOrder(buildOrderItemsFromCart(onsiteCart, menuItems)),
        menuItems
    );
    const activeOrders = orders.filter(
        (order) => order.status === 'PENDING' || order.status === 'DIPROSES'
    );

    return (
        <div className="space-y-4 rounded-lg border border-border bg-muted/30 p-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-xs font-semibold">
                    Ringkasan Keranjang On-Site
                </span>
                <span className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                    Langsung di Toko
                </span>
            </div>

            <div className="space-y-1.5">
                <p className="block text-[11px] font-medium text-muted-foreground">
                    Pilih Cepat Nomor Meja / Takeaway:
                </p>
                <div className="flex flex-wrap gap-1.5">
                    {QUICK_CUSTOMER_PRESETS.map((preset) => (
                        <button
                            key={preset.value}
                            type="button"
                            onClick={() => onQuickFillCustomer(preset.value)}
                            className="h-7 rounded-md border border-input bg-background px-2.5 text-[11px] font-medium transition-colors hover:bg-accent"
                        >
                            {preset.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>Daftar Item Dipilih</span>
                    <span className="font-mono">{cartLines.length} item</span>
                </div>
                <div className="min-h-[120px] max-h-60 space-y-2 overflow-y-auto rounded-md border border-border bg-background p-3 text-xs">
                    {cartLines.length === 0 ? (
                        <div className="flex h-24 items-center justify-center text-center text-[11px] text-muted-foreground">
                            <span>
                                Belum ada item dipilih.
                                <br />
                                Klik + pada menu di panel kanan.
                            </span>
                        </div>
                    ) : (
                        cartLines.map(({ item, quantity, subtotal }) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-2 border-b border-dashed border-border py-1 last:border-0"
                            >
                                <div className="min-w-0">
                                    <span className="font-medium">{item.name}</span>
                                    <span className="ml-1 font-mono text-[11px] text-muted-foreground">
                                        {quantity} {item.unit}
                                    </span>
                                    <div className="font-mono text-[10px] text-muted-foreground">
                                        Subtotal {formatRupiah(subtotal)}
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-1">
                                    <button
                                        type="button"
                                        aria-label={`Kurangi ${item.name}`}
                                        disabled={!canAccessOrderInput}
                                        onClick={() =>
                                            dispatch({
                                                type: 'DECREMENT_ONSITE_CART_ITEM',
                                                menuId: item.id,
                                                amount: item.step,
                                            })
                                        }
                                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-input bg-background text-xs font-bold hover:bg-accent disabled:opacity-50"
                                    >
                                        −
                                    </button>
                                    <button
                                        type="button"
                                        aria-label={`Tambah ${item.name}`}
                                        disabled={!canAccessOrderInput}
                                        onClick={() =>
                                            dispatch({
                                                type: 'INCREMENT_ONSITE_CART_ITEM',
                                                menuId: item.id,
                                                amount: item.step,
                                            })
                                        }
                                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-input bg-background text-xs font-bold hover:bg-accent disabled:opacity-50"
                                    >
                                        +
                                    </button>
                                    <button
                                        type="button"
                                        aria-label={`Hapus ${item.name} dari keranjang`}
                                        disabled={!canAccessOrderInput}
                                        onClick={() =>
                                            dispatch({
                                                type: 'SET_ONSITE_CART_ITEM',
                                                menuId: item.id,
                                                quantity: 0,
                                            })
                                        }
                                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-input bg-background text-xs hover:bg-destructive hover:text-white disabled:opacity-50"
                                    >
                                        &times;
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
                <div className="flex items-center justify-between border-t border-border pt-2 text-xs">
                    <span className="text-muted-foreground">Total Keranjang</span>
                    <span className="font-mono font-semibold">
                        {formatRupiah(cartTotal)}
                    </span>
                </div>
            </div>

            <div className="rounded-md border border-dashed border-border bg-background/60 p-2.5 text-[11px] leading-relaxed text-muted-foreground">
                Tip: Klik menu di panel kanan untuk menambah pesanan. Pembayaran
                dicatat di akhir setelah pelanggan selesai makan.
            </div>

            <div className="space-y-2 border-t border-border pt-3">
                <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-foreground">
                        Pesanan Aktif (Pending / Diproses)
                    </span>
                    <span className="rounded-full border border-border bg-background px-1.5 py-0.2 font-mono text-[10px]">
                        {activeOrders.length} aktif
                    </span>
                </div>
                <div className="max-h-48 space-y-1.5 overflow-y-auto pr-0.5">
                    {activeOrders.length === 0 ? (
                        <div className="py-2 text-center text-[11px] text-muted-foreground">
                            Tidak ada pesanan aktif.
                        </div>
                    ) : (
                        activeOrders.map((order) => (
                            <div
                                key={order.id}
                                className="flex items-center justify-between gap-2 rounded-md border border-border bg-background p-2.5 text-xs"
                            >
                                <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                        <span className="font-mono text-[11px] font-bold">
                                            #{order.id}
                                        </span>
                                        <span className="truncate font-semibold">
                                            {order.customerName}
                                        </span>
                                    </div>
                                    <div className="truncate text-[11px] text-muted-foreground">
                                        {getOrderItemsSummary(order, menuItems)} (
                                        {order.status})
                                    </div>
                                </div>
                                <div className="flex shrink-0 items-center gap-1">
                                    <button
                                        type="button"
                                        disabled={!canAccessOrderInput}
                                        onClick={() => onAppendOrder(order)}
                                        className="h-7 rounded-md bg-secondary px-2 text-[11px] font-medium hover:bg-accent disabled:opacity-50"
                                    >
                                        + Tambah Item
                                    </button>
                                    <button
                                        type="button"
                                        disabled={!getRolePermissions(currentRole).canEditOrPayOrder}
                                        onClick={() => onEditOrder(order.id)}
                                        className="h-7 rounded-md border border-input bg-background px-2 text-[11px] font-medium hover:bg-accent disabled:opacity-50"
                                    >
                                        Edit
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
