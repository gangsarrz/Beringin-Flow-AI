import type {
    Category,
    ChannelRevenueBreakdown,
    HistoricalOrder,
    MenuItem,
    Order,
    OrderCart,
    OrderQuantityTotals,
    OrderRecord,
    OrderSourceFilter,
    OrderStatusCounts,
    OwnerPeriod,
    OwnerPeriodData,
    OwnerSummaryMetrics,
    PercentageBarItem,
    PrintableOrder,
    PrintableOrderAddon,
    QueueProductionSummary,
    SettledPaymentMethod,
    TrendBucket,
} from '@/types';
import {
    DEFAULT_LONTONG_UNIT_PRICE,
    DEFAULT_SATE_UNIT_PRICE,
    DEMO_REFERENCE_DATE,
    DEMO_REFERENCE_DATE_LABEL,
    DEMO_WEEK_START_DATE,
    DAILY_TREND_SLOTS,
    MONTHLY_TREND_WEEKS,
    WEEKLY_TREND_DAYS,
} from '@/data';

type OrderWithQuantities = Pick<Order, 'sateQty' | 'lontongQty'> & {
    addons?: PrintableOrderAddon[];
};

export function getSatePrice(menuItems: MenuItem[]): number {
    const item = menuItems.find((m) => m.id === 'MNU-01');
    return item ? item.price : DEFAULT_SATE_UNIT_PRICE;
}

export function getLontongPrice(menuItems: MenuItem[]): number {
    const item = menuItems.find((m) => m.id === 'MNU-02');
    return item ? item.price : DEFAULT_LONTONG_UNIT_PRICE;
}

/**
 * Menghitung akumulasi tusuk sate dan lontong yang berasal dari menu paket/bundel di `addons`.
 */
export function getOrderBundleTotals(
    order: Pick<OrderWithQuantities, 'addons'>,
    menuItems: MenuItem[]
): OrderQuantityTotals {
    return (order.addons ?? []).reduce<OrderQuantityTotals>(
        (totals, addon) => {
            const matchedMenu = addon.menuId
                ? menuItems.find((m) => m.id === addon.menuId)
                : undefined;
            const unitSate = addon.sateQty ?? matchedMenu?.sateQty ?? 0;
            const unitLontong = addon.lontongQty ?? matchedMenu?.lontongQty ?? 0;

            return {
                sateQty: totals.sateQty + unitSate * addon.qty,
                lontongQty: totals.lontongQty + unitLontong * addon.qty,
            };
        },
        { sateQty: 0, lontongQty: 0 }
    );
}

/**
 * Mengembalikan jumlah sate & lontong satuan dasar (di luar kontribusi paket/bundel).
 */
export function getOrderBaseQuantities(
    order: OrderWithQuantities,
    menuItems: MenuItem[]
): OrderQuantityTotals {
    const bundles = getOrderBundleTotals(order, menuItems);
    return {
        sateQty: Math.max(0, (order.sateQty || 0) - bundles.sateQty),
        lontongQty: Math.max(0, (order.lontongQty || 0) - bundles.lontongQty),
    };
}

/**
 * Mengonversi isi keranjang `onsiteCart` menjadi base quantities, daftar addons,
 * serta akumulasi total tusuk sate dan lontong yang siap disimpan ke objek Order.
 */
export function buildOrderItemsFromCart(
    cart: OrderCart,
    menuItems: MenuItem[]
): {
    addons: Order['addons'];
    sateQty: number;
    lontongQty: number;
} {
    const baseSateQty = cart['MNU-01'] ?? 0;
    const baseLontongQty = cart['MNU-02'] ?? 0;
    const addons: Order['addons'] = [];

    Object.entries(cart).forEach(([menuId, qty]) => {
        if (menuId !== 'MNU-01' && menuId !== 'MNU-02' && qty > 0) {
            const menu = menuItems.find((m) => m.id === menuId);
            if (menu) {
                addons.push({
                    menuId: menu.id,
                    name: menu.name,
                    price: menu.price,
                    qty,
                    sateQty: menu.sateQty ?? 0,
                    lontongQty: menu.lontongQty ?? 0,
                });
            }
        }
    });

    const bundles = getOrderBundleTotals({ addons }, menuItems);
    return {
        addons,
        sateQty: baseSateQty + bundles.sateQty,
        lontongQty: baseLontongQty + bundles.lontongQty,
    };
}

/**
 * Mengubah sebuah Order menjadi isi `OrderCart` saat mode Tambah/Revisi Item dibuka.
 */
export function buildCartFromOrder(
    order: OrderRecord,
    menuItems: MenuItem[]
): OrderCart {
    const cart: OrderCart = {};
    const base = getOrderBaseQuantities(order, menuItems);
    if (base.sateQty > 0) cart['MNU-01'] = base.sateQty;
    if (base.lontongQty > 0) cart['MNU-02'] = base.lontongQty;
    (order.addons ?? []).forEach((addon) => {
        cart[addon.menuId] = addon.qty;
    });
    return cart;
}

/**
 * Ringkasan teks satu baris rincian item pesanan.
 */
export function getOrderItemsSummary(
    order: OrderWithQuantities,
    menuItems: MenuItem[]
): string {
    const base = getOrderBaseQuantities(order, menuItems);
    const items: string[] = [];

    if (base.sateQty > 0) items.push(`${base.sateQty} Tusuk Sate Ayam`);
    if (base.lontongQty > 0) items.push(`${base.lontongQty} Lontong`);
    (order.addons ?? []).forEach((addon) => {
        items.push(`${addon.qty}x ${addon.name}`);
    });

    return items.length > 0 ? items.join(' • ') : 'Tidak ada rincian item';
}

/**
 * Menghitung total tagihan akhir satu pesanan.
 */
export function calculateOrderTotal(
    order: OrderRecord | PrintableOrder,
    menuItems: MenuItem[]
): number {
    const base = getOrderBaseQuantities(order, menuItems);
    const sateSum = base.sateQty * getSatePrice(menuItems);
    const lontongSum = base.lontongQty * getLontongPrice(menuItems);
    const addonsSum = (order.addons ?? []).reduce(
        (acc, addon) => acc + addon.qty * addon.price,
        0
    );
    return sateSum + lontongSum + addonsSum;
}

/**
 * Mengakumulasi metrik KPI untuk Dashboard Antrean & badge sub-header.
 */
export function getQueueProductionSummary(
    orders: Order[],
    menuItems: MenuItem[]
): QueueProductionSummary {
    const activeOrders = orders.filter(
        (o) => o.status === 'PENDING' || o.status === 'DIPROSES'
    );
    const validOrders = orders.filter((o) => o.status !== 'DIBATALKAN');

    return {
        activeOrderCount: activeOrders.length,
        totalSate: activeOrders.reduce((sum, o) => sum + o.sateQty, 0),
        totalLontong: activeOrders.reduce((sum, o) => sum + o.lontongQty, 0),
        totalAddons: activeOrders.reduce(
            (sum, o) => sum + (o.addons ?? []).reduce((a, x) => a + x.qty, 0),
            0
        ),
        paidRevenue: validOrders
            .filter((o) => o.paymentStatus === 'LUNAS')
            .reduce((sum, o) => sum + calculateOrderTotal(o, menuItems), 0),
        unpaidCount: validOrders.filter((o) => o.paymentStatus !== 'LUNAS').length,
    };
}

/**
 * Filter & urutkan antrean berdasarkan kanal, pencarian teks, dan jam pengambilan.
 */
export function filterAndSortQueueOrders(
    orders: Order[],
    sourceFilter: OrderSourceFilter,
    searchQuery: string
): Order[] {
    const query = searchQuery.toLowerCase().trim();
    return orders
        .filter((o) => {
            const matchSrc = sourceFilter === 'ALL' || o.source === sourceFilter;
            const matchSearch =
                !query ||
                o.customerName.toLowerCase().includes(query) ||
                o.id.toLowerCase().includes(query);
            return matchSrc && matchSearch;
        })
        .sort((a, b) => a.pickupTime.localeCompare(b.pickupTime));
}

/**
 * Menghitung badge jumlah pesanan per tab status filter.
 */
export function getOrderStatusCounts(orders: Order[]): OrderStatusCounts {
    return {
        ALL: orders.length,
        PENDING: orders.filter((o) => o.status === 'PENDING').length,
        DIPROSES: orders.filter((o) => o.status === 'DIPROSES').length,
        SELESAI: orders.filter((o) => o.status === 'SELESAI').length,
        DIBATALKAN: orders.filter((o) => o.status === 'DIBATALKAN').length,
    };
}

/**
 * Mengambil daftar pesanan pemilik sesuai periode Harian / Mingguan / Bulanan.
 */
export function getOrdersByOwnerPeriod(
    period: OwnerPeriod,
    orders: Order[],
    historicalOrders: HistoricalOrder[]
): OwnerPeriodData {
    const todayOrders: OrderRecord[] = orders.map((o) => ({
        ...o,
        date: o.date || DEMO_REFERENCE_DATE,
    }));

    if (period === 'DAILY') {
        return {
            label: `Hari Ini • ${DEMO_REFERENCE_DATE_LABEL}`,
            subtitle: `Menampilkan seluruh transaksi pada periode Harian (${DEMO_REFERENCE_DATE_LABEL}).`,
            list: todayOrders,
        };
    }

    if (period === 'WEEKLY') {
        const weekHist = historicalOrders.filter(
            (o) => o.date >= DEMO_WEEK_START_DATE
        );
        return {
            label: 'Minggu Ini • 13 – 19 Nov 2026',
            subtitle: 'Rekap transaksi 7 hari terakhir (13 – 19 Nov 2026).',
            list: [...todayOrders, ...weekHist],
        };
    }

    return {
        label: 'Bulan Ini • November 2026',
        subtitle: 'Rekap transaksi akumulatif bulan November 2026.',
        list: [...todayOrders, ...historicalOrders],
    };
}

/**
 * Kalkulasi kartu KPI ringkasan pemilik.
 */
export function getOwnerSummaryMetrics(
    periodOrders: OrderRecord[],
    menuItems: MenuItem[]
): OwnerSummaryMetrics {
    const validOrders = periodOrders.filter((o) => o.status !== 'DIBATALKAN');
    const paidOrders = validOrders.filter((o) => o.paymentStatus === 'LUNAS');
    const unpaidOrders = validOrders.filter((o) => o.paymentStatus !== 'LUNAS');

    const paidRevenue = paidOrders.reduce(
        (sum, o) => sum + calculateOrderTotal(o, menuItems),
        0
    );
    const unpaidRevenue = unpaidOrders.reduce(
        (sum, o) => sum + calculateOrderTotal(o, menuItems),
        0
    );

    return {
        paidRevenue,
        unpaidRevenue,
        totalSate: validOrders.reduce((sum, o) => sum + o.sateQty, 0),
        totalLontong: validOrders.reduce((sum, o) => sum + o.lontongQty, 0),
        totalAddons: validOrders.reduce(
            (sum, o) => sum + (o.addons ?? []).reduce((a, x) => a + x.qty, 0),
            0
        ),
        validTxCount: validOrders.length,
        waCount: validOrders.filter((o) => o.source === 'WA_AI').length,
        onsiteCount: validOrders.filter((o) => o.source === 'ON_SITE').length,
        avgOrderValue:
            validOrders.length > 0
                ? Math.round((paidRevenue + unpaidRevenue) / validOrders.length)
                : 0,
        revisionCount: periodOrders.reduce(
            (sum, o) => sum + (o.revisionCount || 0),
            0
        ),
        cancelCount: periodOrders.filter((o) => o.status === 'DIBATALKAN').length,
    };
}

/**
 * Membangun bucket grafik batang tren pendapatan, sate, dan lontong sesuai periode aktif.
 */
export function buildOwnerTrendBuckets(
    period: OwnerPeriod,
    validOrders: OrderRecord[],
    menuItems: MenuItem[]
): TrendBucket[] {
    const sumBucket = (label: string, matched: OrderRecord[]): TrendBucket => ({
        label,
        rev: matched.reduce((s, o) => s + calculateOrderTotal(o, menuItems), 0),
        sate: matched.reduce((s, o) => s + o.sateQty, 0),
        lontong: matched.reduce((s, o) => s + o.lontongQty, 0),
    });

    if (period === 'DAILY') {
        return DAILY_TREND_SLOTS.map((slot) => {
            const matched = validOrders.filter(
                (o) => o.pickupTime >= slot.min && o.pickupTime <= slot.max
            );
            return sumBucket(slot.label, matched);
        });
    }

    if (period === 'WEEKLY') {
        return WEEKLY_TREND_DAYS.map((day) => {
            const matched = validOrders.filter((o) => o.date === day.date);
            return sumBucket(day.label, matched);
        });
    }

    return MONTHLY_TREND_WEEKS.map((week) => {
        const matched = validOrders.filter(
            (o) => o.date >= week.min && o.date <= week.max
        );
        return sumBucket(week.label, matched);
    });
}

/**
 * Proporsi pendapatan WA Pre-Order vs On-Site untuk donut chart.
 */
export function calculateChannelRevenueBreakdown(
    validOrders: OrderRecord[],
    menuItems: MenuItem[]
): ChannelRevenueBreakdown {
    const waRev = validOrders
        .filter((o) => o.source === 'WA_AI')
        .reduce((sum, o) => sum + calculateOrderTotal(o, menuItems), 0);
    const onsiteRev = validOrders
        .filter((o) => o.source === 'ON_SITE')
        .reduce((sum, o) => sum + calculateOrderTotal(o, menuItems), 0);
    const combined = waRev + onsiteRev;
    const totalSafe = Math.max(1, combined);
    const waPct = Math.round((waRev / totalSafe) * 100);

    return {
        waRev,
        onsiteRev,
        waPct,
        onsitePct: combined > 0 ? 100 - waPct : 0,
    };
}

/**
 * Komposisi metode pembayaran lunas (TUNAI, QRIS, TRANSFER).
 */
export function calculatePaymentMethodBreakdown(
    validOrders: OrderRecord[],
    menuItems: MenuItem[]
): PercentageBarItem[] {
    const methods: SettledPaymentMethod[] = ['TUNAI', 'QRIS', 'TRANSFER'];
    const paidOrders = validOrders.filter((o) => o.paymentStatus === 'LUNAS');
    const totalPaidAmt = Math.max(
        1,
        paidOrders.reduce((s, o) => s + calculateOrderTotal(o, menuItems), 0)
    );

    return methods.map((method) => {
        const amount = paidOrders
            .filter((o) => o.paymentMethod === method)
            .reduce((s, o) => s + calculateOrderTotal(o, menuItems), 0);
        return {
            label: method,
            amount,
            percentage:
                paidOrders.length > 0 ? Math.round((amount / totalPaidAmt) * 100) : 0,
        };
    });
}

/**
 * Proporsi pendapatan per kategori menu.
 */
export function calculateCategoryRevenueMix(
    validOrders: OrderRecord[],
    categories: Category[],
    menuItems: MenuItem[]
): PercentageBarItem[] {
    const catTotals: Record<string, number> = {};
    categories.forEach((cat) => {
        catTotals[cat.name] = 0;
    });

    const sateCat =
        menuItems.find((m) => m.id === 'MNU-01')?.category ?? 'Makanan Utama';
    const lontongCat =
        menuItems.find((m) => m.id === 'MNU-02')?.category ?? 'Pelengkap';
    const satePrice = getSatePrice(menuItems);
    const lontongPrice = getLontongPrice(menuItems);

    validOrders.forEach((order) => {
        const base = getOrderBaseQuantities(order, menuItems);
        catTotals[sateCat] = (catTotals[sateCat] ?? 0) + base.sateQty * satePrice;
        catTotals[lontongCat] =
            (catTotals[lontongCat] ?? 0) + base.lontongQty * lontongPrice;

        (order.addons ?? []).forEach((addon) => {
            const menuObj = menuItems.find((m) => m.id === addon.menuId);
            const catName = menuObj?.category ?? 'Snack';
            catTotals[catName] = (catTotals[catName] ?? 0) + addon.qty * addon.price;
        });
    });

    const grandTotal = Math.max(
        1,
        Object.values(catTotals).reduce((sum, val) => sum + val, 0)
    );

    return Object.entries(catTotals).map(([label, amount]) => ({
        label,
        amount,
        percentage: Math.round((amount / grandTotal) * 100),
    }));
}

/**
 * Generator ID pesanan baru mengikuti pola prototipe (`ORD-${105 + orders.length}`).
 */
export function generateNextOrderId(currentOrdersCount: number): string {
    return `ORD-${105 + currentOrdersCount}`;
}

/**
 * Generator ID menu baru mengikuti pola prototipe (`MNU-XX` dengan padding 2 digit).
 */
export function generateNextMenuId(menuItems: MenuItem[]): string {
    const maxNumber = menuItems.reduce(
        (highest, item) =>
            Math.max(highest, Number(item.id.replace('MNU-', '')) || 0),
        0
    );
    return `MNU-${String(maxNumber + 1).padStart(2, '0')}`;
}

/**
 * Generator ID kategori baru mengikuti pola prototipe (`CAT-0X`).
 */
export function generateNextCategoryId(currentCategoriesCount: number): string {
    return `CAT-0${currentCategoriesCount + 1}`;
}