import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import bcrypt from "bcryptjs";
import type { PrinterConfig } from "../types";

let dbInstance: Database | null = null;

export const DEFAULT_PRINTER_CONFIG: PrinterConfig = {
  storeName: "SATE BERINGIN PAK MAIL",
  storeSubtitle: "Salatiga • Sate Ayam Daging Murni",
  storePhone: "WA: 0856-4008-0404",
  footerMessage:
    "Terima kasih atas pesanan Anda!\nSimpan nota ini sebagai bukti pengambilan.",
  showTime: true,
  showSource: true,
  showNotes: true,
  showCashier: true,
  blockOrder: ["HEADER", "CUSTOMER", "ITEMS", "NOTES", "STATUS", "FOOTER"],
  paperSize: "58mm",
  connectionType: "BROWSER",
  printCopies: "1",
  autoPrint: false,
};

export function createDatabase(dbPath?: string): Database {
  const targetPath =
    dbPath ?? process.env.DATABASE_PATH ?? "./data/beringin.db";

  if (targetPath !== ":memory:") {
    mkdirSync(dirname(targetPath), { recursive: true });
  }

  const db = new Database(targetPath, { create: true });
  if (process.env.SQLITE_WAL === "true") {
    db.exec("PRAGMA journal_mode = WAL;");
  }
  db.exec("PRAGMA foreign_keys = ON;");

  migrate(db);
  seedIfEmpty(db);

  return db;
}

export function getDb(): Database {
  if (!dbInstance) {
    dbInstance = createDatabase();
  }
  return dbInstance;
}

export function setDbForTest(db: Database | null) {
  dbInstance = db;
}

function migrate(db: Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('owner', 'kasir', 'dapur', 'PEMILIK', 'KASIR', 'DAPUR')),
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT UNIQUE NOT NULL,
      icon TEXT NOT NULL DEFAULT 'tag',
      color TEXT NOT NULL DEFAULT 'amber',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS menus (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      price INTEGER NOT NULL,
      unit TEXT NOT NULL,
      step INTEGER NOT NULL DEFAULT 1,
      available INTEGER NOT NULL DEFAULT 1,
      image TEXT,
      internal INTEGER NOT NULL DEFAULT 0,
      sate_qty INTEGER DEFAULT 0,
      lontong_qty INTEGER DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '-',
      source TEXT NOT NULL,
      pickup_time TEXT NOT NULL,
      delivery_type TEXT NOT NULL DEFAULT 'AMBIL',
      delivery_address TEXT NOT NULL DEFAULT '',
      sate_qty INTEGER NOT NULL DEFAULT 0,
      lontong_qty INTEGER NOT NULL DEFAULT 0,
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'PENDING',
      payment_status TEXT NOT NULL DEFAULT 'BELUM_LUNAS',
      payment_method TEXT NOT NULL DEFAULT '-',
      amount_paid INTEGER,
      change_amount INTEGER,
      revision_count INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS order_addons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      menu_id TEXT NOT NULL,
      name TEXT NOT NULL,
      price INTEGER NOT NULL,
      qty INTEGER NOT NULL,
      sate_qty INTEGER DEFAULT 0,
      lontong_qty INTEGER DEFAULT 0,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS receipt_settings (
      id TEXT PRIMARY KEY,
      config_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  const userColumns = db
    .query<{ name: string }, []>("PRAGMA table_info(users)")
    .all();
  if (!userColumns.some((col) => col.name === "is_active")) {
    db.exec("ALTER TABLE users ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1;");
  }
}

function seedIfEmpty(db: Database) {
  const now = new Date().toISOString();

  const userCount = db
    .query<{ count: number }, []>("SELECT COUNT(*) as count FROM users")
    .get();
  if (!userCount || userCount.count === 0) {
    const insertUser = db.prepare(
      "INSERT INTO users (id, username, password_hash, name, role, is_active, created_at) VALUES (?, ?, ?, ?, ?, 1, ?)",
    );
    insertUser.run(
      crypto.randomUUID(),
      "owner",
      bcrypt.hashSync(process.env.SEED_PEMILIK_PASSWORD ?? "SatePemilik2026!", 10),
      "Bpk. Abdul Nasir",
      "owner",
      now,
    );
    insertUser.run(
      crypto.randomUUID(),
      "kasir",
      bcrypt.hashSync(process.env.SEED_KASIR_PASSWORD ?? "SateKasir2026!", 10),
      "Staf Kasir",
      "kasir",
      now,
    );
    insertUser.run(
      crypto.randomUUID(),
      "dapur",
      bcrypt.hashSync(process.env.SEED_DAPUR_PASSWORD ?? "SateDapur2026!", 10),
      "Staf Dapur",
      "dapur",
      now,
    );
  }

  const catCount = db
    .query<{ count: number }, []>("SELECT COUNT(*) as count FROM categories")
    .get();
  if (!catCount || catCount.count === 0) {
    const insertCat = db.prepare(
      "INSERT INTO categories (id, name, icon, color, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    );
    insertCat.run("CAT-01", "Makanan Utama", "skewer", "amber", 1, now);
    insertCat.run("CAT-02", "Pelengkap", "box", "emerald", 2, now);
    insertCat.run("CAT-03", "Minuman", "cup", "sky", 3, now);
    insertCat.run("CAT-04", "Snack", "snack", "violet", 4, now);
  }

  const menuCount = db
    .query<{ count: number }, []>("SELECT COUNT(*) as count FROM menus")
    .get();
  if (!menuCount || menuCount.count === 0) {
    const insertMenu = db.prepare(
      `INSERT INTO menus (id, name, category, price, unit, step, available, image, internal, sate_qty, lontong_qty, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    );
    const seedMenus: Array<
      [string, string, string, number, string, number, number, string | null, number, number, number]
    > = [
        ["MNU-01", "Sate Ayam Daging Murni", "Makanan Utama", 2500, "tusuk", 10, 0, null, 1, 1, 0],
        ["MNU-02", "Lontong Buatan Sendiri", "Pelengkap", 3000, "buah", 1, 0, null, 1, 0, 1],
        ["MNU-03", "Es Teh Manis / Tawar", "Minuman", 4000, "gelas", 1, 0, null, 1, 0, 0],
        ["MNU-05", "Kerupuk Kaleng / Putih", "Snack", 2000, "buah", 1, 0, null, 1, 0, 0],
        ["MNU-07", "Sate 10 Tusuk + Lontong 1", "Makanan Utama", 20000, "porsi", 1, 1, "/assets/menu/sate-10-lontong-white-shadow.webp", 0, 10, 1],
        ["MNU-08", "Sate 10 Tusuk + Nasi", "Makanan Utama", 21000, "porsi", 1, 1, "/assets/menu/sate-nasi-white-shadow.webp", 0, 10, 0],
        ["MNU-09", "Sate 10 Tusuk", "Makanan Utama", 18000, "porsi", 1, 1, "/assets/menu/sate-only-white-shadow.webp", 0, 10, 0],
        ["MNU-10", "Paket Sate 7 Tusuk + Lontong 1", "Makanan Utama", 15000, "porsi", 1, 1, "/assets/menu/sate-paket-lontong-white-shadow.webp", 0, 7, 1],
        ["MNU-13", "Es Teh", "Minuman", 3000, "gelas", 1, 1, "/assets/menu/teh-dingin.webp", 0, 0, 0],
        ["MNU-14", "Teh Panas", "Minuman", 3000, "gelas", 1, 1, "/assets/menu/teh-panas.webp", 0, 0, 0],
        ["MNU-15", "Es Jeruk", "Minuman", 4000, "gelas", 1, 1, "/assets/menu/jeruk-dingin.webp", 0, 0, 0],
      ];
    for (const m of seedMenus) {
      insertMenu.run(...m, now, now);
    }
  }

  const receiptRow = db
    .query<{ id: string }, []>("SELECT id FROM receipt_settings WHERE id = 'default'")
    .get();
  if (!receiptRow) {
    db.prepare(
      "INSERT INTO receipt_settings (id, config_json, updated_at) VALUES (?, ?, ?)",
    ).run("default", JSON.stringify(DEFAULT_PRINTER_CONFIG), now);
  }
}
