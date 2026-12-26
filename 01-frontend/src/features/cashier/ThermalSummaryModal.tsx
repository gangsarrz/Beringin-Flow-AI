'use client';

import { useCallback } from 'react';
import { Modal } from '@/components/ui/Modal';
import { useAppStore } from '@/store/AppStoreContext';
import {
    selectOwnerPeriodData,
    selectOwnerSummaryMetrics,
} from '@/store/selectors';
import { filterAndSortQueueOrders } from '@/utils/oderCalculations';
import { formatRupiah } from '@/utils/curency';

export function ThermalSummaryModal() {
    const store = useAppStore();
    const {
        currentTab,
        orders,
        ownerPeriod,
        setThermalSummaryMode,
        thermalSummaryMode,
        showToast,
    } = store;
    const isOwnerReport = currentTab === 'owner-summary';
    const activeOrders = filterAndSortQueueOrders(orders, 'ALL', '').filter(
        (order) => order.status === 'PENDING' || order.status === 'DIPROSES'
    );
    const totalSate = activeOrders.reduce(
        (sum, order) => sum + order.sateQty,
        0
    );
    const totalLontong = activeOrders.reduce(
        (sum, order) => sum + order.lontongQty,
        0
    );
    const ownerData = selectOwnerPeriodData(store);
    const ownerMetrics = selectOwnerSummaryMetrics(store);
    const close = useCallback(() => {
        setThermalSummaryMode(null);
    }, [setThermalSummaryMode]);

    const printSummary = () => {
        window.print();
        showToast(
            `Mencetak rekap thermal (${thermalSummaryMode ?? '58mm'}).`
        );
    };

    return (
        <Modal
            open={thermalSummaryMode !== null}
            onClose={close}
            labelledBy="thermal-summary-title"
            className="max-w-md space-y-4 p-6"
        >
            <div className="flex items-start justify-between">
                <div>
                    <h2
                        id="thermal-summary-title"
                        className="text-base font-semibold leading-none"
                    >
                        {isOwnerReport
                            ? 'Cetak Laporan Pemilik'
                            : 'Cetak Rekap Produksi Dapur'}
                    </h2>
                    <p className="mt-1.5 text-xs text-muted-foreground">
                        Format ringkas thermal {thermalSummaryMode ?? '58mm'} untuk{' '}
                        {isOwnerReport ? 'laporan usaha.' : 'bagian pembakaran.'}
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

            <div
                data-paper-size={thermalSummaryMode ?? '58mm'}
                className="thermal-receipt mx-auto space-y-2 rounded-md border border-dashed border-paper bg-cultured p-4 text-xs text-raisin"
            >
                {isOwnerReport ? (
                    <>
                        <div className="border-b border-dashed border-paper pb-2 text-center font-bold">
                            LAPORAN PENDAPATAN ({ownerPeriod})
                            <br />
                            <span className="text-[10px] font-normal text-spanish-strong">
                                {ownerData.label}
                            </span>
                        </div>
                        <div className="space-y-1 py-2 text-[11px]">
                            <div className="flex justify-between gap-2">
                                <span>Transaksi Valid:</span>
                                <span className="font-bold">
                                    {ownerMetrics.validTxCount} order
                                </span>
                            </div>
                            <div className="flex justify-between gap-2">
                                <span>Total Sate Terjual:</span>
                                <span className="font-bold">
                                    {ownerMetrics.totalSate.toLocaleString(
                                        'id-ID'
                                    )}{' '}
                                    tusuk
                                </span>
                            </div>
                            <div className="flex justify-between gap-2">
                                <span>Total Lontong:</span>
                                <span className="font-bold">
                                    {ownerMetrics.totalLontong.toLocaleString(
                                        'id-ID'
                                    )}{' '}
                                    buah
                                </span>
                            </div>
                        </div>
                        <div className="space-y-1 border-t border-dashed border-paper pt-2 font-bold">
                            <div className="flex justify-between gap-2">
                                <span>PENDAPATAN LUNAS:</span>
                                <span>{formatRupiah(ownerMetrics.paidRevenue)}</span>
                            </div>
                            <div className="flex justify-between gap-2 font-normal text-spanish-strong">
                                <span>Belum Dibayar:</span>
                                <span>
                                    {formatRupiah(ownerMetrics.unpaidRevenue)}
                                </span>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="border-b border-dashed border-paper pb-2 text-center font-bold">
                            REKAP ANTREAN PRODUKSI DAPUR
                            <br />
                            <span className="text-[10px] font-normal text-spanish-strong">
                                Sate Beringin Pak Mail • 19 Nov 2026
                            </span>
                        </div>
                        <div className="max-h-52 space-y-1 overflow-y-auto py-1">
                            {activeOrders.length === 0 ? (
                                <div className="py-3 text-center text-paper">
                                    Tidak ada antrean aktif
                                </div>
                            ) : (
                                activeOrders.map((order) => (
                                    <div
                                        key={order.id}
                                        className="border-b border-paper py-1"
                                    >
                                        <div className="flex justify-between gap-2 font-bold">
                                            <span>
                                                {order.pickupTime} • #{order.id}
                                            </span>
                                            <span>
                                                {order.sateQty}S / {order.lontongQty}L
                                            </span>
                                        </div>
                                        <div className="text-[10px] text-spanish-strong">
                                            {order.customerName}
                                            {order.notes
                                                ? ` (${order.notes})`
                                                : ''}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="space-y-0.5 border-t border-dashed border-paper pt-2 font-bold">
                            <div className="flex justify-between gap-2">
                                <span>TOTAL SATE AKTIF:</span>
                                <span>{totalSate} tusuk</span>
                            </div>
                            <div className="flex justify-between gap-2">
                                <span>TOTAL LONTONG AKTIF:</span>
                                <span>{totalLontong} buah</span>
                            </div>
                        </div>
                    </>
                )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
                <button
                    type="button"
                    onClick={close}
                    className="h-9 rounded-md border border-input bg-background px-3 text-xs font-medium hover:bg-accent"
                >
                    Tutup
                </button>
                <button
                    type="button"
                    onClick={printSummary}
                    className="h-9 rounded-md bg-primary px-4 text-xs font-medium text-white hover:bg-[#9A3412] active:bg-[#7C2D12]"
                >
                    Cetak Thermal
                </button>
            </div>
        </Modal>
    );
}
