import { Router, type Response } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import { z } from "zod";
import { getDb } from "../../db/database";
import type { MenuItem } from "../../types";
import { AppError } from "../../utils/errors";

export const menusRouter = Router();

interface MenuRow {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  step: number;
  available: number;
  image: string | null;
  internal: number;
  sate_qty: number | null;
  lontong_qty: number | null;
}

function mapMenuRow(row: MenuRow): MenuItem {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price,
    unit: row.unit,
    step: row.step,
    available: Boolean(row.available),
    ...(row.image ? { image: row.image } : {}),
    ...(row.internal ? { internal: true } : {}),
    ...(row.sate_qty ? { sateQty: row.sate_qty } : {}),
    ...(row.lontong_qty ? { lontongQty: row.lontong_qty } : {}),
  };
}

const menuSchema = z.object({
  name: z.string().min(1, "Nama menu wajib diisi"),
  category: z.string().min(1, "Kategori wajib diisi"),
  price: z.number().int().min(0, "Harga tidak boleh negatif"),
  unit: z.string().min(1).default("porsi"),
  step: z.number().int().min(1).default(1),
  available: z.boolean().default(true),
  image: z.string().optional(),
  sateQty: z.number().int().min(0).optional(),
  lontongQty: z.number().int().min(0).optional(),
});

const availabilitySchema = z
  .object({
    isAvailable: z.boolean().optional(),
    available: z.boolean().optional(),
  })
  .refine(
    (d) => d.isAvailable !== undefined || d.available !== undefined,
    { message: "Field isAvailable atau available wajib diisi" },
  );

function generateMenuId(): string {
  const rows = getDb()
    .query<{ id: string }, []>("SELECT id FROM menus WHERE id LIKE 'MNU-%'")
    .all();
  let maxNum = 16;
  for (const r of rows) {
    const num = Number.parseInt(r.id.replace("MNU-", ""), 10);
    if (!Number.isNaN(num) && num > maxNum) maxNum = num;
  }
  return `MNU-${String(maxNum + 1).padStart(2, "0")}`;
}

menusRouter.get("/", authenticate, authorize("PEMILIK", "KASIR", "DAPUR"), (req, res: Response, next) => {
  try {
    const { category, categoryId, available } = req.query;
    const conditions: string[] = [];
    const params: Array<string | number> = [];

    const catFilter =
      typeof category === "string" && category.trim()
        ? category.trim()
        : typeof categoryId === "string" && categoryId.trim()
          ? categoryId.trim()
          : null;

    if (catFilter && catFilter !== "ALL") {
      conditions.push("category = ?");
      params.push(catFilter);
    }

    if (available === "true" || available === "false") {
      conditions.push("available = ?");
      params.push(available === "true" ? 1 : 0);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const rows = getDb()
      .query<MenuRow, Array<string | number>>(
        `SELECT id, name, category, price, unit, step, available, image, internal, sate_qty, lontong_qty
         FROM menus ${where} ORDER BY id ASC`,
      )
      .all(...params);

    res.json(rows.map(mapMenuRow));
  } catch (err) {
    next(err);
  }
});

menusRouter.post("/", authenticate, authorize("PEMILIK", "KASIR"), (req, res: Response, next) => {
  try {
    const body = menuSchema.parse(req.body);
    const id = generateMenuId();
    const now = new Date().toISOString();

    getDb()
      .prepare(
        `INSERT INTO menus (id, name, category, price, unit, step, available, image, internal, sate_qty, lontong_qty, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?)`,
      )
      .run(
        id,
        body.name.trim(),
        body.category.trim(),
        body.price,
        body.unit.trim(),
        body.step,
        body.available ? 1 : 0,
        body.image ?? null,
        body.sateQty ?? 0,
        body.lontongQty ?? 0,
        now,
        now,
      );

    const created = getDb()
      .query<MenuRow, [string]>("SELECT * FROM menus WHERE id = ?")
      .get(id)!;

    res.status(201).json(mapMenuRow(created));
  } catch (err) {
    next(err);
  }
});

menusRouter.put("/:id", authenticate, authorize("PEMILIK", "KASIR"), (req, res: Response, next) => {
  try {
    const { id } = req.params;
    const body = menuSchema.parse(req.body);
    const db = getDb();

    const existing = db
      .query<MenuRow, [string]>("SELECT * FROM menus WHERE id = ?")
      .get(id);
    if (!existing) {
      throw new AppError(`Menu ${id} tidak ditemukan`, 404, "MENU_NOT_FOUND");
    }

    db.prepare(
      `UPDATE menus
       SET name = ?, category = ?, price = ?, unit = ?, step = ?, available = ?, image = ?, sate_qty = ?, lontong_qty = ?, updated_at = ?
       WHERE id = ?`,
    ).run(
      body.name.trim(),
      body.category.trim(),
      body.price,
      body.unit.trim(),
      body.step,
      body.available ? 1 : 0,
      body.image ?? existing.image,
      body.sateQty ?? existing.sate_qty ?? 0,
      body.lontongQty ?? existing.lontong_qty ?? 0,
      new Date().toISOString(),
      id,
    );

    const updated = db
      .query<MenuRow, [string]>("SELECT * FROM menus WHERE id = ?")
      .get(id)!;

    res.json(mapMenuRow(updated));
  } catch (err) {
    next(err);
  }
});

menusRouter.patch("/:id/availability", authenticate, authorize("PEMILIK", "KASIR"), (req, res: Response, next) => {
  try {
    const { id } = req.params;
    const body = availabilitySchema.parse(req.body);
    const nextAvailable = body.isAvailable ?? body.available ?? true;
    const db = getDb();

    const existing = db
      .query<MenuRow, [string]>("SELECT * FROM menus WHERE id = ?")
      .get(id);
    if (!existing) {
      throw new AppError(`Menu ${id} tidak ditemukan`, 404, "MENU_NOT_FOUND");
    }

    db.prepare("UPDATE menus SET available = ?, updated_at = ? WHERE id = ?").run(
      nextAvailable ? 1 : 0,
      new Date().toISOString(),
      id,
    );

    const updated = db
      .query<MenuRow, [string]>("SELECT * FROM menus WHERE id = ?")
      .get(id)!;

    res.json(mapMenuRow(updated));
  } catch (err) {
    next(err);
  }
});

menusRouter.delete("/:id", authenticate, authorize("PEMILIK", "KASIR"), (req, res: Response, next) => {
  try {
    const { id } = req.params;
    const result = getDb().prepare("DELETE FROM menus WHERE id = ?").run(id);
    if (result.changes === 0) {
      throw new AppError(`Menu ${id} tidak ditemukan`, 404, "MENU_NOT_FOUND");
    }
    res.json({ message: "Menu berhasil dihapus" });
  } catch (err) {
    next(err);
  }
});
