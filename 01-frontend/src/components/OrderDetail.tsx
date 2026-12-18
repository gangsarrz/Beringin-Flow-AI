"use client";

import { useState } from "react";
import { rupiah, wadahLabel } from "@/lib/menu";
import { describeLine, dibayar, menitLagi, orderSubtotal, orderTotal, sesiLontong, sisaBayar, sumProduction, prodText } from "@/lib/orders";
import { fmtDay, fmtHm } from "@/lib/time";
import type { Order, Status } from "@/lib/types";
import { payBadge } from "./OrderTicket";
import { Badge, IconPhone, Sheet, btn, cx } from "./ui";

const METODE: Record<string, string> = { cash: "Cash", qris: "QRIS", transfer: "Transfer", "": "-" };

export function OrderDetail({
  order: o,
  now,
  onClose,
  onEdit,
  onStatus,
  onLunas,
}: {
  order: Order;
  now: Date;
  onClose: () => void;
  onEdit: () => void;
  onStatus: (s: Status) => Promise<void>;
  onLunas: () => Promise<void>;
}) {
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [busy, setBusy] = useState(false);
  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    try {
      await fn();
    } finally {
      setBusy(false);
    }
  };
  const hp = o.hp.replace(/\D/g, "");
  const wa = hp ? `https://wa.me/${hp.startsWith("0") ? "62" + hp.slice(1) : hp}` : "";
  const mins = menitLagi(o, now);
  const doneLabel = o.cara === "antar" ? "Sudah diantar" : "Sudah diambil";

  return (
    <Sheet
      label={`Detail ${o.nomor}`}
      title={
        <span className="flex items-center gap-2">
          {o.nomor}
          {o.status === "selesai" && <Badge tone="leaf">Selesai</Badge>}
          {o.status === "batal" && <Badge>Dibatalkan</Badge>}
        </span>
      }
      onClose={onClose}
      footer={
        o.status === "aktif" ? (
          confirmCancel ? (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium">Batalkan PO {o.nama}? PO tetap tersimpan di Riwayat.</p>
              <div className="flex gap-2">
                <button className={cx(btn.secondary, "flex-1")} onClick={() => setConfirmCancel(false)} type="button">
                  Tidak jadi
                </button>
                <button className={cx(btn.danger, "flex-1")} disabled={busy} onClick={() => run(() => onStatus("batal"))} type="button" data-testid="confirm-cancel">
                  Ya, batalkan
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <button className={btn.secondary} type="button" onClick={onEdit} data-testid="edit">
                Ubah
              </button>
              <button className={btn.danger} type="button" onClick={() => setConfirmCancel(true)} data-testid="cancel">
                Batalkan
              </button>
              <button className={cx(btn.primary, "flex-1")} type="button" disabled={busy} onClick={() => run(() => onStatus("selesai"))} data-testid="done">
                {doneLabel}
              </button>
            </div>
          )
        ) : (
          <button className={cx(btn.secondary, "w-full")} type="button" disabled={busy} onClick={() => run(() => onStatus("aktif"))} data-testid="reactivate">
            Aktifkan lagi
          </button>
        )
      }
    >
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-ink2">{fmtDay(o.tanggal)}</p>
          <p className="tabular text-4xl font-bold leading-none tracking-tight">{fmtHm(o.jam)}</p>
          {o.status === "aktif" && mins >= 0 && mins <= 60 && <p className="mt-1 text-sm font-semibold text-ember">{mins} menit lagi</p>}
        </div>
        <Badge tone={o.cara === "antar" ? "leaf" : "neutral"}>{o.cara === "antar" ? "Diantar" : o.lokasiAmbil === "rumah" ? "Ambil di rumah" : "Ambil di warung"}</Badge>
      </div>

      <Block title="Pemesan">
        <p className="text-base font-bold">{o.nama}</p>
        {o.hp ? (
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <a href={`tel:${hp}`} className={cx(btn.secondary, "min-h-11")}>
              <IconPhone className="size-4" /> {o.hp}
            </a>
            <a href={wa} target="_blank" rel="noreferrer" className={cx(btn.secondary, "min-h-11")}>
              WhatsApp
            </a>
          </div>
        ) : (
          <p className="text-sm text-ink3">Tanpa nomor HP</p>
        )}
      </Block>

      <Block title="Pesanan">
        <ul className="flex flex-col gap-1 text-[15px]">
          {o.items.map((l) => (
            <li key={l.id}>{describeLine(l)}</li>
          ))}
        </ul>
        <p className="tabular mt-2 rounded-lg bg-sunk px-3 py-2 text-sm">
          <span className="text-ink2">Yang disiapkan: </span>
          <b>{prodText(sumProduction(o.items))}</b>
          {sumProduction(o.items).lontong > 0 && (
            <span className="mt-0.5 block text-xs text-ink3">Lontong dari godokan {sesiLontong(o.jam) === "malam" ? "malam sebelumnya" : "pagi"}</span>
          )}
        </p>
        <p className="mt-2 text-sm text-ink2">Wadah: {wadahLabel(o.wadah)}</p>
      </Block>

      <Block title={o.cara === "antar" ? "Pengantaran" : "Pengambilan"}>
        {o.cara === "antar" ? (
          <>
            <p className="text-[15px]">{o.alamat}</p>
            <p className="text-sm text-ink2">Diantar oleh {o.pelaksana}</p>
          </>
        ) : (
          <p className="text-[15px]">
            {o.lokasiAmbil === "rumah" ? "Di rumah" : "Di warung"} · {o.pelaksana ? `diambil ${o.pelaksana}` : "diambil pemesan sendiri"}
          </p>
        )}
      </Block>

      <Block title="Pembayaran">
        <div className="mb-2 flex items-center gap-2">
          {payBadge(o)}
          {o.statusBayar !== "belum" && <span className="text-sm text-ink2">via {METODE[o.metode]}</span>}
        </div>
        <dl className="tabular text-sm">
          <Row k="Pesanan" v={rupiah(orderSubtotal(o))} />
          <Row k="Packing" v={rupiah(o.biayaPacking)} />
          <Row k="Total" v={rupiah(orderTotal(o))} strong />
          <Row k="Sudah dibayar" v={rupiah(dibayar(o))} />
          <Row k="Sisa" v={rupiah(sisaBayar(o))} strong />
        </dl>
        {o.status === "aktif" && o.statusBayar !== "lunas" && (
          <button type="button" className={cx(btn.secondary, "mt-3 w-full")} disabled={busy} onClick={() => run(onLunas)} data-testid="lunasi">
            Tandai sudah lunas
          </button>
        )}
      </Block>

      <Block title="Dicatat oleh">
        <p className="text-[15px]">
          <b>{o.diinputOleh}</b> <span className="text-ink3">· tanya ke dia kalau ada yang kurang jelas</span>
        </p>
        {o.catatan && <p className="mt-2 rounded-lg bg-amber-soft px-3 py-2 text-sm text-amber-ink">Catatan: {o.catatan}</p>}
      </Block>
    </Sheet>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-4 rounded-xl border border-line bg-card p-3">
      <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-ink3">{title}</h3>
      {children}
    </section>
  );
}

function Row({ k, v, strong }: { k: string; v: string; strong?: boolean }) {
  return (
    <div className={cx("flex justify-between py-0.5", strong && "font-bold")}>
      <dt className={strong ? "" : "text-ink2"}>{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}
