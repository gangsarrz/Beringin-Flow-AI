import { MENU, MENU_KEYS, rupiah } from "@/lib/menu";
import { orderTotal, qty } from "@/lib/orders";
import type { Order } from "@/lib/types";

export type ReceiptMode = "nota" | "ringkasan";

const METODE: Record<string, string> = { tunai: "Tunai", transfer: "Transfer", qris: "QRIS" };

function Line() {
  return <div className="my-1 border-t border-dashed border-black" />;
}

/** Struk lebar 58mm (monospace). Dicetak lewat window.print() dengan CSS @media print di globals.css. */
export default function Receipt({ order, mode }: { order: Order; mode: ReceiptMode }) {
  const total = orderTotal(order);
  const when = new Date(order.updatedAt).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" });

  return (
    <div className="print-area mx-auto w-[58mm] bg-white p-1 font-mono text-[11px] leading-snug text-black">
      <p className="text-center font-bold">SATE BERINGIN PAK MAIL</p>
      <p className="text-center">{mode === "nota" ? "NOTA PEMBAYARAN" : "RINGKASAN PRODUKSI"}</p>
      <Line />
      <p>No : {order.nomor}</p>
      <p>Tgl: {when}</p>
      <p>Pelanggan: {order.nama}</p>
      {mode === "ringkasan" && <p>Ambil: {order.jamAmbil ?? "--:--"}</p>}
      <Line />
      {MENU_KEYS.filter((m) => qty(order, m) > 0).map((m) =>
        mode === "nota" ? (
          <div key={m} className="flex justify-between gap-2">
            <span>
              {MENU[m].label} {qty(order, m)}x
            </span>
            <span>{rupiah(qty(order, m) * (order.items.find((i) => i.menu === m)?.hargaSatuan ?? MENU[m].harga))}</span>
          </div>
        ) : (
          <p key={m} className="font-bold">
            {MENU[m].label}: {qty(order, m)} {MENU[m].satuan}
          </p>
        ),
      )}
      {order.catatan && mode === "ringkasan" && <p className="mt-1">Catatan: {order.catatan}</p>}
      {mode === "nota" && (
        <>
          <Line />
          <div className="flex justify-between font-bold">
            <span>TOTAL</span>
            <span>{rupiah(total)}</span>
          </div>
          {order.metodeBayar && <p>Bayar: {METODE[order.metodeBayar]}</p>}
          {order.metodeBayar === "tunai" && order.uangDiterima !== undefined && (
            <>
              <p>Diterima: {rupiah(order.uangDiterima)}</p>
              <p>Kembali : {rupiah(Math.max(0, order.uangDiterima - total))}</p>
            </>
          )}
          <p className="font-bold">Status: {order.statusBayar === "lunas" ? "LUNAS" : "BELUM LUNAS"}</p>
          <Line />
          <p className="text-center">Terima kasih</p>
        </>
      )}
    </div>
  );
}
