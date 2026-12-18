"use client";

import { rupiah } from "@/lib/menu";
import { menitLagi, orderTotal, shortLine, sisaBayar } from "@/lib/orders";
import { fmtHm } from "@/lib/time";
import type { Order } from "@/lib/types";
import { Badge, IconBag, IconBike, IconCheck, cx } from "./ui";

export function payBadge(o: Order) {
  if (o.statusBayar === "lunas") return <Badge tone="leaf">Lunas</Badge>;
  if (o.statusBayar === "dp") return <Badge tone="amber">DP · sisa {rupiah(sisaBayar(o))}</Badge>;
  return <Badge tone="ember">Belum bayar</Badge>;
}

/** Kartu PO bergaya nota: jam ambil besar di kiri, garis putus-putus, isi di kanan. */
export function OrderTicket({ order: o, now, onOpen }: { order: Order; now: Date; onOpen: () => void }) {
  const mins = menitLagi(o, now);
  const aktif = o.status === "aktif";
  const soon = aktif && mins >= 0 && mins <= 60;
  const late = aktif && mins < -30;
  const mutedCls = !aktif ? "opacity-70" : "";

  return (
    <button
      type="button"
      onClick={onOpen}
      data-testid="ticket"
      data-nomor={o.nomor}
      aria-label={`${o.nomor} ${o.nama} jam ${fmtHm(o.jam)}`}
      className={cx(
        "relative flex w-full overflow-hidden rounded-ticket border bg-card text-left transition-shadow hover:shadow-[0_2px_8px_rgba(43,36,32,0.12)] active:translate-y-px",
        soon ? "border-ember" : "border-line",
        mutedCls,
      )}
    >
      <div className={cx("flex w-[88px] shrink-0 flex-col justify-center py-4 pl-4", soon && "text-ember-ink")}>
        <span className={cx("tabular text-[28px] font-bold leading-none tracking-tight", o.status === "batal" && "line-through")}>{fmtHm(o.jam)}</span>
        <span className="mt-1.5 text-[11px] font-semibold leading-tight">
          {o.status === "selesai" ? (
            <span className="inline-flex items-center gap-1 text-leaf-ink">
              <IconCheck className="size-3.5" /> Selesai
            </span>
          ) : o.status === "batal" ? (
            <span className="text-ink3">Dibatalkan</span>
          ) : soon ? (
            <span className="text-ember">{mins <= 0 ? "Sekarang" : `${mins} menit lagi`}</span>
          ) : late ? (
            <span className="text-amber-ink">Terlewat</span>
          ) : (
            <span className="text-ink3">{o.cara === "antar" ? "Antar" : o.lokasiAmbil === "rumah" ? "Ambil rumah" : "Ambil warung"}</span>
          )}
        </span>
      </div>

      {/* garis sobekan nota */}
      <div className="relative my-3 border-l-[1.5px] border-dashed border-line-strong" aria-hidden />
      <span className="absolute left-[82px] -top-1.5 size-3 rounded-full bg-paper" aria-hidden />
      <span className="absolute left-[82px] -bottom-1.5 size-3 rounded-full bg-paper" aria-hidden />

      <div className="min-w-0 flex-1 p-3.5">
        <div className="flex items-start justify-between gap-2">
          <p className={cx("truncate text-base font-bold", o.status === "batal" && "line-through")}>{o.nama}</p>
          <span className="shrink-0 text-[11px] font-medium text-ink3">{o.nomor}</span>
        </div>
        <p className="tabular mt-1 text-[14px] text-ink">{o.items.map(shortLine).join(" · ")}</p>
        <p className="mt-1 flex items-center gap-1.5 truncate text-[13px] text-ink2">
          {o.cara === "antar" ? <IconBike className="size-4 shrink-0" /> : <IconBag className="size-4 shrink-0" />}
          <span className="truncate">
            {o.cara === "antar" ? `${o.alamat} · diantar ${o.pelaksana}` : o.pelaksana ? `diambil ${o.pelaksana}` : "diambil pemesan"}
          </span>
        </p>
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2">
          <div className="flex items-center gap-2">
            {payBadge(o)}
            <span className="tabular text-[13px] font-semibold">{rupiah(orderTotal(o))}</span>
          </div>
          <span className="text-[11px] text-ink3">dicatat {o.diinputOleh}</span>
        </div>
      </div>
    </button>
  );
}
