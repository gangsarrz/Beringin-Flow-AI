import { Router, type Response } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import { z } from "zod";
import { getDb } from "../../db/database";
import type { Order, OrderAddon, OwnerPeriod } from "../../types";
import { todayYYYYMMDD } from "../../utils/errors";
import { calculateOrderTotal } from "../../utils/orderPricing";

export const ownerRouter = Router();

const periodQuerySchema = z.object({
  period: z.enum(["DAILY", "WEEKLY", "MONTHLY"]).default("DAILY"),
});

interface OrderRow {
  id: string;
  date: string;
  source: Order["source"];
  pickup_time: string;
  sate_qty: number;
  lontong_qty: number;
  status: Order["status"];
  payment_status: Order["paymentStatus"];
  revision_count: number;
}

interface AddonRow {
  order_id: string;
  menu_id: string;
  name: string;
  price: number;
  qty: number;
  sate_qty: number | null;
  lontong_qty: number | null;
}

function getPeriodCutoffDate(period: OwnerPeriod): string {
  const now = new Date();
  if (period === "DAILY") {
    return todayYYYYMMDD(now);
  }
  const days = period === "WEEKLY" ? 6 : 29;
  const cutoff = new Date(now);
  cutoff.setDate(now.getDate() - days);
  return todayYYYYMMDD(cutoff);
}

ownerRouter.get("/summary", authenticate, authorize("PEMILIK", "KASIR"), (req, res: Response, next) => {
  try {
    const { period } = periodQuerySchema.parse(req.query);
    const cutoff = getPeriodCutoffDate(period);
    const db = getDb();

    const rows = db
      .query<OrderRow, [string]>(
        `SELECT id, date, source, pickup_time, sate_qty, lontong_qty, status, payment_status, revision_count
         FROM orders WHERE date >= ? ORDER BY date ASC, pickup_time ASC`,
      )
      .all(cutoff);

    const addonsByOrder = new Map<string, OrderAddon[]>();
    if (rows.length > 0) {
      const placeholders = rows.map(() => "?").join(",");
      const addonRows = db
        .query<AddonRow, string[]>(
          `SELECT order_id, menu_id, name, price, qty, sate_qty, lontong_qty
           FROM order_addons WHERE order_id IN (${placeholders})`,
        )
        .all(...rows.map((r) => r.id));

      for (const a of addonRows) {
        const list = addonsByOrder.get(a.order_id) ?? [];
        list.push({
          menuId: a.menu_id,
          name: a.name,
          price: a.price,
          qty: a.qty,
          ...(a.sate_qty ? { sateQty: a.sate_qty } : {}),
          ...(a.lontong_qty ? { lontongQty: a.lontong_qty } : {}),
        });
        addonsByOrder.set(a.order_id, list);
      }
    }

    let paidRevenue = 0;
    let unpaidRevenue = 0;
    let totalSate = 0;
    let totalLontong = 0;
    let totalAddons = 0;
    let validTxCount = 0;
    let waCount = 0;
    let onsiteCount = 0;
    let revisionCount = 0;
    let cancelCount = 0;
    let waRev = 0;
    let onsiteRev = 0;

    const trendMap = new Map<
      string,
      { label: string; rev: number; sate: number; lontong: number }
    >();

    for (const r of rows) {
      if (r.status === "DIBATALKAN") {
        cancelCount += 1;
        continue;
      }

      const addons = addonsByOrder.get(r.id) ?? [];
      const orderTotal = calculateOrderTotal({
        sateQty: r.sate_qty,
        lontongQty: r.lontong_qty,
        addons,
      });

      validTxCount += 1;
      totalSate += r.sate_qty;
      totalLontong += r.lontong_qty;
      totalAddons += addons.reduce((s, item) => s + item.qty, 0);
      revisionCount += r.revision_count;

      if (r.payment_status === "LUNAS") {
        paidRevenue += orderTotal;
      } else {
        unpaidRevenue += orderTotal;
      }

      if (r.source === "WA_AI") {
        waCount += 1;
        waRev += orderTotal;
      } else {
        onsiteCount += 1;
        onsiteRev += orderTotal;
      }

      const bucketKey =
        period === "DAILY" ? `${r.pickup_time.slice(0, 2)}:00` : r.date;
      const bucket = trendMap.get(bucketKey) ?? {
        label: bucketKey,
        rev: 0,
        sate: 0,
        lontong: 0,
      };
      bucket.rev += orderTotal;
      bucket.sate += r.sate_qty;
      bucket.lontong += r.lontong_qty;
      trendMap.set(bucketKey, bucket);
    }

    const totalRevenue = paidRevenue + unpaidRevenue;
    const avgOrderValue =
      validTxCount > 0 ? Math.round(totalRevenue / validTxCount) : 0;
    const waPct = totalRevenue > 0 ? Math.round((waRev / totalRevenue) * 100) : 0;
    const onsitePct = totalRevenue > 0 ? 100 - waPct : 0;

    const trend = Array.from(trendMap.values());
    const peakBucket = trend.reduce<(typeof trend)[number] | null>(
      (best, cur) => (!best || cur.sate > best.sate ? cur : best),
      null,
    );

    const insights = [
      {
        title: "Puncak Produksi",
        description: peakBucket
          ? `Volume tertinggi pada ${peakBucket.label} (${peakBucket.sate} tusuk sate).`
          : "Belum ada data transaksi pada periode ini.",
      },
      {
        title: "Kanal Dominan",
        description:
          waRev >= onsiteRev
            ? `Pre-order WhatsApp menyumbang ${waPct}% dari total omzet.`
            : `Transaksi On-Site menyumbang ${onsitePct}% dari total omzet.`,
      },
    ];

    res.json({
      stats: {
        paidRevenue,
        unpaidRevenue,
        totalSate,
        totalLontong,
        totalAddons,
        validTxCount,
        waCount,
        onsiteCount,
        avgOrderValue,
        revisionCount,
        cancelCount,
      },
      trend,
      proportion: {
        waRev,
        onsiteRev,
        waPct,
        onsitePct,
      },
      insights,
    });
  } catch (err) {
    next(err);
  }
});
