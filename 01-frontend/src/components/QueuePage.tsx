"use client";

import { useState } from "react";
import { repo } from "@/lib/data";
import { MENU, MENU_KEYS } from "@/lib/menu";
import { activeTotals, dayLabel, isSoon, qty, sortQueue } from "@/lib/orders";
import type { Order, Role, Status } from "@/lib/types";
import { validateJam, validateQuantities } from "@/lib/validate";
import { useNow } from "@/lib/useOrders";
import { Badge, Card, Field, Modal, PayBadge, StatusBadge, SumberBadge, btnGhost, btnPrimary, inputCls } from "./ui";

type Filter = "semua" | Status;
const FILTERS: { key: Filter; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "pending", label: "Menunggu" },
  { key: "diproses", label: "Diproses" },
  { key: "selesai", label: "Selesai" },
];

type Notify = (msg: string, tone?: "ok" | "error") => void;

function EditDialog({ order, onClose, onDone, notify }: { order: Order; onClose: () => void; onDone: () => void; notify: Notify }) {
  const [sate, setSate] = useState(String(qty(order, "sate_ayam")));
  const [lontong, setLontong] = useState(String(qty(order, "lontong")));
  const [jam, setJam] = useState(order.jamAmbil ?? "");
  const [catatan, setCatatan] = useState(order.catatan);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = validateQuantities(sate, lontong);
    if (!q.ok) return setError(q.error);
    const jErr = validateJam(jam);
    if (jErr) return setError(jErr);
    try {
      const items = [
        ...(q.sate > 0 ? [{ menu: "sate_ayam" as const, jumlah: q.sate }] : []),
        ...(q.lontong > 0 ? [{ menu: "lontong" as const, jumlah: q.lontong }] : []),
      ];
      const before = order.revisions.length;
      const res = await repo.update(order.id, { items, jamAmbil: jam.trim() || null, catatan: catatan.trim() });
      if (res.revisions.length === before) {
        setError("Tidak ada perubahan");
        return;
      }
      notify(`Pesanan ${order.nomor} diperbarui`);
      onDone();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan");
    }
  }

  return (
    <Modal open title={`Ubah ${order.nomor} · ${order.nama}`} onClose={onClose}>
      <form onSubmit={submit} className="space-y-3" noValidate>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Sate Ayam (tusuk)">
            <input type="number" inputMode="numeric" value={sate} onChange={(e) => setSate(e.target.value)} className={inputCls} />
          </Field>
          <Field label="Lontong (porsi)">
            <input type="number" inputMode="numeric" value={lontong} onChange={(e) => setLontong(e.target.value)} className={inputCls} />
          </Field>
        </div>
        <Field label="Jam ambil">
          <input type="time" value={jam} onChange={(e) => setJam(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Catatan">
          <input value={catatan} onChange={(e) => setCatatan(e.target.value)} className={inputCls} />
        </Field>
        {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}
        <div className="flex gap-2">
          <button type="submit" className={`${btnPrimary} flex-1`}>Simpan Perubahan</button>
          <button type="button" onClick={onClose} className={btnGhost}>Batal</button>
        </div>
      </form>
    </Modal>
  );
}

function OrderCard({ order, role, now, onChange, notify }: { order: Order; role: Role; now: Date; onChange: () => void; notify: Notify }) {
  const [editing, setEditing] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [busy, setBusy] = useState(false);
  const cancelled = order.status === "dibatalkan";
  const soon = isSoon(order, now);
  const canAdvance = role !== "kasir" && (order.status === "pending" || order.status === "diproses");
  const canEdit = role === "staf" && !cancelled && order.statusBayar !== "lunas";

  async function advance() {
    setBusy(true);
    try {
      await repo.setStatus(order.id, order.status === "pending" ? "diproses" : "selesai");
      onChange();
    } catch (e) {
      notify(e instanceof Error ? e.message : "Gagal mengubah status", "error");
    } finally {
      setBusy(false);
    }
  }

  async function doCancel() {
    setBusy(true);
    try {
      await repo.cancel(order.id);
      notify(`Pesanan ${order.nomor} dibatalkan`);
      setConfirmCancel(false);
      onChange();
    } catch (e) {
      notify(e instanceof Error ? e.message : "Gagal membatalkan", "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className={`${cancelled ? "bg-stone-100 opacity-60" : ""} ${soon ? "ring-2 ring-orange-400" : ""}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm text-stone-500">{order.nomor}</span>
          <SumberBadge sumber={order.sumber} />
          {order.revisions.length > 0 && !cancelled && <Badge tone="blue">Diubah</Badge>}
          {soon && <Badge tone="orange">Segera diambil</Badge>}
        </div>
        <StatusBadge status={order.status} />
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <h3 className="text-lg font-bold leading-tight">{order.nama}</h3>
        <p className="whitespace-nowrap text-right">
          <span className="text-xl font-extrabold">{order.jamAmbil ?? "--:--"}</span>
          <span className="ml-1 text-xs text-stone-500">{dayLabel(order, now)}</span>
        </p>
      </div>
      <p className="mt-1 text-base">
        {MENU_KEYS.filter((m) => qty(order, m) > 0).map((m) => (
          <span key={m} className="mr-3">
            {MENU[m].label} <b>{qty(order, m)}</b> {MENU[m].satuan}
          </span>
        ))}
      </p>
      {order.catatan && <p className="mt-2 rounded-lg bg-yellow-50 px-3 py-1.5 text-sm text-yellow-900">Catatan: {order.catatan}</p>}
      <div className="mt-2 flex items-center gap-2">
        <PayBadge order={order} />
      </div>
      {order.revisions.length > 0 && (
        <details className="mt-2 text-sm text-stone-600">
          <summary className="cursor-pointer">Riwayat revisi ({order.revisions.length})</summary>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            {order.revisions.map((r, i) => (
              <li key={i}>
                {new Date(r.at).toLocaleString("id-ID", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short" })} — {r.perubahan.join("; ")}
              </li>
            ))}
          </ul>
        </details>
      )}
      {(canAdvance || canEdit) && (
        <div className="mt-3 flex flex-wrap gap-2">
          {canAdvance && (
            <button onClick={advance} disabled={busy} className={`${btnPrimary} flex-1 text-lg`}>
              {order.status === "pending" ? "Mulai Proses" : "Tandai Selesai"}
            </button>
          )}
          {canEdit && (
            <>
              <button onClick={() => setEditing(true)} className={btnGhost}>Ubah</button>
              <button onClick={() => setConfirmCancel(true)} className={`${btnGhost} text-red-700`}>Batalkan</button>
            </>
          )}
        </div>
      )}
      {editing && <EditDialog order={order} onClose={() => setEditing(false)} onDone={onChange} notify={notify} />}
      <Modal open={confirmCancel} title="Batalkan pesanan?" onClose={() => setConfirmCancel(false)}>
        <p className="mb-4 text-stone-700">
          {order.nomor} · {order.nama} akan ditandai <b>Dibatalkan</b>. Data tetap tersimpan.
        </p>
        <div className="flex gap-2">
          <button onClick={doCancel} disabled={busy} className={`${btnPrimary} flex-1 !bg-red-600`}>Ya, Batalkan</button>
          <button onClick={() => setConfirmCancel(false)} className={btnGhost}>Kembali</button>
        </div>
      </Modal>
    </Card>
  );
}

export default function QueuePage({
  orders,
  role,
  loading,
  error,
  lastSync,
  refresh,
  notify,
}: {
  orders: Order[];
  role: Role;
  loading: boolean;
  error: string | null;
  lastSync: Date | null;
  refresh: () => void;
  notify: Notify;
}) {
  const [filter, setFilter] = useState<Filter>("semua");
  const now = useNow();
  const totals = activeTotals(orders);
  const sorted = sortQueue(orders, now).filter((o) => filter === "semua" || o.status === filter);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <p className="text-sm text-stone-500">Total Sate Ayam (tusuk)</p>
          <p className="text-3xl font-extrabold">{totals.sate}</p>
        </Card>
        <Card>
          <p className="text-sm text-stone-500">Total Lontong (porsi)</p>
          <p className="text-3xl font-extrabold">{totals.lontong}</p>
        </Card>
      </div>
      <div className="flex items-center justify-between gap-2 text-sm text-stone-600">
        <span className="flex items-center gap-2">
          <span className={`inline-block h-2.5 w-2.5 rounded-full ${error ? "bg-red-500" : "bg-green-500"}`} aria-hidden />
          {error ? "Gagal memuat" : "Live · diperbarui otomatis"}
          {lastSync && !error && <span className="text-stone-400">{lastSync.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>}
        </span>
        <button onClick={refresh} className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 font-medium">Muat ulang</button>
      </div>
      {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`min-h-11 whitespace-nowrap rounded-full px-4 text-sm font-semibold ${filter === f.key ? "bg-orange-600 text-white" : "border border-stone-300 bg-white text-stone-700"}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {loading ? (
        <p className="py-8 text-center text-stone-500">Memuat…</p>
      ) : sorted.length === 0 ? (
        <p className="py-8 text-center text-stone-500">Belum ada pesanan.</p>
      ) : (
        <div className="space-y-3">
          {sorted.map((o) => (
            <OrderCard key={o.id} order={o} role={role} now={now} onChange={refresh} notify={notify} />
          ))}
        </div>
      )}
    </div>
  );
}
