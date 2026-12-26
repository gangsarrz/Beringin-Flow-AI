'use client';

import { PEAK_HOUR_INSIGHTS } from '@/data';
import { useAppStore } from '@/store/AppStoreContext';

export function OwnerInsightsRow() {
    const { auditLogs } = useAppStore();

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="space-y-3 rounded-md border border-border p-4">
                <h3 className="text-sm font-semibold">
                    Analisis Jam Sibuk & Pola Rombongan (DS)
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                    Berdasarkan riwayat transaksi Sate Beringin Pak Mail,
                    puncak produksi terjadi pukul{' '}
                    <strong className="text-foreground">
                        16.30 – 18.30 WIB
                    </strong>{' '}
                    yang didominasi pre-order WhatsApp skala rombongan/instansi.
                </p>
                <div className="space-y-2.5 pt-1">
                    {PEAK_HOUR_INSIGHTS.map((insight) => (
                        <div key={insight.label}>
                            <div className="mb-1 flex justify-between text-xs">
                                <span className="text-muted-foreground">
                                    {insight.label}
                                </span>
                                <span className="font-mono font-medium tabular-nums">
                                    {insight.percentage}%
                                </span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                                <div
                                    className="h-full rounded-full bg-primary"
                                    style={{
                                        width: `${insight.percentage}%`,
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="space-y-3 rounded-md border border-border p-4">
                <h3 className="text-sm font-semibold">
                    Jejak Audit Aktivitas Sistem
                </h3>
                <div className="max-h-48 space-y-2 overflow-y-auto text-xs text-muted-foreground">
                    {auditLogs.length === 0 ? (
                        <p className="py-2">Belum ada aktivitas tercatat.</p>
                    ) : (
                        auditLogs.map((log, index) => (
                            <p
                                key={`${index}-${log}`}
                                className="rounded-md border border-border bg-muted/30 p-2.5 font-mono text-[11px]"
                            >
                                {log}
                            </p>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
}
