import { Router, type Response } from "express";
import { z } from "zod";
import { getDb } from "../../db/database";
import type { Category } from "../../types";
import { AppError } from "../../utils/errors";

export const categoriesRouter = Router();

const categorySchema = z.object({
  name: z.string().min(1, "Nama kategori wajib diisi"),
  icon: z
    .enum([
      "skewer",
      "flame",
      "box",
      "cup",
      "coffee",
      "snack",
      "bowl",
      "bag",
      "utensils",
      "tag",
      "leaf",
      "star",
    ])
    .default("tag"),
  color: z
    .enum(["amber", "emerald", "sky", "violet", "rose", "zinc"])
    .default("amber"),
});

function generateCategoryId(): string {
  const rows = getDb()
    .query<{ id: string }, []>("SELECT id FROM categories WHERE id LIKE 'CAT-%'")
    .all();
  let maxNum = 4;
  for (const r of rows) {
    const num = Number.parseInt(r.id.replace("CAT-", ""), 10);
    if (!Number.isNaN(num) && num > maxNum) maxNum = num;
  }
  return `CAT-${String(maxNum + 1).padStart(2, "0")}`;
}

categoriesRouter.get("/", (_req, res: Response, next) => {
  try {
    const rows = getDb()
      .query<Category, []>(
        "SELECT id, name, icon, color FROM categories ORDER BY sort_order ASC, id ASC",
      )
      .all();
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

categoriesRouter.post("/", (req, res: Response, next) => {
  try {
    const body = categorySchema.parse(req.body);
    const db = getDb();

    const duplicate = db
      .query<{ id: string }, [string]>(
        "SELECT id FROM categories WHERE LOWER(name) = LOWER(?)",
      )
      .get(body.name.trim());
    if (duplicate) {
      throw new AppError("Nama kategori sudah ada", 409, "DUPLICATE_CATEGORY");
    }

    const id = generateCategoryId();
    db.prepare(
      "INSERT INTO categories (id, name, icon, color, sort_order, created_at) VALUES (?, ?, ?, ?, 99, ?)",
    ).run(id, body.name.trim(), body.icon, body.color, new Date().toISOString());

    const created = db
      .query<Category, [string]>(
        "SELECT id, name, icon, color FROM categories WHERE id = ?",
      )
      .get(id)!;

    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

categoriesRouter.put("/:id", (req, res: Response, next) => {
  try {
    const { id } = req.params;
    const body = categorySchema.parse(req.body);
    const db = getDb();

    const existing = db
      .query<Category, [string]>(
        "SELECT id, name, icon, color FROM categories WHERE id = ?",
      )
      .get(id);
    if (!existing) {
      throw new AppError(`Kategori ${id} tidak ditemukan`, 404, "CATEGORY_NOT_FOUND");
    }

    db.prepare(
      "UPDATE categories SET name = ?, icon = ?, color = ? WHERE id = ?",
    ).run(body.name.trim(), body.icon, body.color, id);

    // Sinkronkan nama kategori pada tabel menus jika berubah
    if (existing.name !== body.name.trim()) {
      db.prepare("UPDATE menus SET category = ? WHERE category = ?").run(
        body.name.trim(),
        existing.name,
      );
    }

    const updated = db
      .query<Category, [string]>(
        "SELECT id, name, icon, color FROM categories WHERE id = ?",
      )
      .get(id)!;

    res.json(updated);
  } catch (err) {
    next(err);
  }
});

categoriesRouter.delete("/:id", (req, res: Response, next) => {
  try {
    const { id } = req.params;
    const result = getDb()
      .prepare("DELETE FROM categories WHERE id = ?")
      .run(id);
    if (result.changes === 0) {
      throw new AppError(`Kategori ${id} tidak ditemukan`, 404, "CATEGORY_NOT_FOUND");
    }
    res.json({ message: "Kategori berhasil dihapus" });
  } catch (err) {
    next(err);
  }
});
