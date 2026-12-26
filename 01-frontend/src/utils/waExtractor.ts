import type { AiExtractionResult, Order, OrderIntent } from '@/types';

/**
 * Simulasi ekstraksi pesan WhatsApp (Bahasa Indonesia / Jawa) murni
 * sesuai logika `runAiExtraction()` pada prototipe.
 */
export function extractOrderFromWaText(
    rawText: string,
    existingOrders: Order[]
): AiExtractionResult | null {
    const trimmed = rawText.trim();
    if (!trimmed) return null;

    const lower = trimmed.toLowerCase();

    let intent: OrderIntent = 'BARU';
    if (
        lower.includes('batal') ||
        lower.includes('cancel') ||
        lower.includes('gak jadi')
    ) {
        intent = 'BATAL';
    } else if (
        lower.includes('revisi') ||
        lower.includes('ubah') ||
        lower.includes('ganti') ||
        lower.includes('dadi')
    ) {
        intent = 'UBAH';
    }

    const sateMatch = lower.match(/(\d+)\s*(tusuk|sate)/);
    const lontongMatch = lower.match(/(\d+)\s*lontong/);
    const tehMatch = lower.match(/es teh[^\d]*(\d+)|(\d+)\s*es teh/);
    const timeMatch = lower.match(/(\d{1,2})[:.](\d{2})/);

    const sateQty = sateMatch?.[1] ? parseInt(sateMatch[1], 10) : 0;
    const lontongQty = lontongMatch?.[1] ? parseInt(lontongMatch[1], 10) : 0;
    const tehRaw = tehMatch?.[1] ?? tehMatch?.[2];
    const tehQty = tehRaw ? parseInt(tehRaw, 10) : 0;
    const pickupTime =
        timeMatch?.[1] && timeMatch[2]
            ? `${timeMatch[1].padStart(2, '0')}:${timeMatch[2]}`
            : '17:30';

    let customerName = 'Pelanggan WA';
    if (lower.includes('pak bambang')) customerName = 'Pak Bambang';
    else if (lower.includes('ibu rina')) customerName = 'Ibu Rina (Salatiga)';
    else if (lower.includes('mbak sari')) customerName = 'Mbak Sari';

    let matchedOrderId: string | null = null;
    if (intent === 'UBAH' || intent === 'BATAL') {
        const matchedOrder = existingOrders.find((o) => {
            const token = o.customerName.split(' ')[1]?.toLowerCase() || '___';
            return lower.includes(token);
        });
        matchedOrderId = matchedOrder?.id ?? null;
    }

    const warningMessage =
        intent === 'BARU' && sateQty === 0
            ? 'Jumlah tusuk sate tidak terdeteksi jelas. Mohon verifikasi manual di form.'
            : null;

    const detectedNotes = lower.includes('dipisah') ? 'Bumbu dipisah' : null;

    return {
        intent,
        customerName,
        pickupTime,
        sateQty,
        lontongQty,
        tehQty,
        detectedNotes,
        matchedOrderId,
        warningMessage,
        payload: {
            intent,
            customer_name: customerName,
            pickup_time: pickupTime,
            items: {
                sate_ayam: sateQty,
                lontong: lontongQty,
                es_teh: tehQty,
            },
        },
    };
}