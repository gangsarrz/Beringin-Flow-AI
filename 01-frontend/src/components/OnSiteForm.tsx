"use client";

import { useState } from "react";
import { repo } from "@/lib/data";
import { MENU, MENU_KEYS } from "@/lib/menu";
import { itemsFromQty, toHm, toYmd } from "@/lib/orders";
import type { Menu } from "@/lib/types";
import { validateJam, validateName, validateQuantities } from "@/lib/validate";
import { Card, Field, btnPrimary, inputCls } from "./ui";

export function QtyField({
  menu,
  value,
  onChange,
}: {
  menu: Menu;
  value: string;
  onChange: (v: string) => void;
}) {
  const step = (d: number) => {
    const n = Number(value);
    onChange(String(Number.isFinite(n) ? Math.max(0, n + d) : 0));
  };
  return (
    <div>
      <span className="mb-1 block text-sm font-medium text-stone-700">
        {MENU[menu].label} ({MENU[menu].satuan})
      </span>
      <div className="flex items-stretch gap-2">
        <button type="button" onClick={() => step(-10)} className="min-h-11 min-w-11 rounded-lg border border-stone-300 bg-white text-lg font-bold" aria-label={`Kurangi ${MENU[menu].label}`}>
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputCls} text-center`}
          aria-label={`Jumlah ${MENU[menu].label}`}
        />
        <button type="button" onClick={() => step(10)} className="min-h-11 min-w-11 rounded-lg border border-stone-300 bg-white text-lg font-bold" aria-label={`Tambah ${MENU[menu].label}`}>
          +
        </button>
      </div>
    </div>
  );
}

export default function OnSiteForm({
  onSaved,
  notify,
}: {
  onSaved: () => void;
  notify: (msg: string, tone?: "ok" | "error") => void;
}) {
  const [nama, setNama] = useState("");
  const [qtys, setQtys] = useState<Record<Menu, string>>({ sate_ayam: "0", lontong: "0" });
  const [catatan, setCatatan] = useState("");
  const [jam, setJam] = useState(() => toHm(new Date()));
  const [errors, setErrors] = useState<{ nama?: string; qty?: string; jam?: string }>({});
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const q = validateQuantities(qtys.sate_ayam, qtys.lontong);
    const errs = {
      nama: validateName(nama) ?? undefined,
      qty: q.ok ? undefined : q.error,
      jam: validateJam(jam) ?? undefined,
    };
    setErrors(errs);
    if (errs.nama || errs.qty || errs.jam || !q.ok) return;
    setSaving(true);
    try {
      const order = await repo.create({
        sumber: "onsite",
        nama,
        tanggalAmbil: toYmd(new Date()),
        jamAmbil: jam.trim() || null,
        catatan,
        items: itemsFromQty(q.sate, q.lontong),
      });
      notify(`Pesanan ${order.nomor} untuk ${order.nama} tersimpan`);
      setNama("");
      setQtys({ sate_ayam: "0", lontong: "0" });
      setCatatan("");
      setJam(toHm(new Date()));
      onSaved();
    } catch (err) {
      notify(err instanceof Error ? err.message : "Gagal menyimpan pesanan", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <Card className="space-y-4">
        <Field label="Nama pelanggan *" error={errors.nama}>
          <input value={nama} onChange={(e) => setNama(e.target.value)} className={inputCls} placeholder="mis. Bu Rina" />
        </Field>
        <div className="space-y-3">
          {MENU_KEYS.map((m) => (
            <QtyField key={m} menu={m} value={qtys[m]} onChange={(v) => setQtys((p) => ({ ...p, [m]: v }))} />
          ))}
          {errors.qty && (
            <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
              {errors.qty}
            </p>
          )}
        </div>
        <Field label="Jam ambil" error={errors.jam}>
          <input type="time" value={jam} onChange={(e) => setJam(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Catatan">
          <input value={catatan} onChange={(e) => setCatatan(e.target.value)} className={inputCls} placeholder="mis. tidak pedas" />
        </Field>
        <button type="submit" disabled={saving} className={`${btnPrimary} w-full`}>
          {saving ? "Menyimpan…" : "Simpan Pesanan"}
        </button>
      </Card>
    </form>
  );
}
