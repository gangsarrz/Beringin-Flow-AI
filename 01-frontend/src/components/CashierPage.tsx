"use client";

import { useState } from "react";
import { repo } from "@/lib/data";
import { MENU, MENU_KEYS, rupiah } from "@/lib/menu";
import { orderTotal, qty } from "@/lib/orders";
import type { Metode, Order } from "@/lib/types";
import { Badge, Card, Field, Modal, btnGhost, btnPrimary, inputCls } from "./ui";
import Receipt, { type ReceiptMode } from "./Receipt";

type Notify = (msg: string, tone?: "ok" | "error") => void;

function Detail({ order, onChanged, notify }: { order: Order; onChanged: () => void; notify: Notify }) {
  const [metode, setMetode] = useState<Metode>("tunai");
  const [diterima, setDiterima] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState<ReceiptMode | null>(null);

  const total = orderTotal(order);
  const paid = order.statusBayar === "lunas";
  const diterimaNum = Number(diterima);
  const kembalian = metode === "tunai" && diterima !== "" ? diterimaNum - total : null;

  async function pay() {
    setError(null);
    let amount = total;
    if (metode === "tunai") {
      if (diterima === "" || !Number.isFinite(diterimaNum) || diterimaNum < 0) return setError("Isi uang yang diterima");
      if (diterimaNum < total) return setError(`Uang diterima kurang ${rupiah(total - diterimaNum)}`);
      amount = diterimaNum;
    }
    setBusy(true);
    try {
      await repo.markPaid(order.id, metode, amount);
      notify(`${order.nomor} ditandai lunas`);
      onChanged();
      setPreview("nota");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal menyimpan pembayaran");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold">{order.nomor} · {order.nama}</h2>
        {paid ? <Badge tone="green">Lunas</Badge> : <Badge tone="orange">Belum Lunas</Badge>}
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-stone-500"><th className="py-1">Item</th><th>Qty</th><th className="text-right">Harga</th><th className="text-right">Subtotal</th></tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {MENU_KEYS.filter((m) => qty(order, m) > 0).map((m) => {
            const harga = order.items.find((i) => i.menu === m)?.hargaSatuan ?? MENU[m].harga;
            return (
              <tr key={m}>
                <td className="py-1.5">{MENU[m].label}</td>
                <td>{qty(order, m)} {MENU[m].satuan}</td>
                <td className="text-right">{rupiah(harga)}</td>
                <td className="text-right">{rupiah(harga * qty(order, m))}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-stone-300 text-base font-bold">
            <td colSpan={3} className="py-2">Total</td>
            <td className="text-right">{rupiah(total)}</td>
          </tr>
        </tfoot>
      </table>

      {!paid ? (
        <div className="space-y-3 border-t border-stone-200 pt-3">
          <Field label="Metode pembayaran">
            <select value={metode} onChange={(e) => { setMetode(e.target.value as Metode); setError(null); }} className={inputCls}>
              <option value="tunai">Tunai</option>
              <option value="transfer">Transfer</option>
              <option value="qris">QRIS</option>
            </select>
          </Field>
          {metode === "tunai" && (
            <>
              <Field label="Uang diterima (Rp)">
                <input type="number" inputMode="numeric" value={diterima} onChange={(e) => setDiterima(e.target.value)} className={inputCls} />
              </Field>
              {kembalian !== null && (
                <p className={`text-lg font-bold ${kembalian < 0 ? "text-red-700" : "text-green-700"}`}>
                  {kembalian < 0 ? `Kurang ${rupiah(-kembalian)}` : `Kembalian ${rupiah(kembalian)}`}
                </p>
              )}
            </>
          )}
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
          <button onClick={pay} disabled={busy} className={`${btnPrimary} w-full text-lg`}>Tandai Lunas</button>
        </div>
      ) : (
        <div className="space-y-2 border-t border-stone-200 pt-3">
          <p className="text-sm text-stone-600">
            Dibayar via {order.metodeBayar === "qris" ? "QRIS" : order.metodeBayar === "transfer" ? "Transfer" : "Tunai"}
            {order.metodeBayar === "tunai" && order.uangDiterima !== undefined && ` · diterima ${rupiah(order.uangDiterima)} · kembali ${rupiah(Math.max(0, order.uangDiterima - total))}`}
          </p>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setPreview("nota")} className={`${btnPrimary} flex-1`}>Cetak Nota Thermal</button>
            <button onClick={() => setPreview("ringkasan")} className={`${btnGhost} flex-1`}>Ringkasan Produksi</button>
          </div>
        </div>
      )}

      <Modal open={preview !== null} title={preview === "ringkasan" ? "Pratinjau Ringkasan Produksi (58mm)" : "Pratinjau Nota Thermal (58mm)"} onClose={() => setPreview(null)}>
        {preview && (
          <>
            <div className="mb-3 rounded-lg border border-stone-200 bg-stone-50 py-3">
              <Receipt order={order} mode={preview} />
            </div>
            <div className="flex gap-2">
              <button onClick={() => window.print()} className={`${btnPrimary} flex-1`}>Cetak</button>
              <button onClick={() => setPreview(preview === "nota" ? "ringkasan" : "nota")} className={btnGhost}>
                {preview === "nota" ? "Lihat Ringkasan" : "Lihat Nota"}
              </button>
            </div>
          </>
        )}
      </Modal>
    </Card>
  );
}

export default function CashierPage({
  orders,
  refresh,
  notify,
}: {
  orders: Order[];
  refresh: () => void;
  notify: Notify;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const waiting = orders.filter((o) => o.status === "selesai" && o.statusBayar === "belum_lunas");
  const paidList = orders
    .filter((o) => o.statusBayar === "lunas")
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);
  const selected = orders.find((o) => o.id === selectedId) ?? null;

  const row = (o: Order) => (
    <button
      key={o.id}
      onClick={() => setSelectedId(o.id)}
      className={`flex min-h-14 w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left ${selectedId === o.id ? "border-orange-500 bg-orange-50" : "border-stone-200 bg-white"}`}
    >
      <span>
        <span className="block font-semibold">{o.nomor} · {o.nama}</span>
        <span className="text-sm text-stone-500">Ambil {o.jamAmbil ?? "--:--"}</span>
      </span>
      <span className="font-bold">{rupiah(orderTotal(o))}</span>
    </button>
  );

  return (
    <div className="space-y-4">
      <section className="space-y-2">
        <h2 className="text-base font-bold">Menunggu pembayaran ({waiting.length})</h2>
        {waiting.length === 0 ? (
          <p className="rounded-xl bg-stone-100 px-3 py-4 text-center text-sm text-stone-500">
            Belum ada pesanan selesai yang menunggu dibayar.
          </p>
        ) : (
          waiting.map(row)
        )}
      </section>
      {selected && <Detail key={selected.id} order={selected} onChanged={refresh} notify={notify} />}
      {paidList.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-base font-bold">Sudah lunas (terbaru)</h2>
          {paidList.map(row)}
        </section>
      )}
    </div>
  );
}
