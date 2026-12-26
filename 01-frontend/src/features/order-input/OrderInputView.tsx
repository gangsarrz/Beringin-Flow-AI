'use client';

import { useEffect, useState } from 'react';
import type { AiExtractionResult, Order, OrderIntent, OrderInputMode } from '@/types';
import { getDefaultPickupTime } from '@/utils/dateTime';
import { useAppStore } from '@/store/AppStoreContext';
import { EditOrderModal } from '@/features/queue/EditOrderModal';
import {
    OrderBuilderForm,
    type OrderFormValues,
} from './OrderBuilderForm';
import { OnsiteContextPanel } from './OnsiteContextPanel';
import { WaAiAssistantPanel } from './WaAiAssistantPanel';

function createInitialFormValues(
    mode: OrderInputMode,
    pickupTime = getDefaultPickupTime()
): OrderFormValues {
    return {
        customerName: mode === 'ON_SITE' ? 'Pelanggan Umum' : '',
        pickupTime,
        phone: '',
        deliveryType: 'AMBIL',
        deliveryAddress: '',
        notes: '',
    };
}

export function OrderInputView() {
    const store = useAppStore();
    const {
        orderInputMode,
        orders,
        dispatch,
        setEditOrderId,
    } = store;
    const [values, setValues] = useState<OrderFormValues>(() =>
        createInitialFormValues(orderInputMode, '')
    );
    const [isGeneralCustomer, setIsGeneralCustomer] = useState(
        orderInputMode === 'ON_SITE'
    );
    const [appendingOrderId, setAppendingOrderId] = useState<string | null>(
        null
    );
    const [extraction, setExtraction] = useState<AiExtractionResult | null>(
        null
    );
    const [intent, setIntent] = useState<OrderIntent>('BARU');
    const [targetOrderId, setTargetOrderId] = useState('');

    useEffect(() => {
        setValues((current) =>
            current.pickupTime
                ? current
                : { ...current, pickupTime: getDefaultPickupTime() }
        );
    }, []);

    const updateField = <K extends keyof OrderFormValues>(
        field: K,
        value: OrderFormValues[K]
    ) => {
        setValues((current) => ({ ...current, [field]: value }));
    };

    const changeMode = (mode: OrderInputMode) => {
        dispatch({ type: 'SET_ORDER_INPUT_MODE', mode });
        if (mode === 'ON_SITE') {
            setIsGeneralCustomer(true);
            setValues((current) => ({
                ...current,
                customerName: 'Pelanggan Umum',
            }));
        } else {
            setIsGeneralCustomer(false);
            setValues((current) => ({
                ...current,
                customerName:
                    current.customerName === 'Pelanggan Umum'
                        ? ''
                        : current.customerName,
            }));
        }
    };

    const resetForm = () => {
        setValues(createInitialFormValues(orderInputMode));
        setIsGeneralCustomer(orderInputMode === 'ON_SITE');
        setAppendingOrderId(null);
        setIntent('BARU');
        dispatch({ type: 'CLEAR_ONSITE_CART' });
    };

    const quickFillCustomer = (customerName: string) => {
        setIsGeneralCustomer(false);
        setValues((current) => ({ ...current, customerName }));
    };

    const appendOrder = (order: Order) => {
        dispatch({ type: 'SET_ORDER_INPUT_MODE', mode: 'ON_SITE' });
        dispatch({
            type: 'LOAD_ORDER_INTO_ONSITE_CART',
            orderId: order.id,
        });
        setAppendingOrderId(order.id);
        setIsGeneralCustomer(false);
        setValues({
            customerName: order.customerName,
            pickupTime: order.pickupTime,
            phone: order.phone === '-' ? '' : order.phone,
            deliveryType: order.deliveryType || 'AMBIL',
            deliveryAddress: order.deliveryAddress || '',
            notes: order.notes || '',
        });
    };

    const onExtraction = (result: AiExtractionResult) => {
        setExtraction(result);
        setIntent(result.intent);
        dispatch({
            type: 'SET_LAST_EXTRACTED_PAYLOAD',
            payload: result.payload,
        });

        const activeOrders = orders.filter(
            (order) => order.status !== 'DIBATALKAN'
        );
        const matchedOrder = result.matchedOrderId
            ? activeOrders.find((order) => order.id === result.matchedOrderId)
            : undefined;
        const nextTargetId =
            matchedOrder?.id ?? activeOrders[0]?.id ?? '';
        setTargetOrderId(
            result.intent === 'UBAH' || result.intent === 'BATAL'
                ? nextTargetId
                : ''
        );

        setIsGeneralCustomer(false);
        setValues((current) => ({
            ...current,
            customerName: result.customerName,
            pickupTime: result.pickupTime,
            notes: result.detectedNotes ?? current.notes,
        }));

        if (result.intent !== 'BATAL') {
            dispatch({ type: 'CLEAR_ONSITE_CART' });
            if (result.sateQty > 0) {
                dispatch({
                    type: 'SET_ONSITE_CART_ITEM',
                    menuId: 'MNU-01',
                    quantity: result.sateQty,
                });
            }
            if (result.lontongQty > 0) {
                dispatch({
                    type: 'SET_ONSITE_CART_ITEM',
                    menuId: 'MNU-02',
                    quantity: result.lontongQty,
                });
            }
            if (result.tehQty > 0) {
                dispatch({
                    type: 'SET_ONSITE_CART_ITEM',
                    menuId: 'MNU-03',
                    quantity: result.tehQty,
                });
            }
        }
    };

    const selectTargetOrder = (orderId: string) => {
        setTargetOrderId(orderId);
        const target = orders.find((order) => order.id === orderId);
        if (!target) return;
        setValues((current) => ({
            ...current,
            customerName: target.customerName,
            pickupTime: target.pickupTime,
            notes: target.notes || '',
        }));
    };

    return (
        <div className="space-y-6">
            <section className="rounded-lg border border-border bg-card text-card-foreground shadow-2xs">
                <header className="flex flex-col justify-between gap-3 border-b border-border p-6 pb-4 sm:flex-row sm:items-center">
                    <div className="space-y-1">
                        <h2 className="text-base font-semibold tracking-tight">
                            Input &amp; Pencatatan Pesanan Baru
                        </h2>
                        <p className="text-xs text-muted-foreground">
                            Pilih mode transaksi langsung di toko (On-Site) atau
                            ekstraksi pesan WhatsApp (Pre-Order AI).
                        </p>
                    </div>
                    <div className="inline-flex self-start items-center rounded-lg border border-border bg-muted p-1 sm:self-auto">
                        <button
                            type="button"
                            aria-pressed={orderInputMode === 'ON_SITE'}
                            onClick={() => changeMode('ON_SITE')}
                            className={`h-8 rounded-md px-3 text-xs transition-all ${
                                orderInputMode === 'ON_SITE'
                                    ? 'bg-primary font-semibold text-white shadow-sm hover:bg-[#9A3412] active:bg-[#7C2D12]'
                                    : 'font-medium text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                            }`}
                        >
                            On-Site (Langsung)
                        </button>
                        <button
                            type="button"
                            aria-pressed={orderInputMode === 'PRE_ORDER'}
                            onClick={() => changeMode('PRE_ORDER')}
                            className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs transition-all ${
                                orderInputMode === 'PRE_ORDER'
                                    ? 'bg-primary font-semibold text-white shadow-sm hover:bg-[#9A3412] active:bg-[#7C2D12]'
                                    : 'font-medium text-[#525252] hover:bg-[#EAEAEA] hover:text-[#171826]'
                            }`}
                        >
                            Pre-Order (WA AI)
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 items-start gap-6 p-6 lg:grid-cols-12">
                    <div
                        className={`space-y-4 ${
                            orderInputMode === 'ON_SITE'
                                ? 'order-2 lg:order-1 lg:col-span-5'
                                : 'order-1 lg:order-1 lg:col-span-5'
                        }`}
                    >
                        {orderInputMode === 'ON_SITE' ? (
                            <OnsiteContextPanel
                                onQuickFillCustomer={quickFillCustomer}
                                onAppendOrder={appendOrder}
                                onEditOrder={setEditOrderId}
                            />
                        ) : (
                            <WaAiAssistantPanel
                                extraction={extraction}
                                targetOrderId={targetOrderId}
                                onExtraction={onExtraction}
                                onTargetOrderChange={selectTargetOrder}
                            />
                        )}
                    </div>

                    <OrderBuilderForm
                        values={values}
                        onChange={updateField}
                        isGeneralCustomer={isGeneralCustomer}
                        onGeneralCustomerChange={(checked) => {
                            setIsGeneralCustomer(checked);
                            setValues((current) => ({
                                ...current,
                                customerName: checked
                                    ? 'Pelanggan Umum'
                                    : current.customerName === 'Pelanggan Umum'
                                      ? ''
                                      : current.customerName,
                            }));
                        }}
                        appendingOrderId={appendingOrderId}
                        onCancelAppend={resetForm}
                        intent={intent}
                        targetOrderId={targetOrderId}
                        onReset={resetForm}
                    />
                </div>
            </section>
            <EditOrderModal />
        </div>
    );
}
