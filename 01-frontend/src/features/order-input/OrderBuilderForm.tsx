'use client';

import type { FormEvent } from 'react';
import type { DeliveryType, OrderIntent, Order } from '@/types';
import {
    DEMO_REFERENCE_DATE,
} from '@/data/presets';
import { getRolePermissions } from '@/utils/badges';
import { formatRupiah } from '@/utils/curency';
import {
    buildOrderItemsFromCart,
    calculateOrderTotal,
} from '@/utils/oderCalculations';
import { useAppStore } from '@/store/AppStoreContext';
import { OrderMenuGrid } from './OrderMenuGrid';

export interface OrderFormValues {
    customerName: string;
    pickupTime: string;
    phone: string;
    deliveryType: DeliveryType;
    deliveryAddress: string;
    notes: string;
}

interface OrderBuilderFormProps {
    values: OrderFormValues;
    onChange: <K extends keyof OrderFormValues>(
        field: K,
        value: OrderFormValues[K]
    ) => void;
    isGeneralCustomer: boolean;
    onGeneralCustomerChange: (checked: boolean) => void;
    appendingOrderId: string | null;
    onCancelAppend: () => void;
    intent: OrderIntent;
    targetOrderId: string;
    onReset: () => void;
}

function getCurrentTime(): string {
    return new Date().toTimeString().slice(0, 5);
}

export function OrderBuilderForm({
    values,
    onChange,
    isGeneralCustomer,
    onGeneralCustomerChange,
    appendingOrderId,
    onCancelAppend,
    intent,
    targetOrderId,
    onReset,
}: OrderBuilderFormProps) {
    const {
        currentRole,
        menuItems,
        onsiteCart,
        orderInputMode,
        orders,
        dispatch,
        showToast,
    } = useAppStore();
    const permissions = getRolePermissions(currentRole);
    const cartItems = buildOrderItemsFromCart(onsiteCart, menuItems);
    const total = calculateOrderTotal(
        {
            id: '',
            customerName: values.customerName,
            pickupTime: values.pickupTime,
            source: orderInputMode === 'ON_SITE' ? 'ON_SITE' : 'WA_AI',
            sateQty: cartItems.sateQty,
            lontongQty: cartItems.lontongQty,
            addons: cartItems.addons,
            paymentStatus: 'BELUM_LUNAS',
            paymentMethod: '-',
        },
        menuItems
    );
    const updateOrderId =
        appendingOrderId ||
        (orderInputMode === 'PRE_ORDER' && intent === 'UBAH'
            ? targetOrderId
            : '');

    const resetAfterSave = () => {
        onReset();
        dispatch({ type: 'CLEAR_ONSITE_CART' });
        dispatch({ type: 'SET_TAB', tab: 'queue' });
    };

    const submitOrder = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const updatedAt = getCurrentTime();

        if (orderInputMode === 'PRE_ORDER' && intent === 'BATAL') {
            const target = orders.find((order) => order.id === targetOrderId);
            if (!target) {
                showToast('Pilih pesanan aktif yang akan dibatalkan.');
                return;
            }
            if (!permissions.canEditOrPayOrder) {
                showToast('Peran ini tidak memiliki izin untuk membatalkan pesanan.');
                return;
            }
            dispatch({
                type: 'CANCEL_ORDER',
                orderId: target.id,
                updatedAt,
            });
            resetAfterSave();
            showToast(`Pesanan #${target.id} berhasil dibatalkan.`);
            return;
        }

        if (
            orderInputMode === 'PRE_ORDER' &&
            intent === 'UBAH' &&
            !targetOrderId
        ) {
            showToast('Pilih pesanan aktif yang akan direvisi.');
            return;
        }

        if (
            cartItems.sateQty === 0 &&
            cartItems.lontongQty === 0 &&
            cartItems.addons.length === 0
        ) {
            showToast('Pilih minimal 1 item menu terlebih dahulu.');
            return;
        }

        let customerName = values.customerName.trim();
        if (orderInputMode === 'ON_SITE' && !customerName) {
            customerName = 'Pelanggan Umum';
        }
        if (!customerName) {
            showToast('Nama pelanggan wajib diisi untuk Pre-Order WA.');
            return;
        }

        if (updateOrderId && !permissions.canEditOrPayOrder) {
            showToast('Peran ini tidak memiliki izin untuk merevisi pesanan.');
            return;
        }

        const deliveryAddress =
            values.deliveryType === 'KIRIM'
                ? values.deliveryAddress.trim()
                : '';
        const changes: Partial<Omit<Order, 'id' | 'revisionCount' | 'updatedAt'>> =
            {
                customerName,
                pickupTime: values.pickupTime || '17:00',
                phone: values.phone.trim() || '-',
                sateQty: cartItems.sateQty,
                lontongQty: cartItems.lontongQty,
                addons: cartItems.addons,
                notes: values.notes.trim(),
                deliveryType: values.deliveryType,
                deliveryAddress,
            };

        if (updateOrderId) {
            const existing = orders.find(
                (order) => order.id === updateOrderId
            );
            if (!existing) {
                showToast('Pesanan yang akan direvisi tidak ditemukan.');
                return;
            }
            dispatch({
                type: 'REVISE_ORDER',
                orderId: updateOrderId,
                changes,
                updatedAt,
            });
            resetAfterSave();
            showToast(`Pesanan #${existing.id} berhasil diperbarui!`);
            return;
        }

        dispatch({
            type: 'CREATE_ORDER',
            order: {
                date: DEMO_REFERENCE_DATE,
                customerName,
                phone: values.phone.trim() || '-',
                source: orderInputMode === 'ON_SITE' ? 'ON_SITE' : 'WA_AI',
                pickupTime: values.pickupTime || '17:00',
                deliveryType: values.deliveryType,
                deliveryAddress,
                sateQty: cartItems.sateQty,
                lontongQty: cartItems.lontongQty,
                addons: cartItems.addons,
                notes: values.notes.trim(),
                status: 'PENDING',
                paymentStatus: 'BELUM_LUNAS',
                paymentMethod: '-',
            },
            updatedAt,
        });
        resetAfterSave();
        showToast('Pesanan tersimpan ke antrean!');
    };

    const customerNameDisabled =
        orderInputMode === 'ON_SITE' && isGeneralCustomer;

    return (
        <form
            onSubmit={submitOrder}
            className={`space-y-5 ${
                orderInputMode === 'ON_SITE'
                    ? 'order-1 lg:order-2 lg:col-span-7'
                    : 'order-2 lg:order-2 lg:col-span-7'
            }`}
        >
            {appendingOrderId && (
                <div className="flex items-center justify-between gap-2 rounded-md border border-sky-300 bg-sky-50/80 p-3 text-xs text-sky-950">
                    <div>
                        <span className="font-semibold">
                            Mode Tambah / Revisi Item:
                        </span>
                        <span className="ml-1 font-mono font-bold">
                            #{appendingOrderId}
                        </span>
                        <span className="block text-[11px] text-sky-800 sm:ml-1 sm:inline">
                            (Perubahan disimpan ke pesanan yang sama)
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={onCancelAppend}
                        className="h-7 shrink-0 rounded-md border border-sky-300 bg-white px-2.5 text-[11px] font-medium hover:bg-sky-100"
                    >
                        Batal Edit
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                <div className="space-y-1.5">
                    <label
                        htmlFor="order-customer-name"
                        className="block text-xs font-medium"
                    >
                        Nama Pelanggan / Meja{' '}
                        <span className="text-[10px] text-muted-foreground">
                            {orderInputMode === 'PRE_ORDER' ? '*' : '(Otomatis)'}
                        </span>
                    </label>
                    <input
                        id="order-customer-name"
                        type="text"
                        value={values.customerName}
                        disabled={customerNameDisabled}
                        required={orderInputMode === 'PRE_ORDER'}
                        onChange={(event) =>
                            onChange('customerName', event.currentTarget.value)
                        }
                        placeholder="Contoh: Meja 2 / Budi"
                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-75"
                    />
                    {orderInputMode === 'ON_SITE' && (
                        <label className="inline-flex cursor-pointer select-none items-center gap-2 pt-0.5 text-xs text-muted-foreground hover:text-foreground">
                            <input
                                type="checkbox"
                                checked={isGeneralCustomer}
                                onChange={(event) =>
                                    onGeneralCustomerChange(
                                        event.currentTarget.checked
                                    )
                                }
                                className="h-3.5 w-3.5 cursor-pointer rounded border-input accent-brand"
                            />
                            <span>Pelanggan Umum (tanpa nama)</span>
                        </label>
                    )}
                </div>
                <div className="space-y-1.5">
                    <label
                        htmlFor="order-pickup-time"
                        className="block text-xs font-medium"
                    >
                        Jam Saji / Ambil <span className="text-destructive">*</span>
                    </label>
                    <input
                        id="order-pickup-time"
                        type="time"
                        required
                        value={values.pickupTime}
                        onChange={(event) =>
                            onChange('pickupTime', event.currentTarget.value)
                        }
                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                </div>
                <div className="space-y-1.5">
                    <label
                        htmlFor="order-customer-phone"
                        className="block text-xs font-medium"
                    >
                        No. WhatsApp (Opsional)
                    </label>
                    <input
                        id="order-customer-phone"
                        type="text"
                        value={values.phone}
                        onChange={(event) =>
                            onChange('phone', event.currentTarget.value)
                        }
                        placeholder="08xxxxxxxxxx"
                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 items-start gap-3.5 rounded-md border border-border bg-muted/20 p-3 sm:grid-cols-12">
                <div className="space-y-1.5 sm:col-span-5">
                    <label className="block text-xs font-medium">
                        Metode Ambil / Kirim
                    </label>
                    <div className="grid grid-cols-2 rounded-md border border-border bg-muted p-0.5">
                        <button
                            type="button"
                            aria-pressed={values.deliveryType === 'AMBIL'}
                            onClick={() => {
                                onChange('deliveryType', 'AMBIL');
                                onChange('deliveryAddress', '');
                            }}
                            className={`h-8 rounded-sm text-xs transition-all ${
                                values.deliveryType === 'AMBIL'
                                    ? 'bg-success font-semibold text-white shadow-sm hover:bg-[#066519] active:bg-[#055215]'
                                    : 'font-medium text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                            }`}
                        >
                            Ambil Sendiri
                        </button>
                        <button
                            type="button"
                            aria-pressed={values.deliveryType === 'KIRIM'}
                            onClick={() => onChange('deliveryType', 'KIRIM')}
                            className={`h-8 rounded-sm text-xs transition-all ${
                                values.deliveryType === 'KIRIM'
                                    ? 'bg-success font-semibold text-white shadow-sm hover:bg-[#066519] active:bg-[#055215]'
                                    : 'font-medium text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                            }`}
                        >
                            Kirim / Antar
                        </button>
                    </div>
                </div>
                {values.deliveryType === 'KIRIM' && (
                    <div className="space-y-1.5 sm:col-span-7">
                        <label
                            htmlFor="order-delivery-address"
                            className="block text-xs font-medium"
                        >
                            Alamat Pengantaran{' '}
                            <span className="text-destructive">*</span>
                        </label>
                        <input
                            id="order-delivery-address"
                            type="text"
                            required
                            value={values.deliveryAddress}
                            onChange={(event) =>
                                onChange(
                                    'deliveryAddress',
                                    event.currentTarget.value
                                )
                            }
                            placeholder="Contoh: Jl. Diponegoro No. 12, Salatiga (Depan apotek)"
                            className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>
                )}
            </div>

            <OrderMenuGrid />

            <div className="space-y-1.5">
                <label
                    htmlFor="order-notes"
                    className="text-xs font-medium"
                >
                    Catatan Dapur (Opsional)
                </label>
                <input
                    id="order-notes"
                    type="text"
                    value={values.notes}
                    onChange={(event) =>
                        onChange('notes', event.currentTarget.value)
                    }
                    placeholder="Contoh: Bumbu kacang dipisah, sambal sedang, makan di tempat"
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm shadow-2xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-md border border-border bg-muted/50 p-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xs text-muted-foreground">
                        Total Tagihan (Pay-at-the-End)
                    </p>
                    <p className="text-lg font-semibold tracking-tight">
                        {formatRupiah(total)}
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={onReset}
                        className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium transition-colors hover:bg-accent"
                    >
                        Reset
                    </button>
                    <button
                        type="submit"
                        disabled={!permissions.canAccessOrderInput}
                        className="h-9 rounded-md bg-success px-4 text-xs font-medium text-white shadow-2xs transition-colors hover:bg-[#066519] active:bg-[#055215] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {appendingOrderId
                            ? `Simpan Tambahan ke #${appendingOrderId}`
                            : orderInputMode === 'ON_SITE'
                              ? 'Simpan Pesanan On-Site'
                              : 'Konfirmasi & Simpan Pre-Order WA'}
                    </button>
                </div>
            </div>
        </form>
    );
}
