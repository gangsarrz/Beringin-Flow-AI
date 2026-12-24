import { Router, type Response } from "express";
import { z } from "zod";
import { DEFAULT_PRINTER_CONFIG, getDb } from "../../db/database";
import type { PrinterConfig } from "../../types";

export const receiptRouter = Router();

const printerConfigSchema = z.object({
  storeName: z.string().min(1),
  storeSubtitle: z.string(),
  storePhone: z.string(),
  footerMessage: z.string(),
  showTime: z.boolean(),
  showSource: z.boolean(),
  showNotes: z.boolean(),
  showCashier: z.boolean(),
  blockOrder: z
    .array(
      z.enum(["HEADER", "CUSTOMER", "ITEMS", "NOTES", "STATUS", "FOOTER"]),
    )
    .min(1),
  paperSize: z.enum(["58mm", "80mm"]),
  connectionType: z.enum(["BROWSER", "BLUETOOTH", "USB"]),
  printCopies: z.enum(["1", "2"]),
  autoPrint: z.boolean(),
});

receiptRouter.get("/", (_req, res: Response, next) => {
  try {
    const row = getDb()
      .query<{ config_json: string }, []>(
        "SELECT config_json FROM receipt_settings WHERE id = 'default'",
      )
      .get();

    if (!row) {
      res.json(DEFAULT_PRINTER_CONFIG);
      return;
    }

    const parsed = JSON.parse(row.config_json) as PrinterConfig;
    res.json(parsed);
  } catch (err) {
    next(err);
  }
});

receiptRouter.put("/", (req, res: Response, next) => {
  try {
    const config = printerConfigSchema.parse(req.body);
    const now = new Date().toISOString();

    getDb()
      .prepare(
        `INSERT INTO receipt_settings (id, config_json, updated_at)
         VALUES ('default', ?, ?)
         ON CONFLICT(id) DO UPDATE SET config_json = excluded.config_json, updated_at = excluded.updated_at`,
      )
      .run(JSON.stringify(config), now);

    res.json(config);
  } catch (err) {
    next(err);
  }
});
