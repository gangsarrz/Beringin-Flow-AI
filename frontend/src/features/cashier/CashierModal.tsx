'use client';

import { useCallback, useEffect, useState } from 'react';
import type { SettledPaymentMethod } from '@/types';
import { CASH_DENOMINATIONS } from '@/data/presets';
import { Modal } from '@/components/ui/Modal';
import { useAppStore } from '@/store/AppStoreContext';
import { getRolePermissions } from '@/utils/badges';
import {
    applyCashDenomination,
    calculateChangeAmount,
    formatRupiah,
    formatThousands,
    parseThousands,
} from '@/utils/curency';
import { calculateOrderTotal } from '@/utils/oderCalculations';
import { ReceiptPaper } from './ReceiptPaper';

const PAYMENT_METHODS: SettledPaymentMethod[] = [
    'TUNAI',
    'QRIS',
    'TRANSFER',
];

export function CashierModal() {
    const store = useAppStore();
    const {
        cashierOrderId,
        currentRole,
        dispatch,
        menuItems,
        orders,
        receiptSettings,
        cashCalcMode,
        setCashierOrderId,
        showToast,
    } = store;
    const order = orders.find((item) => item.id === cashierOrderId);
    const total = order ? calculateOrderTotal(order, menuItems) : 0;
    const [paymentMethod, setPaymentMethod] =
        useState<SettledPaymentMethod>('TUNAI');
    const [cashReceived, setCashReceived] = useState('');
    const canEditOrPayOrder =
        getRolePermissions(currentRole).canEditOrPayOrder;

    const close = useCallback(() => {
        setCashierOrderId(null);
    }, [setCashierOrderId]);

    useEffect(() => {
        if (!order) return;
        setPaymentMethod(
            order.paymentMethod !== '-' ? order.paymentMethod : 'TUNAI'
        );
        setCashReceived(formatThousands(total));
        if (order.paymentStatus !== 'LUNAS') {
            dispatch({ type: 'SET_CASH_CALC_MODE', mode: 'ADD' });
        }
    }, [cashierOrderId, dispatch, order, total]);

    if (!cashierOrderId || !order) return null;

    const isPaid = order.paymentStatus === 'LUNAS';
    const change = calculateChangeAmount(parseThousands(cashReceived), total);

    const addDenomination = (amount: number) => {
        const currentAmount = parseThousands(cashReceived);
        const nextAmount = applyCashDenomination(
            currentAmount,
            amount,
            cashCalcMode
        );
        setCashReceived(formatThousands(nextAmount));
    };

    const setExactCashAmount = () => {
        setCashReceived(formatThousands(total));
    };

    const changePaymentMethod = (value: string) => {
        const method = PAYMENT_METHODS.find((item) => item === value);
        if (method) setPaymentMethod(method);
    };

    const confirmPayment = () => {
        if (!canEditOrPayOrder) {
            showToast('Peran ini tidak memiliki izin untuk mencatat pembayaran.');
            return;
        }
        if (isPaid) return;
        const updatedAt = new Date().toTimeString().slice(0, 5);
        dispatch({
            type: 'MARK_ORDER_PAID',
            orderId: order.id,
            paymentMethod,
            updatedAt,
        });
        close();
        showToast(
            `Pembayaran #${order.id} dicatat LUNAS (${paymentMethod}).`
        );
        if (receiptSettings.autoPrint) {
            showToast(
                `Mencetak ${receiptSettings.printCopies}x nota (${receiptSettings.paperSize}) via ${receiptSettings.connectionType}...`
            );
        }
    };

    const printReceipt = () => {
        showToast(
            `Mencetak ${receiptSettings.printCopies}x nota (${receiptSettings.paperSize}) via ${receiptSettings.connectionType}...`
        );
        window.print();
    };

    return (
        <Modal
            open={Boolean(cashierOrderId && order)}
            onClose={close}
            labelledBy="cashier-modal-title"
            className="my-auto max-w-md space-y-4 p-6"
        >
            <div className="flex items-start justify-between">
                <div>
                    <h2
                        id="cashier-modal-title"
                        className="text-base font-semibold leading-none"
                    >
                        Kasir &amp; Nota Thermal {receiptSettings.paperSize}
                    </h2>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                        Penyelesaian tagihan akhir (Pay-at-the-End).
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

            <ReceiptPaper
                order={order}
                config={receiptSettings}
                menuItems={menuItems}
                currentRole={currentRole}
                className="border-dashed"
            />

            {!isPaid && (
                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <label
                                htmlFor="cashier-method"
                                className="text-xs font-medium"
                            >
                                Metode Bayar
                            </label>
                            <select
                                id="cashier-method"
                                value={paymentMethod}
                                onChange={(event) =>
                                    changePaymentMethod(
                                        event.currentTarget.value
                                    )
                                }
                                className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs font-medium"
                            >
                                {PAYMENT_METHODS.map((method) => (
                                    <option key={method} value={method}>
                                        {method}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label
                                htmlFor="cashier-cash-received"
                                className="text-xs font-medium"
                            >
                                Uang Diterima (Rp)
                            </label>
                            <input
                                id="cashier-cash-received"
                                type="text"
                                inputMode="numeric"
                                value={cashReceived}
                                onChange={(event) =>
                                    setCashReceived(
                                        formatThousands(
                                            event.currentTarget.value
                                        )
                                    )
                                }
                                className="h-9 w-full rounded-md border border-input bg-background px-3 font-mono text-xs font-semibold"
                            />
                        </div>
                    </div>

                    <div className="space-y-2 rounded-md border border-border bg-muted/30 p-2.5">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-muted-foreground">
                                Bantu Nominal Cepat:
                            </span>
                            <div className="inline-flex items-center rounded-md border border-input bg-background p-0.5">
                                <button
                                    type="button"
                                    aria-pressed={cashCalcMode === 'ADD'}
                                    onClick={() =>
                                        dispatch({
                                            type: 'SET_CASH_CALC_MODE',
                                            mode: 'ADD',
                                        })
                                    }
                                    className={`h-6 rounded-xs px-2 text-[11px] transition-colors ${
                                        cashCalcMode === 'ADD'
                                            ? 'bg-success font-semibold text-white hover:bg-[#066519] active:bg-[#055215]'
                                            : 'font-medium text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                                    }`}
                                >
                                    + Tambah
                                </button>
                                <button
                                    type="button"
                                    aria-pressed={cashCalcMode === 'SUB'}
                                    onClick={() =>
                                        dispatch({
                                            type: 'SET_CASH_CALC_MODE',
                                            mode: 'SUB',
                                        })
                                    }
                                    className={`h-6 rounded-xs px-2 text-[11px] transition-colors ${
                                        cashCalcMode === 'SUB'
                                            ? 'bg-[#B91C1C] font-semibold text-white hover:bg-[#991B1B] active:bg-[#7F1D1D]'
                                            : 'font-medium text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                                    }`}
                                >
                                    − Kurang
                                </button>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5">
                            {CASH_DENOMINATIONS.map((denomination) => (
                                <button
                                    key={denomination}
                                    type="button"
                                    onClick={() =>
                                        addDenomination(denomination)
                                    }
                                    className="h-7 rounded-md border border-[#E2E2E2] bg-white font-mono text-[11px] font-semibold text-[#171826] transition-colors hover:bg-[#F5F5F5]"
                                >
                                    {cashCalcMode === 'ADD' ? '+' : '−'}
                                    {formatThousands(denomination)}
                                </button>
                            ))}
                            <button
                                type="button"
                                onClick={setExactCashAmount}
                                className="h-7 rounded-md border border-input bg-background font-sans text-[11px] font-semibold text-foreground transition-colors hover:bg-accent"
                            >
                                Uang Pas
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between rounded-md border border-border bg-muted/50 px-3 py-2 text-xs">
                        <span className="text-muted-foreground">Kembalian</span>
                        <span className="font-mono text-sm font-bold">
                            {formatRupiah(change)}
                        </span>
                    </div>
                </div>
            )}

            {isPaid && (
                <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                    Pembayaran sudah lunas via {order.paymentMethod}.
                </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3">
                <button
                    type="button"
                    onClick={printReceipt}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent"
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
                            d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                        />
                    </svg>
                    Cetak Nota
                </button>
                {!isPaid && (
                    <button
                        type="button"
                        disabled={!canEditOrPayOrder}
                        onClick={confirmPayment}
                        className="h-9 rounded-md bg-success px-4 text-xs font-medium text-white hover:bg-[#066519] active:bg-[#055215] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Tandai Lunas
                    </button>
                )}
            </div>
        </Modal>
    );
}
