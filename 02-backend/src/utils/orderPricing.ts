import type { Order } from "../types";

export const DEFAULT_SATE_UNIT_PRICE = 2500;
export const DEFAULT_LONTONG_UNIT_PRICE = 3000;

/**
 * Menghitung total tagihan pesanan (Rupiah) dari jumlah tusuk sate,
 * lontong, dan daftar addons (sesuai logika `oderCalculations.ts` di frontend).
 */
export function calculateOrderTotal(
  order: Pick<Order, "sateQty" | "lontongQty" | "addons">,
): number {
  const addonsTotal = order.addons.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const addonSate = order.addons.reduce(
    (sum, item) => sum + (item.sateQty ?? 0) * item.qty,
    0,
  );
  const addonLontong = order.addons.reduce(
    (sum, item) => sum + (item.lontongQty ?? 0) * item.qty,
    0,
  );

  // Jika sateQty/lontongQty sudah mencakup isi paket bundel, kurangi dulu agar tidak double-count
  const looseSate = Math.max(0, order.sateQty - addonSate);
  const looseLontong = Math.max(0, order.lontongQty - addonLontong);

  return (
    looseSate * DEFAULT_SATE_UNIT_PRICE +
    looseLontong * DEFAULT_LONTONG_UNIT_PRICE +
    addonsTotal
  );
}
