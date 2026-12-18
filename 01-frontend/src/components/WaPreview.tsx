"use client";

import { useState } from "react";
import { analyze } from "@/lib/ai";
import { repo } from "@/lib/data";
import { MENU } from "@/lib/menu";
import { describeChanges, itemsFromQty, qty } from "@/lib/orders";
import type { AiResult, Intent, Order, OrderPatch } from "@/lib/types";
import { validateJam, validateName, validateQuantities } from "@/lib/validate";
import { Badge, Card, Field, btnGhost, btnPrimary, inputCls } from "./ui";

// Contoh pesan FIKTIF untuk demo (tanpa data pelanggan asli).
const SAMPLES: { label: string; text: string }[] = [
  { label: "Pesanan baru", text: "Bu, pesen sate ayam 50 tusuk karo lontong 10 yo, dijupuk sesuk jam 9 isuk. Ojo pedes." },
  { label: "Ubah", text: "Bu, pesenan mau diganti, sate jadi 80 tusuk, diambil jam 3 sore ya." },
  { label: "Batal", text: "Bu, pesenan tadi batal ya, maaf gak jadi." },
  { label: "Bukan pesanan", text: "Assalamualaikum bu, hari ini buka jam berapa?" },
];

const INTENT_LABEL: Record<Intent, string> = {
  pesanan_baru: "Pesanan Baru",
  ubah: "Ubah Pesanan",
  batal: "Batal Pesanan",
  non_pesanan: "Bukan Pesanan",
};
const INTENT_TONE = { pesanan_baru: "green", ubah: "blue", batal: "red", non_pesanan: "gray" } as const;

const yellow = "border-yellow-400 bg-yellow-50";

function orderLabel(o: Order): string {
  return `${o.nomor} · ${o.nama} · ${o.jamAmbil ?? "--:--"} · sate ${qty(o, "sate_ayam")} / lontong ${qty(o, "lontong")}`;
}

export default function WaPreview({
  orders,
  onSaved,
  notify,
}: {
  orders: Order[];
  onSaved: () => void;
  notify: (msg: string, tone?: "ok" | "error") => void;
}) {
  const [text, setText] = useState(SAMPLES[0].text);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [aiFailed, setAiFailed] = useState(false);
  const [intent, setIntent] = useState<Intent>("pesanan_baru");
  const [sate, setSate] = useState("");
  const [lontong, setLontong] = useState("");
  const [catatan, setCatatan] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [jam, setJam] = useState("");
  const [nama, setNama] = useState("");
  const [nomorWa, setNomorWa] = useState("");
  const [alamat, setAlamat] = useState("");
  const [linkId, setLinkId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const linkable = orders.filter((o) => o.status !== "dibatalkan" && o.statusBayar !== "lunas");
  const linked = linkable.find((o) => o.id === linkId) ?? null;

  function fill(r: AiResult | null) {
    setIntent(r?.intent ?? "pesanan_baru");
    const s = r?.menu.find((m) => m.nama === "sate_ayam");
    const l = r?.menu.find((m) => m.nama === "lontong");
    setSate(s ? String(s.jumlah) : "");
    setLontong(l ? String(l.jumlah) : "");
    setCatatan(r?.catatan ?? "");
    setTanggal(r?.tanggal_ambil ?? "");
    setJam(r?.jam_ambil ?? "");
    setLinkId("");
    setError(null);
  }

  async function runAnalyze() {
    if (text.trim() === "") {
      setError("Tempel pesan WhatsApp terlebih dahulu");
      return;
    }
    setLoading(true);
    setAiFailed(false);
    try {
      // Hanya teks pesan yang dikirim ke AI (bukan nama/nomor/alamat).
      fill(await analyze(text));
    } catch {
      setAiFailed(true); // cadangan: staf mengisi manual
      fill(null);
    } finally {
      setAnalyzed(true);
      setLoading(false);
    }
  }

  function reset() {
    setAnalyzed(false);
    setAiFailed(false);
    setNama("");
    setNomorWa("");
    setAlamat("");
    fill(null);
  }

  async function save() {
    setError(null);
    if (intent === "non_pesanan") return;
    setSaving(true);
    try {
      if (intent === "pesanan_baru") {
        const nErr = validateName(nama);
        if (nErr) return setError(nErr);
        const q = validateQuantities(sate === "" ? "0" : sate, lontong === "" ? "0" : lontong);
        if (!q.ok) return setError(q.error);
        const jErr = validateJam(jam);
        if (jErr) return setError(jErr);
        const o = await repo.create({
          sumber: "whatsapp",
          nama,
          nomorWa,
          alamat,
          tanggalAmbil: tanggal || null,
          jamAmbil: jam.trim() || null,
          catatan,
          items: itemsFromQty(q.sate, q.lontong),
        });
        notify(`Pesanan ${o.nomor} untuk ${o.nama} tersimpan`);
      } else if (intent === "ubah") {
        if (!linked) return setError("Pilih pesanan lama yang akan diubah");
        const jErr = validateJam(jam);
        if (jErr) return setError(jErr);
        const patch: OrderPatch = {};
        if (sate !== "" || lontong !== "") {
          const q = validateQuantities(
            sate !== "" ? sate : String(qty(linked, "sate_ayam")),
            lontong !== "" ? lontong : String(qty(linked, "lontong")),
          );
          if (!q.ok) return setError(q.error);
          patch.items = itemsFromQty(q.sate, q.lontong);
        }
        if (jam.trim()) patch.jamAmbil = jam.trim();
        if (tanggal) patch.tanggalAmbil = tanggal;
        if (catatan.trim()) patch.catatan = catatan.trim();
        if (describeChanges(linked, patch).length === 0) return setError("Tidak ada perubahan dibanding pesanan lama");
        const o = await repo.update(linked.id, patch);
        notify(`Pesanan ${o.nomor} diperbarui (tercatat di riwayat revisi)`);
      } else {
        if (!linked) return setError("Pilih pesanan lama yang akan dibatalkan");
        const o = await repo.cancel(linked.id);
        notify(`Pesanan ${o.nomor} dibatalkan`);
      }
      reset();
      onSaved();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal menyimpan");
    } finally {
      setSaving(false);
    }
  }

  const showFields = intent === "pesanan_baru" || intent === "ubah";
  const menuEmpty = sate === "" && lontong === "";
  const warn = <span className="mt-1 block text-xs font-medium text-yellow-800">Data belum lengkap, mohon periksa</span>;

  return (
    <div className="space-y-4">
      <Card className="space-y-3">
        <Field label="Tempel pesan WhatsApp pelanggan">
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} className={inputCls} />
        </Field>
        <div className="flex flex-wrap gap-2" aria-label="Contoh pesan">
          {SAMPLES.map((s) => (
            <button key={s.label} type="button" onClick={() => { setText(s.text); setAnalyzed(false); }} className="min-h-9 rounded-full border border-stone-300 px-3 text-sm text-stone-700 active:bg-stone-100">
              Contoh: {s.label}
            </button>
          ))}
        </div>
        <button onClick={runAnalyze} disabled={loading} className={`${btnPrimary} w-full`}>
          {loading ? "Menganalisis…" : "Analisis dengan AI"}
        </button>
        {!analyzed && error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
      </Card>

      {analyzed && (
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold">Hasil Ekstraksi AI</h2>
            <Badge tone={INTENT_TONE[intent]}>{INTENT_LABEL[intent]}</Badge>
          </div>
          {aiFailed && (
            <p className="rounded-lg bg-yellow-50 px-3 py-2 text-sm text-yellow-900">
              Layanan AI belum bisa dihubungi. Isi data secara manual di bawah.
            </p>
          )}
          <Field label="Maksud pesan (bisa dikoreksi staf)">
            <select value={intent} onChange={(e) => { setIntent(e.target.value as Intent); setError(null); }} className={inputCls}>
              {(Object.keys(INTENT_LABEL) as Intent[]).map((i) => (
                <option key={i} value={i}>{INTENT_LABEL[i]}</option>
              ))}
            </select>
          </Field>

          {intent === "non_pesanan" && (
            <p className="rounded-lg bg-stone-100 px-3 py-2 text-sm text-stone-700">
              Pesan ini bukan pesanan, jadi tidak ada yang disimpan. Tekan Reset untuk pesan berikutnya.
            </p>
          )}

          {showFields && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Field label={`${MENU.sate_ayam.label} (${MENU.sate_ayam.satuan})`}>
                  <input type="number" inputMode="numeric" value={sate} onChange={(e) => setSate(e.target.value)} className={`${inputCls} ${menuEmpty ? yellow : ""}`} />
                </Field>
                <Field label={`${MENU.lontong.label} (${MENU.lontong.satuan})`}>
                  <input type="number" inputMode="numeric" value={lontong} onChange={(e) => setLontong(e.target.value)} className={`${inputCls} ${menuEmpty ? yellow : ""}`} />
                </Field>
              </div>
              {menuEmpty && warn}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Field label="Tanggal ambil">
                    <input type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className={`${inputCls} ${tanggal === "" ? yellow : ""}`} />
                  </Field>
                  {tanggal === "" && warn}
                </div>
                <div>
                  <Field label="Jam ambil">
                    <input type="time" value={jam} onChange={(e) => setJam(e.target.value)} className={`${inputCls} ${jam === "" ? yellow : ""}`} />
                  </Field>
                  {jam === "" && warn}
                </div>
              </div>
              <Field label="Catatan">
                <input value={catatan} onChange={(e) => setCatatan(e.target.value)} className={inputCls} />
              </Field>
            </div>
          )}

          {intent === "pesanan_baru" && (
            <div className="space-y-3 border-t border-stone-200 pt-3">
              <Field label="Nama pelanggan *">
                <input value={nama} onChange={(e) => setNama(e.target.value)} className={inputCls} placeholder="diisi staf" />
              </Field>
              <Field label="Nomor WhatsApp (opsional)">
                <input value={nomorWa} onChange={(e) => setNomorWa(e.target.value)} inputMode="tel" className={inputCls} placeholder="0812-XXXX-XXXX" />
              </Field>
              <Field label="Alamat antar (opsional)">
                <input value={alamat} onChange={(e) => setAlamat(e.target.value)} className={inputCls} />
              </Field>
              <p className="text-xs text-stone-500">Hanya teks pesan yang dikirim ke AI, bukan data pribadi pelanggan.</p>
            </div>
          )}

          {(intent === "ubah" || intent === "batal") && (
            <div className="space-y-3 border-t border-stone-200 pt-3">
              <Field label="Tautkan ke pesanan lama *">
                <select value={linkId} onChange={(e) => setLinkId(e.target.value)} className={inputCls}>
                  <option value="">— pilih pesanan —</option>
                  {linkable.map((o) => (
                    <option key={o.id} value={o.id}>{orderLabel(o)}</option>
                  ))}
                </select>
              </Field>
              {linked && (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-stone-500">
                      <th className="py-1">Data</th><th>Lama</th><th>{intent === "ubah" ? "Baru" : ""}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    <tr><td className="py-1">Sate Ayam</td><td>{qty(linked, "sate_ayam")}</td><td className="font-semibold">{intent === "ubah" ? (sate !== "" ? sate : "tetap") : ""}</td></tr>
                    <tr><td className="py-1">Lontong</td><td>{qty(linked, "lontong")}</td><td className="font-semibold">{intent === "ubah" ? (lontong !== "" ? lontong : "tetap") : ""}</td></tr>
                    <tr><td className="py-1">Jam ambil</td><td>{linked.jamAmbil ?? "-"}</td><td className="font-semibold">{intent === "ubah" ? (jam || "tetap") : ""}</td></tr>
                    <tr><td className="py-1">Catatan</td><td>{linked.catatan || "-"}</td><td className="font-semibold">{intent === "ubah" ? (catatan || "tetap") : ""}</td></tr>
                  </tbody>
                </table>
              )}
              {intent === "ubah" && <p className="text-xs text-stone-500">Kolom yang dikosongkan dianggap tidak berubah.</p>}
            </div>
          )}

          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</p>}

          <div className="flex gap-2">
            <button onClick={save} disabled={saving || intent === "non_pesanan"} className={`${btnPrimary} flex-1`}>
              {saving ? "Menyimpan…" : "Konfirmasi & Simpan"}
            </button>
            <button onClick={reset} className={btnGhost}>Reset</button>
          </div>
        </Card>
      )}
    </div>
  );
}
