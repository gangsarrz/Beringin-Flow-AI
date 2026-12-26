'use client';

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import type { DeliveryType, MenuItem, Order } from '@/types';
import { DEFAULT_ADDON_MENU_ID } from '@/data/menu';
import { Modal } from '@/components/ui/Modal';
import { useAppStore } from '@/store/AppStoreContext';
import { getRolePermissions } from '@/utils/badges';
import { formatRupiah } from '@/utils/curency';
import { formatTimeHHMM } from '@/utils/dateTime';
import {
    calculateOrderTotal,
    getOrderBaseQuantities,
    getOrderBundleTotals,
} from '@/utils/oderCalculations';

interface AddonDraft {
    key: number;
    menuId: string;
    qty: number;
}

interface OrderDraft {
    customerName: string;
    phone: string;
    pickupTime: string;
    deliveryType: DeliveryType;
    deliveryAddress: string;
    notes: string;
    sateQty: number;
    lontongQty: number;
    addons: AddonDraft[];
}

function createDraft(order: Order, menuItems: MenuItem[]): OrderDraft {
    const base = getOrderBaseQuantities(order, menuItems);
    return {
        customerName: order.customerName,
        phone: order.phone === '-' ? '' : order.phone,
        pickupTime: order.pickupTime,
        deliveryType: order.deliveryType,
        deliveryAddress: order.deliveryAddress,
        notes: order.notes,
        sateQty: base.sateQty,
        lontongQty: base.lontongQty,
        addons: order.addons.map((addon, index) => ({
            key: index,
            menuId: addon.menuId,
            qty: addon.qty,
        })),
    };
}

function positiveQuantity(value: string): number {
    return Math.max(0, Math.trunc(Number(value) || 0));
}

export function EditOrderModal() {
    const {
        currentRole,
        dispatch,
        editOrderId,
        menuItems,
        orders,
        setEditOrderId,
        showToast,
    } = useAppStore();
    const order = orders.find((item) => item.id === editOrderId);
    const canEditOrPayOrder = getRolePermissions(currentRole).canEditOrPayOrder;
    const [draft, setDraft] = useState<OrderDraft | null>(null);
    const nextAddonKey = useRef(0);

    useEffect(() => {
        if (!order) {
            setDraft(null);
            return;
        }
        const nextDraft = createDraft(order, menuItems);
        setDraft(nextDraft);
        nextAddonKey.current = nextDraft.addons.length;
    }, [order, menuItems]);

    if (!canEditOrPayOrder || !editOrderId || !order || !draft) return null;

    const addonMenus = (selectedMenuId: string) =>
        menuItems.filter((item) => !item.internal || item.id === selectedMenuId);

    const updateDraft = <K extends keyof OrderDraft>(
        key: K,
        value: OrderDraft[K]
    ) => {
        setDraft((current) =>
            current ? { ...current, [key]: value } : current
        );
    };

    const updateAddon = (
        rowKey: number,
        field: 'menuId' | 'qty',
        value: string
    ) => {
        setDraft((current) =>
            current
                ? {
                      ...current,
                      addons: current.addons.map((addon) =>
                          addon.key === rowKey
                              ? {
                                    ...addon,
                                    [field]:
                                        field === 'qty'
                                            ? positiveQuantity(value)
                                            : value,
                                }
                              : addon
                      ),
                  }
                : current
        );
    };

    const addAddonRow = () => {
        const firstMenu =
            menuItems.find(
                (item) => !item.internal && item.id === DEFAULT_ADDON_MENU_ID
            ) ?? menuItems.find((item) => !item.internal);
        if (!firstMenu) {
            showToast('Tidak ada item menu yang dapat ditambahkan.');
            return;
        }
        setDraft((current) =>
            current
                ? {
                      ...current,
                      addons: [
                          ...current.addons,
                          {
                              key: nextAddonKey.current++,
                              menuId: firstMenu.id,
                              qty: 1,
                          },
                      ],
                  }
                : current
        );
    };

    const removeAddonRow = (rowKey: number) => {
        setDraft((current) =>
            current
                ? {
                      ...current,
                      addons: current.addons.filter(
                          (addon) => addon.key !== rowKey
                      ),
                  }
                : current
        );
    };

    const addons = draft.addons.flatMap((addon) => {
        const menu = menuItems.find((item) => item.id === addon.menuId);
        if (!menu || addon.qty <= 0) return [];
        return [
            {
                menuId: menu.id,
                name: menu.name,
                price: menu.price,
                qty: addon.qty,
                sateQty: menu.sateQty ?? 0,
                lontongQty: menu.lontongQty ?? 0,
            },
        ];
    });
    const bundleTotals = getOrderBundleTotals({ addons }, menuItems);
    const previewOrder: Order = {
        ...order,
        customerName: draft.customerName,
        phone: draft.phone.trim() || '-',
        pickupTime: draft.pickupTime,
        deliveryType: draft.deliveryType,
        deliveryAddress:
            draft.deliveryType === 'KIRIM' ? draft.deliveryAddress : '',
        notes: draft.notes,
        sateQty: draft.sateQty + bundleTotals.sateQty,
        lontongQty: draft.lontongQty + bundleTotals.lontongQty,
        addons,
    };
    const total = calculateOrderTotal(previewOrder, menuItems);

    const close = () => setEditOrderId(null);

    const saveRevision = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        dispatch({
            type: 'REVISE_ORDER',
            orderId: order.id,
            changes: {
                customerName: draft.customerName.trim(),
                phone: draft.phone.trim() || '-',
                pickupTime: draft.pickupTime,
                deliveryType: draft.deliveryType,
                deliveryAddress:
                    draft.deliveryType === 'KIRIM'
                        ? draft.deliveryAddress.trim()
                        : '',
                notes: draft.notes.trim(),
                sateQty: previewOrder.sateQty,
                lontongQty: previewOrder.lontongQty,
                addons,
            },
            updatedAt: formatTimeHHMM(new Date()),
        });
        close();
        showToast(`Perubahan #${order.id} tersimpan.`);
    };

    const cancelOrder = () => {
        dispatch({
            type: 'CANCEL_ORDER',
            orderId: order.id,
            updatedAt: formatTimeHHMM(new Date()),
        });
        close();
        showToast(`Pesanan #${order.id} dibatalkan.`);
    };

    const selectDeliveryType = (value: string) => {
        updateDraft('deliveryType', value === 'KIRIM' ? 'KIRIM' : 'AMBIL');
        if (value !== 'KIRIM') updateDraft('deliveryAddress', '');
    };

    return (
        <Modal
            open
            onClose={close}
            labelledBy="edit-order-modal-title"
            className="my-auto max-w-md space-y-4 p-6"
        >
            <div className="flex items-start justify-between">
                <div>
                    <h2
                        id="edit-order-modal-title"
                        className="text-base font-semibold leading-none"
                    >
                        Ubah atau Batalkan Pesanan
                    </h2>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                        Memperbarui{' '}
                        <span className="font-mono font-medium text-foreground">
                            #{order.id}
                        </span>{' '}
                        tanpa duplikasi data.
                    </p>
                </div>
                <button
                    type="button"
                    aria-label="Tutup"
                    onClick={close}
                    className="text-lg leading-none text-muted-foreground hover:text-foreground"
                >
                    &times;
                </button>
            </div>

            <form onSubmit={saveRevision} className="space-y-3.5">
                <div className="space-y-1.5">
                    <label
                        htmlFor="edit-customer-name"
                        className="text-xs font-medium"
                    >
                        Nama Pemesan
                    </label>
                    <input
                        id="edit-customer-name"
                        type="text"
                        required
                        value={draft.customerName}
                        onChange={(event) =>
                            updateDraft('customerName', event.currentTarget.value)
                        }
                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                    />
                </div>

                <div className="space-y-1.5">
                    <label htmlFor="edit-phone" className="text-xs font-medium">
                        Telepon
                    </label>
                    <input
                        id="edit-phone"
                        type="tel"
                        value={draft.phone}
                        onChange={(event) =>
                            updateDraft('phone', event.currentTarget.value)
                        }
                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                    />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <label htmlFor="edit-sate-qty" className="text-xs font-medium">
                            Sate Ayam (Tusuk)
                        </label>
                        <input
                            id="edit-sate-qty"
                            type="number"
                            min="0"
                            step="1"
                            required
                            value={draft.sateQty}
                            onChange={(event) =>
                                updateDraft(
                                    'sateQty',
                                    positiveQuantity(event.currentTarget.value)
                                )
                            }
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm font-semibold"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label
                            htmlFor="edit-lontong-qty"
                            className="text-xs font-medium"
                        >
                            Lontong (Buah)
                        </label>
                        <input
                            id="edit-lontong-qty"
                            type="number"
                            min="0"
                            step="1"
                            required
                            value={draft.lontongQty}
                            onChange={(event) =>
                                updateDraft(
                                    'lontongQty',
                                    positiveQuantity(event.currentTarget.value)
                                )
                            }
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm font-semibold"
                        />
                    </div>
                </div>

                <div className="space-y-2 rounded-md border border-border bg-muted/30 p-3">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-medium">Item Menu</span>
                        <button
                            type="button"
                            onClick={addAddonRow}
                            className="h-6 rounded-md border border-input bg-background px-2 text-[11px] font-medium hover:bg-accent"
                        >
                            + Tambah
                        </button>
                    </div>
                    <div className="space-y-2">
                        {draft.addons.map((addon) => (
                            <div
                                key={addon.key}
                                className="flex items-center gap-2"
                            >
                                <select
                                    aria-label="Pilih item menu"
                                    value={addon.menuId}
                                    onChange={(event) =>
                                        updateAddon(
                                            addon.key,
                                            'menuId',
                                            event.currentTarget.value
                                        )
                                    }
                                    className="h-8 min-w-0 flex-1 rounded-md border border-input bg-background px-2 text-xs"
                                >
                                    {addonMenus(addon.menuId).map((menu) => (
                                        <option key={menu.id} value={menu.id}>
                                            {menu.name} ({formatRupiah(menu.price)})
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="number"
                                    min="1"
                                    step="1"
                                    aria-label="Jumlah item menu"
                                    value={addon.qty}
                                    onChange={(event) =>
                                        updateAddon(
                                            addon.key,
                                            'qty',
                                            event.currentTarget.value
                                        )
                                    }
                                    className="h-8 w-16 rounded-md border border-input bg-background px-2 text-center font-mono text-xs"
                                />
                                <button
                                    type="button"
                                    aria-label="Hapus item"
                                    onClick={() => removeAddonRow(addon.key)}
                                    className="h-8 w-8 rounded-md border border-input bg-background text-xs hover:bg-destructive hover:text-white"
                                >
                                    &times;
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <label
                            htmlFor="edit-pickup-time"
                            className="text-xs font-medium"
                        >
                            Jam Pengambilan
                        </label>
                        <input
                            id="edit-pickup-time"
                            type="time"
                            required
                            value={draft.pickupTime}
                            onChange={(event) =>
                                updateDraft('pickupTime', event.currentTarget.value)
                            }
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <label
                            htmlFor="edit-delivery-type"
                            className="text-xs font-medium"
                        >
                            Pengambilan / Pengiriman
                        </label>
                        <select
                            id="edit-delivery-type"
                            value={draft.deliveryType}
                            onChange={(event) =>
                                selectDeliveryType(event.currentTarget.value)
                            }
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                        >
                            <option value="AMBIL">Ambil</option>
                            <option value="KIRIM">Kirim / Antar</option>
                        </select>
                    </div>
                </div>

                {draft.deliveryType === 'KIRIM' && (
                    <div className="space-y-1.5">
                        <label
                            htmlFor="edit-delivery-address"
                            className="text-xs font-medium"
                        >
                            Alamat Pengiriman
                        </label>
                        <input
                            id="edit-delivery-address"
                            type="text"
                            required
                            value={draft.deliveryAddress}
                            onChange={(event) =>
                                updateDraft(
                                    'deliveryAddress',
                                    event.currentTarget.value
                                )
                            }
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                        />
                    </div>
                )}

                <div className="space-y-1.5">
                    <label htmlFor="edit-notes" className="text-xs font-medium">
                        Catatan
                    </label>
                    <input
                        id="edit-notes"
                        type="text"
                        value={draft.notes}
                        onChange={(event) =>
                            updateDraft('notes', event.currentTarget.value)
                        }
                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                    />
                </div>

                <div className="flex items-baseline justify-between rounded-md border border-border bg-muted/30 px-3 py-2">
                    <span className="text-xs font-medium">Total Tagihan</span>
                    <span className="font-mono text-sm font-bold">
                        {formatRupiah(total)}
                    </span>
                </div>

                <div className="flex flex-col-reverse gap-2 border-t border-border pt-3 sm:flex-row sm:justify-between">
                    <button
                        type="button"
                        disabled={!canEditOrPayOrder}
                        onClick={cancelOrder}
                        className="h-9 rounded-md bg-destructive px-3 text-xs font-medium text-white hover:bg-[#991B1B] active:bg-[#7F1D1D] disabled:opacity-50"
                    >
                        Batalkan Pesanan
                    </button>
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={close}
                            className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            disabled={!canEditOrPayOrder}
                            className="h-9 rounded-md bg-primary px-4 text-xs font-medium text-white hover:bg-[#9A3412] active:bg-[#7C2D12] disabled:opacity-50"
                        >
                            Simpan Revisi
                        </button>
                    </div>
                </div>
            </form>
        </Modal>
    );
}
