import type { MenuItem, Order } from "@/shared/types/order";

export function getSatePrice(menuItems: MenuItem[]): number {
    const item = menuItems.find((m) => m.id === "MNU-01");
    return item ? item.price : 2500;
}

export function getLontongPrice(menuItems: MenuItem[]): number {
    const item = menuItems.find((m) => m.id === "MNU-02");
    return item ? item.price : 3000;
}

export function getOrderBundleTotals(
    order: Pick<Order, "addons">,
    menuItems: MenuItem[]
): { sateQty: number; lontongQty: number } {
    return (order.addons || []).reduce(
        (totals, addon) => {
            const refMenu = menuItems.find((m) => m.id === addon.menuId);
            const unitSate = addon.sateQty ?? refMenu?.sateQty ?? 0;
            const unitLontong = addon.lontongQty ?? refMenu?.lontongQty ?? 0;

            return {
                sateQty: totals.sateQty + unitSate * addon.qty,
                lontongQty: totals.lontongQty + unitLontong * addon.qty,
            };
        },
        { sateQty: 0, lontongQty: 0 }
    );
}

export function getOrderBaseQuantities(
    order: Pick<Order, "sateQty" | "lontongQty" | "addons">,
    menuItems: MenuItem[]
): { sateQty: number; lontongQty: number } {
    const bundles = getOrderBundleTotals(order, menuItems);
    return {
        sateQty: Math.max(0, (order.sateQty || 0) - bundles.sateQty),
        lontongQty: Math.max(0, (order.lontongQty || 0) - bundles.lontongQty),
    };
}

export function getOrderItemsSummary(
    order: Pick<Order, "sateQty" | "lontongQty" | "addons">,
    menuItems: MenuItem[]
): string {
    const base = getOrderBaseQuantities(order, menuItems);
    const items: string[] = [];

    if (base.sateQty) items.push(`${base.sateQty} Tusuk Sate Ayam`);
    if (base.lontongQty) items.push(`${base.lontongQty} Lontong`);
    (order.addons || []).forEach((addon) => {
        items.push(`${addon.qty}x ${addon.name}`);
    });

    return items.length ? items.join(" • ") : "Tidak ada rincian item";
}

export function calculateOrderTotal(
    order: Pick<Order, "sateQty" | "lontongQty" | "addons">,
    menuItems: MenuItem[]
): number {
    const base = getOrderBaseQuantities(order, menuItems);
    const sateSum = base.sateQty * getSatePrice(menuItems);
    const lontongSum = base.lontongQty * getLontongPrice(menuItems);
    const addonsSum = (order.addons || []).reduce(
        (acc, addon) => acc + addon.qty * addon.price,
        0
    );
    return sateSum + lontongSum + addonsSum;
}