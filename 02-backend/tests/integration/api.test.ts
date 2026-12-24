import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import type { Server } from "node:http";
import { createApp } from "../../src/app";
import { createDatabase, setDbForTest } from "../../src/db/database";
import type { Category, MenuItem, Order, PrinterConfig } from "../../src/types";

let server: Server;
let baseUrl = "";

beforeAll(() => {
  const testDb = createDatabase(":memory:");
  setDbForTest(testDb);
  const app = createApp();
  server = app.listen(0);
  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Failed to bind ephemeral test port");
  }
  baseUrl = `http://127.0.0.1:${address.port}`;
});

afterAll(() => {
  server.close();
  setDbForTest(null);
});

async function jsonFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<{ status: number; data: T }> {
  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });
  const data = (await res.json()) as T;
  return { status: res.status, data };
}

describe("Beringin Flow Backend API", () => {
  it("GET /health returns ok", async () => {
    const { status, data } = await jsonFetch<{ status: string; service: string }>(
      "/health",
    );
    expect(status).toBe(200);
    expect(data.status).toBe("ok");
    expect(data.service).toBe("beringin-flow-backend");
  });

  it("Auth flow: login, me, logout", async () => {
    const loginRes = await jsonFetch<{
      user: { role: string; username: string };
      token: string;
    }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username: "kasir", password: "kasir123" }),
    });
    expect(loginRes.status).toBe(200);
    expect(loginRes.data.user.role).toBe("KASIR");
    expect(loginRes.data.token).toBeTruthy();

    const meRes = await jsonFetch<{ user: { role: string } }>("/api/auth/me", {
      headers: { Authorization: `Bearer ${loginRes.data.token}` },
    });
    expect(meRes.status).toBe(200);
    expect(meRes.data.user.role).toBe("KASIR");

    const logoutRes = await jsonFetch<{ message: string }>("/api/auth/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${loginRes.data.token}` },
    });
    expect(logoutRes.status).toBe(200);

    const meAfterLogout = await jsonFetch<{ message: string }>("/api/auth/me", {
      headers: { Authorization: `Bearer ${loginRes.data.token}` },
    });
    expect(meAfterLogout.status).toBe(401);
  });

  it("Categories & Menus CRUD", async () => {
    const cats = await jsonFetch<Category[]>("/api/categories");
    expect(cats.status).toBe(200);
    expect(cats.data.length).toBeGreaterThanOrEqual(4);

    const createdCat = await jsonFetch<Category>("/api/categories", {
      method: "POST",
      body: JSON.stringify({ name: "Paket Rombongan", icon: "box", color: "rose" }),
    });
    expect(createdCat.status).toBe(201);
    expect(createdCat.data.name).toBe("Paket Rombongan");

    const createdMenu = await jsonFetch<MenuItem>("/api/menus", {
      method: "POST",
      body: JSON.stringify({
        name: "Paket 50 Tusuk",
        category: "Paket Rombongan",
        price: 120000,
        unit: "paket",
        step: 1,
        available: true,
      }),
    });
    expect(createdMenu.status).toBe(201);
    expect(createdMenu.data.available).toBe(true);

    const toggled = await jsonFetch<MenuItem>(
      `/api/menus/${createdMenu.data.id}/availability`,
      {
        method: "PATCH",
        body: JSON.stringify({ isAvailable: false }),
      },
    );
    expect(toggled.status).toBe(200);
    expect(toggled.data.available).toBe(false);

    const delMenu = await jsonFetch<{ message: string }>(
      `/api/menus/${createdMenu.data.id}`,
      { method: "DELETE" },
    );
    expect(delMenu.status).toBe(200);

    const delCat = await jsonFetch<{ message: string }>(
      `/api/categories/${createdCat.data.id}`,
      { method: "DELETE" },
    );
    expect(delCat.status).toBe(200);
  });

  it("Orders, Queue, Cashier, and Owner Summary flow", async () => {
    const created = await jsonFetch<Order>("/api/orders", {
      method: "POST",
      body: JSON.stringify({
        customerName: "Pak Bambang",
        phone: "081234567890",
        source: "WA_AI",
        pickupTime: "17:30",
        deliveryType: "AMBIL",
        deliveryAddress: "",
        sateQty: 50,
        lontongQty: 10,
        addons: [{ menuId: "MNU-13", name: "Es Teh", price: 3000, qty: 2 }],
        notes: "Bumbu dipisah",
      }),
    });
    expect(created.status).toBe(201);
    expect(created.data.id).toBe("ORD-101");
    expect(created.data.addons.length).toBe(1);

    const revised = await jsonFetch<Order>(`/api/orders/${created.data.id}`, {
      method: "PATCH",
      body: JSON.stringify({ sateQty: 60, notes: "Tambah 10 tusuk" }),
    });
    expect(revised.status).toBe(200);
    expect(revised.data.sateQty).toBe(60);
    expect(revised.data.revisionCount).toBe(1);

    const statusRes = await jsonFetch<Order>(
      `/api/orders/${created.data.id}/status`,
      {
        method: "PATCH",
        body: JSON.stringify({ status: "DIPROSES" }),
      },
    );
    expect(statusRes.status).toBe(200);
    expect(statusRes.data.status).toBe("DIPROSES");

    const payRes = await jsonFetch<Order>(`/api/orders/${created.data.id}/pay`, {
      method: "PATCH",
      body: JSON.stringify({ paymentMethod: "TUNAI", amountPaid: 200000, change: 14000 }),
    });
    expect(payRes.status).toBe(200);
    expect(payRes.data.paymentStatus).toBe("LUNAS");
    expect(payRes.data.paymentMethod).toBe("TUNAI");

    const summary = await jsonFetch<{
      stats: { paidRevenue: number; totalSate: number; validTxCount: number };
    }>("/api/owner/summary?period=DAILY");
    expect(summary.status).toBe(200);
    expect(summary.data.stats.validTxCount).toBe(1);
    expect(summary.data.stats.totalSate).toBe(60);
    // 60*2500 + 10*3000 + 2*3000 = 150000 + 30000 + 6000 = 186000
    expect(summary.data.stats.paidRevenue).toBe(186000);
  });

  it("Receipt Settings GET and PUT", async () => {
    const initial = await jsonFetch<PrinterConfig>("/api/receipt-settings");
    expect(initial.status).toBe(200);
    expect(initial.data.paperSize).toBe("58mm");

    const updated = await jsonFetch<PrinterConfig>("/api/receipt-settings", {
      method: "PUT",
      body: JSON.stringify({
        ...initial.data,
        paperSize: "80mm",
        autoPrint: true,
      }),
    });
    expect(updated.status).toBe(200);
    expect(updated.data.paperSize).toBe("80mm");
    expect(updated.data.autoPrint).toBe(true);
  });
});
