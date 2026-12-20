'use client';

import { useState } from 'react';
import type { AiExtractionResult, WaPresetType } from '@/types';
import { WA_CHAT_PRESETS } from '@/data/presets';
import { useAppStore } from '@/store/AppStoreContext';
import { extractOrderFromWaText } from '@/utils/waExtractor';

interface WaAiAssistantPanelProps {
    extraction: AiExtractionResult | null;
    targetOrderId: string;
    onExtraction: (result: AiExtractionResult) => void;
    onTargetOrderChange: (orderId: string) => void;
}

export function WaAiAssistantPanel({
    extraction,
    targetOrderId,
    onExtraction,
    onTargetOrderChange,
}: WaAiAssistantPanelProps) {
    const { orders, lastExtractedPayload, showToast } = useAppStore();
    const [rawText, setRawText] = useState('');
    const [showPayload, setShowPayload] = useState(Boolean(lastExtractedPayload));
    const [showJson, setShowJson] = useState(false);

    const extract = (text = rawText) => {
        const result = extractOrderFromWaText(text, orders);
        if (!result) {
            showToast('Tempel pesan WhatsApp terlebih dahulu.');
            return;
        }
        onExtraction(result);
        setShowPayload(true);
        showToast(
            `AI mengekstrak pesan (Intent: ${result.intent}). Silakan verifikasi form.`
        );
    };

    const loadPreset = (type: WaPresetType) => {
        const preset = WA_CHAT_PRESETS.find((item) => item.type === type);
        if (!preset) return;
        setRawText(preset.message);
        extract(preset.message);
    };

    const linkedOrders = orders.filter(
        (order) => order.status !== 'DIBATALKAN'
    );
    const showOrderLink =
        extraction?.intent === 'UBAH' || extraction?.intent === 'BATAL';

    return (
        <div className="space-y-4 rounded-lg border border-border bg-muted/30 p-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold">
                        Asisten Ekstraksi WA (AI)
                    </span>
                    <span className="rounded border border-border bg-background px-1.5 py-0.2 font-mono text-[10px]">
                        FastAPI
                    </span>
                </div>
                <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                        extraction
                            ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-800'
                            : 'border-border bg-background text-muted-foreground'
                    }`}
                >
                    {extraction ? `Intent: ${extraction.intent}` : 'Siap Analisis'}
                </span>
            </div>

            <div className="space-y-1.5">
                <p className="block text-[11px] font-medium text-muted-foreground">
                    Skenario Uji Cepat (Preset Chat):
                </p>
                <div className="flex flex-wrap gap-1.5">
                    {WA_CHAT_PRESETS.map((preset) => (
                        <button
                            key={preset.type}
                            type="button"
                            onClick={() => loadPreset(preset.type)}
                            className="h-7 rounded-md border border-input bg-background px-2.5 text-[11px] font-medium transition-colors hover:bg-accent"
                        >
                            {preset.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-1.5">
                <label
                    htmlFor="wa-raw-text"
                    className="block text-xs font-medium text-foreground"
                >
                    Tempel Pesan WhatsApp
                </label>
                <textarea
                    id="wa-raw-text"
                    rows={4}
                    value={rawText}
                    onChange={(event) => setRawText(event.currentTarget.value)}
                    placeholder="Paste chat WhatsApp pelanggan di sini untuk mengisi form di sebelah secara otomatis..."
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-xs leading-relaxed shadow-2xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                />
            </div>

            <button
                type="button"
                onClick={() => extract()}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-md bg-primary px-4 text-xs font-medium text-white shadow-2xs transition-colors hover:bg-[#9A3412] active:bg-[#7C2D12]"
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
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                </svg>
                Ekstrak ke Form Pesanan
            </button>

            {extraction?.warningMessage && (
                <div className="flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50/80 p-3 text-xs text-amber-900">
                    <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                    </svg>
                    <div>
                        <div className="text-[11px] font-semibold">
                            Perlu Verifikasi Staf
                        </div>
                        <p className="mt-0.5 text-[11px] leading-relaxed">
                            {extraction.warningMessage}
                        </p>
                    </div>
                </div>
            )}

            {showOrderLink && (
                <div className="space-y-1.5 rounded-md border border-border bg-background p-3">
                    <label
                        htmlFor="ai-target-order"
                        className="block text-[11px] font-semibold text-foreground"
                    >
                        Tautkan ke Pesanan Aktif (Tanpa Duplikasi):
                    </label>
                    <select
                        id="ai-target-order"
                        value={targetOrderId}
                        onChange={(event) =>
                            onTargetOrderChange(event.currentTarget.value)
                        }
                        className="h-8 w-full rounded-md border border-input bg-background px-2.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                        <option value="">Pilih pesanan</option>
                        {linkedOrders.map((order) => (
                            <option key={order.id} value={order.id}>
                                #{order.id} — {order.customerName} ({order.pickupTime})
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {showPayload && lastExtractedPayload && (
                <div className="space-y-1.5 border-t border-border pt-1">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] text-muted-foreground">
                            PII-Safe JSON Payload
                        </span>
                        <button
                            type="button"
                            onClick={() => setShowJson((visible) => !visible)}
                            className="text-[11px] font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
                        >
                            {showJson ? 'Sembunyikan JSON' : 'Lihat JSON'}
                        </button>
                    </div>
                    {showJson && (
                        <div className="overflow-x-auto rounded-md border border-border bg-raisin p-2.5 font-mono text-[11px] text-cultured">
                            <pre className="leading-relaxed">
                                {JSON.stringify(lastExtractedPayload, null, 2)}
                            </pre>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
