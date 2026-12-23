'use client';

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { PrinterConfig } from '@/types';
import { api } from '@/utils/api';
import { DEFAULT_PRINTER_CONFIG } from '@/data/receipt';
import { useAppStore } from '@/store/AppStoreContext';
import { ReceiptBlockDndList } from './ReceiptBlockDndList';
import { ReceiptLivePreview } from './ReceiptLivePreview';

function clonePrinterConfig(config: PrinterConfig): PrinterConfig {
    return { ...config, blockOrder: [...config.blockOrder] };
}

function normalizePrinterConfig(config: PrinterConfig): PrinterConfig {
    return {
        ...config,
        storeName: config.storeName.trim() || DEFAULT_PRINTER_CONFIG.storeName,
        storePhone: config.storePhone.trim(),
        storeSubtitle: config.storeSubtitle.trim(),
        footerMessage: config.footerMessage.trim(),
        blockOrder: [...config.blockOrder],
    };
}

export function ReceiptSettingsView() {
    const {
        dispatch,
        receiptSettings,
        showToast,
    } = useAppStore();
    const [draft, setDraft] = useState<PrinterConfig>(() =>
        clonePrinterConfig(receiptSettings)
    );
    const [statusLabel, setStatusLabel] = useState('Siap Cetak');

    useEffect(() => {
        let isMounted = true;
        api.get<PrinterConfig>('/api/receipt-settings')
            .then((data) => {
                if (isMounted && data) {
                    dispatch({ type: 'SET_RECEIPT_SETTINGS', settings: data });
                    setDraft(clonePrinterConfig(data));
                }
            })
            .catch(() => {
                // Fallback ke konfigurasi lokal sementara jika API belum aktif
            });
        return () => {
            isMounted = false;
        };
    }, [dispatch]);
    const liveConfig = normalizePrinterConfig({
        ...draft,
        blockOrder: receiptSettings.blockOrder,
    });

    const updateDraft = <K extends keyof PrinterConfig>(
        key: K,
        value: PrinterConfig[K]
    ) => {
        setDraft((current) => ({ ...current, [key]: value }));
    };

    const resetToDefault = () => {
        dispatch({ type: 'RESET_RECEIPT_SETTINGS' });
        dispatch({
            type: 'SET_DRAGGED_RECEIPT_BLOCK',
            index: null,
        });
        setDraft(clonePrinterConfig(DEFAULT_PRINTER_CONFIG));
        showToast('Template nota dikembalikan ke pengaturan awal.');
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        dispatch({
            type: 'UPDATE_RECEIPT_SETTINGS',
            settings: liveConfig,
        });
        dispatch({
            type: 'PREPEND_AUDIT_LOG',
            message: `${new Date().toTimeString().slice(0, 5)} — Template nota & printer (${liveConfig.paperSize}) diperbarui.`,
        });
        setStatusLabel(
            `${liveConfig.paperSize} (${liveConfig.connectionType})`
        );
        showToast('Pengaturan template nota & printer berhasil disimpan!');
    };

    const testPrint = () => {
        showToast(
            `Mengirim test print (${liveConfig.paperSize}) ke printer ${liveConfig.connectionType}...`
        );
    };

    return (
        <section className="overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-2xs">
            <header className="flex flex-col justify-between gap-3 border-b border-border p-6 pb-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold tracking-tight">
                            Pengaturan Template Nota & Printer Thermal
                        </h2>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {statusLabel}
                        </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Sesuaikan tampilan struk pelanggan serta konfigurasi
                        ukuran kertas dan koneksi printer thermal toko.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={resetToDefault}
                        className="h-8 rounded-md border border-input bg-background px-3 text-xs font-medium transition-colors hover:bg-accent"
                    >
                        Reset Default
                    </button>
                    <button
                        type="button"
                        onClick={testPrint}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3.5 text-xs font-medium text-white shadow-2xs transition-colors hover:bg-[#9A3412] active:bg-[#7C2D12]"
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
                        Test Print Struk
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 items-start gap-6 p-6 lg:grid-cols-12">
                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 lg:col-span-7"
                >
                    <section className="space-y-3.5 rounded-md border border-border bg-muted/20 p-4">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            1. Konten Header & Footer Nota
                        </h3>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="cfg-store-name"
                                    className="text-xs font-medium"
                                >
                                    Nama Usaha (Header Utama)
                                </label>
                                <input
                                    id="cfg-store-name"
                                    type="text"
                                    required
                                    value={draft.storeName}
                                    onChange={(event) =>
                                        updateDraft(
                                            'storeName',
                                            event.currentTarget.value
                                        )
                                    }
                                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs font-semibold shadow-2xs"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="cfg-store-phone"
                                    className="text-xs font-medium"
                                >
                                    No. Telepon / WhatsApp Toko
                                </label>
                                <input
                                    id="cfg-store-phone"
                                    type="text"
                                    value={draft.storePhone}
                                    onChange={(event) =>
                                        updateDraft(
                                            'storePhone',
                                            event.currentTarget.value
                                        )
                                    }
                                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs shadow-2xs"
                                />
                            </div>
                        </div>
                        <div className="space-y-1.5">
                            <label
                                htmlFor="cfg-store-subtitle"
                                className="text-xs font-medium"
                            >
                                Alamat Singkat / Tagline
                            </label>
                            <input
                                id="cfg-store-subtitle"
                                type="text"
                                value={draft.storeSubtitle}
                                onChange={(event) =>
                                    updateDraft(
                                        'storeSubtitle',
                                        event.currentTarget.value
                                    )
                                }
                                className="h-9 w-full rounded-md border border-input bg-background px-3 text-xs shadow-2xs"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label
                                htmlFor="cfg-footer-msg"
                                className="text-xs font-medium"
                            >
                                Pesan Penutup (Footer Nota)
                            </label>
                            <textarea
                                id="cfg-footer-msg"
                                rows={2}
                                value={draft.footerMessage}
                                onChange={(event) =>
                                    updateDraft(
                                        'footerMessage',
                                        event.currentTarget.value
                                    )
                                }
                                className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs shadow-2xs"
                            />
                        </div>
                    </section>

                    <section className="space-y-3 rounded-md border border-border bg-muted/20 p-4">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            2. Elemen Informasi pada Struk
                        </h3>
                        <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
                            <label className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-background px-3 py-2">
                                <input
                                    type="checkbox"
                                    checked={draft.showTime}
                                    onChange={(event) =>
                                        updateDraft(
                                            'showTime',
                                            event.currentTarget.checked
                                        )
                                    }
                                    className="h-3.5 w-3.5 rounded accent-brand"
                                />
                                <span>Tampilkan Jam Ambil / Saji</span>
                            </label>
                            <label className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-background px-3 py-2">
                                <input
                                    type="checkbox"
                                    checked={draft.showSource}
                                    onChange={(event) =>
                                        updateDraft(
                                            'showSource',
                                            event.currentTarget.checked
                                        )
                                    }
                                    className="h-3.5 w-3.5 rounded accent-brand"
                                />
                                <span>Tampilkan Kanal (WA / On-Site)</span>
                            </label>
                            <label className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-background px-3 py-2">
                                <input
                                    type="checkbox"
                                    checked={draft.showNotes}
                                    onChange={(event) =>
                                        updateDraft(
                                            'showNotes',
                                            event.currentTarget.checked
                                        )
                                    }
                                    className="h-3.5 w-3.5 rounded accent-brand"
                                />
                                <span>Tampilkan Catatan Dapur</span>
                            </label>
                            <label className="flex cursor-pointer items-center gap-2 rounded-md border border-border bg-background px-3 py-2">
                                <input
                                    type="checkbox"
                                    checked={draft.showCashier}
                                    onChange={(event) =>
                                        updateDraft(
                                            'showCashier',
                                            event.currentTarget.checked
                                        )
                                    }
                                    className="h-3.5 w-3.5 rounded accent-brand"
                                />
                                <span>Tampilkan Nama Peran Kasir</span>
                            </label>
                        </div>
                        <ReceiptBlockDndList />
                    </section>

                    <section className="space-y-3.5 rounded-md border border-border bg-muted/20 p-4">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            3. Konfigurasi Perangkat Printer
                        </h3>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="cfg-paper-size"
                                    className="text-xs font-medium"
                                >
                                    Lebar Kertas Thermal
                                </label>
                                <select
                                    id="cfg-paper-size"
                                    value={draft.paperSize}
                                    onChange={(event) => {
                                        const value = event.currentTarget.value;
                                        if (
                                            value === '58mm' ||
                                            value === '80mm'
                                        ) {
                                            updateDraft(
                                                'paperSize',
                                                value
                                            );
                                        }
                                    }}
                                    className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs font-medium"
                                >
                                    <option value="58mm">
                                        58mm (Standar Mini)
                                    </option>
                                    <option value="80mm">
                                        80mm (Lebar Kasir)
                                    </option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="cfg-connection-type"
                                    className="text-xs font-medium"
                                >
                                    Metode Koneksi
                                </label>
                                <select
                                    id="cfg-connection-type"
                                    value={draft.connectionType}
                                    onChange={(event) => {
                                        const value = event.currentTarget.value;
                                        if (
                                            value === 'BROWSER' ||
                                            value === 'BLUETOOTH' ||
                                            value === 'USB'
                                        ) {
                                            updateDraft(
                                                'connectionType',
                                                value
                                            );
                                        }
                                    }}
                                    className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs font-medium"
                                >
                                    <option value="BROWSER">
                                        Browser Print Dialog
                                    </option>
                                    <option value="BLUETOOTH">
                                        Bluetooth ESC/POS (HP)
                                    </option>
                                    <option value="USB">
                                        USB Thermal (PC/Laptop)
                                    </option>
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <label
                                    htmlFor="cfg-print-copies"
                                    className="text-xs font-medium"
                                >
                                    Jumlah Rangkap Cetak
                                </label>
                                <select
                                    id="cfg-print-copies"
                                    value={draft.printCopies}
                                    onChange={(event) => {
                                        const value = event.currentTarget.value;
                                        if (value === '1' || value === '2') {
                                            updateDraft(
                                                'printCopies',
                                                value
                                            );
                                        }
                                    }}
                                    className="h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs font-medium"
                                >
                                    <option value="1">
                                        1 Rangkap (Pelanggan)
                                    </option>
                                    <option value="2">
                                        2 Rangkap (Pelanggan + Dapur)
                                    </option>
                                </select>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                            <label className="inline-flex cursor-pointer items-center gap-2 text-xs">
                                <input
                                    type="checkbox"
                                    checked={draft.autoPrint}
                                    onChange={(event) =>
                                        updateDraft(
                                            'autoPrint',
                                            event.currentTarget.checked
                                        )
                                    }
                                    className="h-3.5 w-3.5 rounded accent-brand"
                                />
                                <span>
                                    Otomatis buka dialog cetak setelah klik{' '}
                                    <strong>Tandai Lunas</strong>
                                </span>
                            </label>
                        </div>
                    </section>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            className="h-9 rounded-md bg-primary px-5 text-xs font-medium text-white shadow-2xs transition-colors hover:bg-[#9A3412] active:bg-[#7C2D12]"
                        >
                            Simpan Pengaturan Nota & Printer
                        </button>
                    </div>
                </form>

                <ReceiptLivePreview config={liveConfig} />
            </div>
        </section>
    );
}
