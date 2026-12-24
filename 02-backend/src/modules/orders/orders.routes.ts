import { Router, type Response } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import { z } from "zod";
import { getDb } from "../../db/database";
import type { Order, OrderAddon } from "../../types";
import { AppError, formatHHmm, todayYYYYMMDD } from "../../utils/errors";

export const ordersRouter = Router();

interface OrderRow {
  id: string;
  date: string;
  customer_name: string;
  phone: string;
  source: Order["source"];
  pickup_time: string;
  delivery_type: Order["deliveryType"];
  delivery_address: string;
  sate_qty: number;
  lontong_qty: number;
  notes: string;
  status: Order["status"];
  payment_status: Order["paymentStatus"];
  payment_method: Order["paymentMethod"];
  revision_count: number;
  updated_at: string;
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

function hydrateOrders(rows: OrderRow[]): Order[] {
  if (rows.length === 0) return [];
  const db = getDb();
  const placeholders = rows.map(() => "?").join(",");
  const ids = rows.map((r) => r.id);

  const addonRows = db
    .query<AddonRow, string[]>(
      `SELECT order_id, menu_id, name, price, qty, sate_qty, lontong_qty
       FROM order_addons WHERE order_id IN (${placeholders}) ORDER BY id ASC`,
    )
    .all(...ids);

  const addonsByOrder = new Map<string, OrderAddon[]>();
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

  return rows.map((r) => ({
    id: r.id,
    date: r.date,
    customerName: r.customer_name,
    phone: r.phone,
    source: r.source,
    pickupTime: r.pickup_time,
    deliveryType: r.delivery_type,
    deliveryAddress: r.delivery_address,
    sateQty: r.sate_qty,
    lontongQty: r.lontong_qty,
    addons: addonsByOrder.get(r.id) ?? [],
    notes: r.notes,
    status: r.status,
    paymentStatus: r.payment_status,
    paymentMethod: r.payment_method,
    revisionCount: r.revision_count,
    updatedAt: r.updated_at,
  }));
}

function getOrderByIdOrThrow(id: string): Order {
  const row = getDb()
    .query<OrderRow, [string]>("SELECT * FROM orders WHERE id = ?")
    .get(id);
  if (!row) {
    throw new AppError(`Pesanan ${id} tidak ditemukan`, 404, "ORDER_NOT_FOUND");
  }
  return hydrateOrders([row])[0]!;
}

const addonSchema = z.object({
  menuId: z.string().min(1),
  name: z.string().min(1),
  price: z.number().int().min(0),
  qty: z.number().int().min(1),
  sateQty: z.number().int().min(0).optional(),
  lontongQty: z.number().int().min(0).optional(),
});

const createOrderSchema = z.object({
  date: z.string().optional(),
  customerName: z.string().min(1, "Nama pelanggan wajib diisi"),
  phone: z.string().default("-"),
  source: z.enum(["WA_AI", "ON_SITE"]).default("ON_SITE"),
  pickupTime: z.string().default("17:30"),
  deliveryType: z.enum(["AMBIL", "KIRIM"]).default("AMBIL"),
  deliveryAddress: z.string().default(""),
  sateQty: z.number().int().min(0).default(0),
  lontongQty: z.number().int().min(0).default(0),
  addons: z.array(addonSchema).default([]),
  notes: z.string().default(""),
  status: z
    .enum(["PENDING", "DIPROSES", "SELESAI", "DIBATALKAN"])
    .default("PENDING"),
  paymentStatus: z.enum(["BELUM_LUNAS", "LUNAS"]).default("BELUM_LUNAS"),
  paymentMethod: z.enum(["-", "TUNAI", "QRIS", "TRANSFER"]).default("-"),
});

const reviseOrderSchema = z.object({
  customerName: z.string().min(1).optional(),
  phone: z.string().optional(),
  pickupTime: z.string().optional(),
  deliveryType: z.enum(["AMBIL", "KIRIM"]).optional(),
  deliveryAddress: z.string().optional(),
  sateQty: z.number().int().min(0).optional(),
  lontongQty: z.number().int().min(0).optional(),
  addons: z.array(addonSchema).optional(),
  notes: z.string().optional(),
});

const statusSchema = z.object({
  status: z.enum(["PENDING", "DIPROSES", "SELESAI", "DIBATALKAN"]),
});

const paySchema = z.object({
  paymentMethod: z.enum(["TUNAI", "QRIS", "TRANSFER"]),
  amountPaid: z.number().int().min(0).optional(),
  change: z.number().int().min(0).optional(),
});

function generateOrderId(): string {
  const rows = getDb()
    .query<{ id: string }, []>("SELECT id FROM orders WHERE id LIKE 'ORD-%'")
    .all();
  let maxNum = 100;
  for (const r of rows) {
    const num = Number.parseInt(r.id.replace("ORD-", ""), 10);
    if (!Number.isNaN(num) && num > maxNum) maxNum = num;
  }
  return `ORD-${maxNum + 1}`;
}

function replaceOrderAddons(orderId: string, addons: OrderAddon[]) {
  const db = getDb();
  db.prepare("DELETE FROM order_addons WHERE order_id = ?").run(orderId);
  if (addons.length === 0) return;

  const insertAddon = db.prepare(
    `INSERT INTO order_addons (order_id, menu_id, name, price, qty, sate_qty, lontong_qty)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
  );
  for (const item of addons) {
    insertAddon.run(
      orderId,
      item.menuId,
      item.name,
      item.price,
      item.qty,
      item.sateQty ?? 0,
      item.lontongQty ?? 0,
    );
  }
}

ordersRouter.get("/", authenticate, authorize("PEMILIK", "KASIR", "DAPUR"), (req, res: Response, next) => {
  try {
    const { status, source, search } = req.query;
    const conditions: string[] = [];
    const params: string[] = [];

    if (typeof status === "string" && status && status !== "ALL") {
      conditions.push("status = ?");
      params.push(status);
    }

    if (typeof source === "string" && source && source !== "ALL") {
      conditions.push("source = ?");
      params.push(source);
    }

    if (typeof search === "string" && search.trim()) {
      const q = `%${search.trim().toLowerCase()}%`;
      conditions.push("(LOWER(customer_name) LIKE ? OR LOWER(id) LIKE ?)");
      params.push(q, q);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const rows = getDb()
      .query<OrderRow, string[]>(
        `SELECT * FROM orders ${where} ORDER BY date DESC, pickup_time ASC, id DESC`,
      )
      .all(...params);

    res.json(hydrateOrders(rows));
  } catch (err) {
    next(err);
  }
});

ordersRouter.post("/", authenticate, authorize("PEMILIK", "KASIR"), (req, res: Response, next) => {
  try {
    const body = createOrderSchema.parse(req.body);
    const db = getDb();
    const id = generateOrderId();
    const date = body.date ?? todayYYYYMMDD();
    const updatedAt = formatHHmm();
    const createdAt = new Date().toISOString();

    const tx = db.transaction(() => {
      db.prepare(
        `INSERT INTO orders (
          id, date, customer_name, phone, source, pickup_time, delivery_type,
          delivery_address, sate_qty, lontong_qty, notes, status,
          payment_status, payment_method, revision_count, updated_at, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`,
      ).run(
        id,
        date,
        body.customerName.trim(),
        body.phone,
        body.source,
        body.pickupTime,
        body.deliveryType,
        body.deliveryAddress,
        body.sateQty,
        body.lontongQty,
        body.notes,
        body.status,
        body.paymentStatus,
        body.paymentMethod,
        updatedAt,
        createdAt,
      );

      replaceOrderAddons(id, body.addons);
    });
    tx();

    res.status(201).json(getOrderByIdOrThrow(id));
  } catch (err) {
    next(err);
  }
});

ordersRouter.patch("/:id", authenticate, authorize("PEMILIK", "KASIR"), (req, res: Response, next) => {
  try {
    const { id } = req.params;
    const body = reviseOrderSchema.parse(req.body);
    const existing = getOrderByIdOrThrow(id);
    const db = getDb();
    const updatedAt = formatHHmm();

    const tx = db.transaction(() => {
      db.prepare(
        `UPDATE orders
         SET customer_name = ?, phone = ?, pickup_time = ?, delivery_type = ?,
             delivery_address = ?, sate_qty = ?, lontong_qty = ?, notes = ?,
             revision_count = revision_count + 1, updated_at = ?
         WHERE id = ?`,
      ).run(
        body.customerName?.trim() ?? existing.customerName,
        body.phone ?? existing.phone,
        body.pickupTime ?? existing.pickupTime,
        body.deliveryType ?? existing.deliveryType,
        body.deliveryAddress ?? existing.deliveryAddress,
        body.sateQty ?? existing.sateQty,
        body.lontongQty ?? existing.lontongQty,
        body.notes ?? existing.notes,
        updatedAt,
        id,
      );

      if (body.addons !== undefined) {
        replaceOrderAddons(id, body.addons);
      }
    });
    tx();

    res.json(getOrderByIdOrThrow(id));
  } catch (err) {
    next(err);
  }
});

ordersRouter.patch("/:id/status", authenticate, authorize("PEMILIK", "KASIR", "DAPUR"), (req, res: Response, next) => {
  try {
    const { id } = req.params;
    const body = statusSchema.parse(req.body);
    getOrderByIdOrThrow(id);

    getDb()
      .prepare("UPDATE orders SET status = ?, updated_at = ? WHERE id = ?")
      .run(body.status, formatHHmm(), id);

    res.json(getOrderByIdOrThrow(id));
  } catch (err) {
    next(err);
  }
});

ordersRouter.patch("/:id/pay", authenticate, authorize("PEMILIK", "KASIR"), (req, res: Response, next) => {
  try {
    const { id } = req.params;
    const body = paySchema.parse(req.body);
    getOrderByIdOrThrow(id);

    getDb()
      .prepare(
        `UPDATE orders
         SET payment_status = 'LUNAS', payment_method = ?, amount_paid = ?, change_amount = ?, updated_at = ?
         WHERE id = ?`,
      )
      .run(
        body.paymentMethod,
        body.amountPaid ?? null,
        body.change ?? null,
        formatHHmm(),
        id,
      );

    res.json(getOrderByIdOrThrow(id));
  } catch (err) {
    next(err);
  }
});

ordersRouter.delete("/:id", authenticate, authorize("PEMILIK", "KASIR"), (req, res: Response, next) => {
  try {
    const { id } = req.params;
    const result = getDb().prepare("DELETE FROM orders WHERE id = ?").run(id);
    if (result.changes === 0) {
      throw new AppError(`Pesanan ${id} tidak ditemukan`, 404, "ORDER_NOT_FOUND");
    }
    res.json({ message: "Pesanan berhasil dihapus" });
  } catch (err) {
    next(err);
  }
});
