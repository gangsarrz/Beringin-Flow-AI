import type { AiMenuItem, AiResult, Intent, Menu } from "../types";

const pad = (n: number) => String(n).padStart(2, "0");
const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const RE_BATAL = /\b(batal|cancel|gak\s?jadi|ga\s?jadi|ora\s?sido|ndak\s?jadi|nggak\s?jadi)\b/;
const RE_UBAH = /\b(ganti|diganti|ubah|diubah|tambah|kurangi|revisi|mundur|maju|geser)\b|\bjadi\s+\d+/;
const RE_ORDER = /\b(pesen|pesan|order|beli|mau|pengen|tak\s?jupuk|nyuwun|booking)\b/;

function findQuantities(lower: string): Partial<Record<Menu, number>> {
  const found: Partial<Record<Menu, number>> = {};
  const re = /\d+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(lower)) !== null) {
    const before = lower.slice(Math.max(0, m.index - 14), m.index);
    const after = lower.slice(m.index + m[0].length, m.index + m[0].length + 14);
    // angka milik jam (mis. "jam 9", "09.30") atau harga (mis. "7.500an", "10rb") dilewati
    if (/(jam|pukul|pkl)\s*$/.test(before) || /\d[.:]$/.test(before) || /^[.:]\d/.test(after)) continue;
    if (/^\s*(rb|ribu|k\b|an\b)/.test(after) || /rp\.?\s*$/.test(before)) continue;

    let menu: Menu | null = null;
    const unit = after.match(/^\s*(tusuk|tsk|porsi|bks|bungkus|biji|buah|pcs)/);
    if (unit) {
      if (/^(tusuk|tsk)$/.test(unit[1])) menu = "sate_ayam";
      else if (/^(porsi|bks|bungkus)$/.test(unit[1])) menu = "lontong";
    }
    if (!menu) {
      // "sate 50" (menu di depan angka) vs "50 sate" (menu di belakang angka).
      // Jika menu di depan sudah punya angka sendiri, angka ini milik menu di belakangnya.
      const toMenu = (w: string): Menu => (w === "sate" ? "sate_ayam" : "lontong");
      const bm = before.match(/(sate|lontong)(?:\s+ayam)?\s*$/);
      const am = after.match(/^\s*(?:tusuk|tsk|porsi|bks|bungkus|biji|buah|pcs)?\s*(sate|lontong)/);
      if (bm && found[toMenu(bm[1])] === undefined) menu = toMenu(bm[1]);
      else if (am) menu = toMenu(am[1]);
    }
    if (menu && found[menu] === undefined) found[menu] = Number(m[0]);
  }
  return found;
}

function findJam(lower: string): string | null {
  const jm = lower.match(/(?:jam|pukul|pkl)\s*(\d{1,2})(?:[.:](\d{2}))?\s*(pagi|isuk|siang|sore|sonten|malam|bengi)?/);
  if (!jm) return null;
  let h = Number(jm[1]);
  const min = jm[2] ?? "00";
  const part = jm[3];
  if (part && /sore|sonten|malam|bengi/.test(part) && h < 12) h += 12;
  else if (part === "siang" && h < 11) h += 12;
  if (h > 23 || Number(min) > 59) return null;
  return `${pad(h)}:${min}`;
}

function findTanggal(lower: string, now: Date): string | null {
  const add = (n: number) => {
    const d = new Date(now);
    d.setDate(d.getDate() + n);
    return ymd(d);
  };
  if (/\b(besok|sesuk|esok)\b/.test(lower)) return add(1);
  if (/\blusa\b/.test(lower)) return add(2);
  if (/\b(hari ini|dino iki|nanti|sekarang)\b/.test(lower)) return add(0);
  return null;
}

function findCatatan(lower: string): string {
  const parts: string[] = [];
  for (const m of lower.matchAll(/\b(?:ojo|jangan|jgn|tanpa)\s+[a-z]+/g)) parts.push(m[0]);
  for (const m of lower.matchAll(/\b(?:pedas|pedes)\s+(?:sedang|banget|sekali|dikit)/g)) parts.push(m[0]);
  const text = parts.join(", ");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

/**
 * MOCK layanan AI: klasifikasi intent + ekstraksi entitas berbasis aturan sederhana.
 * Mengikuti kontrak yang sama dengan layanan AI sungguhan (lihat CLAUDE.md), sehingga
 * di akhir proyek cukup diganti dengan pemanggilan endpoint FastAPI (docs/integrasi.md).
 */
export function analyzeText(text: string, now: Date = new Date()): AiResult {
  const lower = text.toLowerCase();
  const qtys = findQuantities(lower);
  const hasMenu = /(sate|lontong|tusuk)/.test(lower);
  const hasNum = /\d/.test(lower);

  let intent: Intent;
  if (RE_BATAL.test(lower)) intent = "batal";
  else if (RE_UBAH.test(lower) && (hasMenu || hasNum)) intent = "ubah";
  else if ((RE_ORDER.test(lower) && (hasMenu || hasNum)) || (hasMenu && hasNum)) intent = "pesanan_baru";
  else intent = "non_pesanan";

  if (intent === "non_pesanan" || intent === "batal") {
    return { intent, menu: [], catatan: "", tanggal_ambil: null, jam_ambil: null, field_kosong: [] };
  }

  const menu: AiMenuItem[] = [];
  if (qtys.sate_ayam !== undefined) menu.push({ nama: "sate_ayam", jumlah: qtys.sate_ayam, satuan: "tusuk" });
  if (qtys.lontong !== undefined) menu.push({ nama: "lontong", jumlah: qtys.lontong, satuan: "porsi" });
  const jam = findJam(lower);
  const tanggal = findTanggal(lower, now);

  const kosong: string[] = [];
  if (menu.length === 0) kosong.push("menu");
  if (!jam) kosong.push("jam_ambil");
  if (!tanggal) kosong.push("tanggal_ambil");

  return {
    intent,
    menu,
    catatan: findCatatan(lower),
    tanggal_ambil: tanggal,
    jam_ambil: jam,
    field_kosong: kosong,
  };
}
