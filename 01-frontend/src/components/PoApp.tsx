"use client";

import { useCallback, useMemo, useState } from "react";
import { repo, sharedMode } from "@/lib/data";
import { getDb } from "@/lib/data/client";
import { useNow, useOrders, useSession, useStaff } from "@/lib/hooks";
import { fmtNum, groupByDay, matchesQuery, rekapHari, sortOrders, tabOf, type TabKey } from "@/lib/orders";
import { inAppReminders } from "@/lib/reminders";
import { dayLabel, fmtDay, ymdWib } from "@/lib/time";
import type { Order, OrderDraft, Status } from "@/lib/types";
import { LoginScreen } from "./LoginScreen";
import { OrderDetail } from "./OrderDetail";
import { OrderForm } from "./OrderForm";
import { OrderTicket } from "./OrderTicket";
import { PasteSheet, type Imported } from "./PasteSheet";
import { ReminderPanel } from "./ReminderPanel";
import { IconBell, IconPlus, IconSearch, btn, cx, inputCls } from "./ui";

type Sheetstate = { type: "none" } | { type: "form"; id?: string; imported?: Imported } | { type: "paste" } | { type: "detail"; id: string } | { type: "reminder" };

const TABS: { key: TabKey; label: string }[] = [
  { key: "hari-ini", label: "Hari ini" },
  { key: "besok", label: "Besok" },
  { key: "mendatang", label: "Mendatang" },
  { key: "riwayat", label: "Riwayat" },
];

export function PoApp() {
  const session = useSession();
  if (!session.ready) return <p className="py-20 text-center text-sm text-ink3">Memuat…</p>;
  if (!session.email) return <LoginScreen />;
  return <PoMain onLogout={sharedMode ? () => void getDb().auth.signOut() : undefined} />;
}

function PoMain({ onLogout }: { onLogout?: () => void }) {
  const { orders, loading, error, refresh } = useOrders();
  const now = useNow();
  const staff = useStaff();
  const [tab, setTab] = useState<TabKey>("hari-ini");
  const [query, setQuery] = useState("");
  const [sheet, setSheet] = useState<Sheetstate>({ type: "none" });
  const [toast, setToast] = useState<string | null>(null);

  const today = ymdWib(now);
  const say = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2800);
  };

  const searching = query.trim() !== "";
  const counts = useMemo(() => {
    const c: Record<TabKey, number> = { "hari-ini": 0, besok: 0, mendatang: 0, riwayat: 0 };
    for (const o of orders) c[tabOf(o, now)]++;
    return c;
  }, [orders, now]);

  const visible = useMemo(() => {
    let list = searching ? orders.filter((o) => matchesQuery(o, query)) : orders.filter((o) => tabOf(o, now) === tab);
    list = sortOrders(list);
    if (!searching && tab === "riwayat") list = [...list].reverse();
    return list;
  }, [orders, tab, query, searching, now]);

  const groups = useMemo(() => groupByDay(visible), [visible]);

  const reminders = useMemo(() => inAppReminders(orders, now), [orders, now]);
  const urgent = reminders.filter((r) => r.level === "urgent").length;
  const current: Order | undefined = sheet.type === "detail" || sheet.type === "form" ? orders.find((o) => o.id === sheet.id) : undefined;
  // Stabil supaya Sheet tidak memindahkan fokus tiap kali jam di layar diperbarui.
  const close = useCallback(() => setSheet({ type: "none" }), []);

  const save = async (d: OrderDraft) => {
    if (sheet.type === "form" && sheet.id) {
      await repo.update(sheet.id, d);
      say("Perubahan disimpan");
    } else {
      const o = await repo.create(d);
      say(`${o.nomor} tersimpan`);
    }
    if (d.diinputOleh) staff.remember(d.diinputOleh);
    await refresh();
    close();
  };

  const setStatus = async (o: Order, s: Status) => {
    await repo.setStatus(o.id, s);
    say(s === "selesai" ? `${o.nomor} ditandai selesai` : s === "batal" ? `${o.nomor} dibatalkan` : `${o.nomor} diaktifkan lagi`);
    await refresh();
    close();
  };

  const lunas = async (o: Order) => {
    const { id, nomor, status, dibuat, diubah, ...rest } = o;
    void id; void nomor; void status; void dibuat; void diubah;
    await repo.update(o.id, { ...rest, statusBayar: "lunas", metode: o.metode || "cash" });
    say(`${o.nomor} lunas`);
    await refresh();
  };

  const emptyText: Record<TabKey, string> = {
    "hari-ini": "Tidak ada PO untuk hari ini.",
    besok: "Belum ada PO untuk besok.",
    mendatang: "Belum ada PO setelah besok.",
    riwayat: "Belum ada PO yang selesai atau dibatalkan.",
  };

  return (
    <div className="mx-auto min-h-dvh max-w-2xl pb-28">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/95 px-4 pb-3 pt-4 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ember">Sate Beringin Pak Mail</p>
            <h1 className="text-[22px] font-bold leading-tight tracking-tight">Pesanan PO</h1>
          </div>
          <div className="flex items-center gap-2">
          {onLogout && (
            <button type="button" onClick={onLogout} data-testid="logout" className="min-h-11 rounded-xl px-3 text-sm font-medium text-ink2 hover:bg-sunk">
              Keluar
            </button>
          )}
          <button type="button" onClick={() => setSheet({ type: "reminder" })} aria-label={`Pengingat, ${reminders.length} aktif`} data-testid="bell" className="relative grid size-11 place-items-center rounded-xl border border-line-strong bg-card hover:bg-sunk">
            <IconBell />
            {reminders.length > 0 && (
              <span className={cx("absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full px-1 text-[11px] font-bold text-white", urgent ? "bg-ember" : "bg-leaf")}>{reminders.length}</span>
            )}
          </button>
          </div>
        </div>
        <div className="relative mt-3">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink3" />
          <input aria-label="Cari PO" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari nama, HP, alamat, nomor PO" className={cx(inputCls, "pl-10")} data-testid="search" />
        </div>
        {!searching && (
          <div role="tablist" aria-label="Kelompok PO" className="mt-3 flex gap-1 rounded-xl bg-sunk p-1">
            {TABS.map((t) => (
              <button key={t.key} role="tab" aria-selected={tab === t.key} type="button" onClick={() => setTab(t.key)} data-testid={`tab-${t.key}`} className={cx("min-h-10 flex-1 rounded-lg px-1 text-[13px] font-medium", tab === t.key ? "bg-card font-semibold text-ink shadow-[0_1px_2px_rgba(43,36,32,0.18)]" : "text-ink2 hover:text-ink")}>
                {t.label}
                <span className="tabular ml-1 text-ink3">{counts[t.key]}</span>
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="px-4 pt-4">
        {!sharedMode && (
          <p className="mb-4 rounded-xl bg-amber-soft px-3 py-2 text-xs text-amber-ink" data-testid="local-note">
            Mode lokal: data hanya tersimpan di HP/browser ini. Untuk melihat data yang sama di semua HP, hubungkan ke Supabase.{" "}
            <button type="button" className="font-semibold underline" onClick={async () => { if (window.confirm("Hapus SEMUA PO di HP ini?")) { await repo.clearAll?.(); await refresh(); say("Semua data dikosongkan"); } }}>
              Kosongkan data
            </button>
          </p>
        )}
        {error && (
          <p role="alert" className="mb-4 rounded-xl bg-ember-soft p-3 text-sm font-medium text-ember-ink">
            {error}{" "}
            <button type="button" className="underline" onClick={refresh}>
              Coba lagi
            </button>
          </p>
        )}
        {loading && <p className="py-10 text-center text-sm text-ink3">Memuat pesanan…</p>}
        {!loading && searching && <p className="mb-3 text-sm text-ink2">{visible.length} hasil untuk &quot;{query.trim()}&quot; (semua tanggal)</p>}
        {!loading && groups.length === 0 && (
          <div className="rounded-ticket border border-dashed border-line-strong p-8 text-center" data-testid="empty">
            <p className="font-semibold">{searching ? "Tidak ada PO yang cocok" : emptyText[tab]}</p>
            {!searching && tab !== "riwayat" && <p className="mt-1 text-sm text-ink3">Tekan &quot;Catat PO&quot; untuk menambah.</p>}
          </div>
        )}
        {groups.map((g) => {
          const aktifDay = g.orders.filter((o) => o.status === "aktif");
          const rk = rekapHari(aktifDay);
          const terlewat = g.ymd < today && aktifDay.length > 0;
          return (
            <section key={g.ymd} className="mb-6" aria-label={fmtDay(g.ymd)}>
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
                <h2 className="text-[15px] font-bold">
                  {dayLabel(g.ymd, today)}
                  {terlewat && <span className="ml-2 rounded-full bg-amber-soft px-2 py-0.5 align-middle text-[11px] font-semibold text-amber-ink">Terlewat</span>}
                  <span className="ml-2 text-[13px] font-normal text-ink3">
                    {dayLabel(g.ymd, today) !== fmtDay(g.ymd) ? fmtDay(g.ymd) + " · " : ""}
                    {g.orders.length} PO
                  </span>
                </h2>
              </div>
              {aktifDay.length > 0 && (
                <div className="tabular mb-3 rounded-xl border border-line bg-card px-3 py-2 text-[13px] text-ink2" data-testid="day-prod">
                  <p>
                    <span className="font-semibold text-ink">Siapkan sate:</span> SB {rk.besar} · SK {rk.kecil} tusuk
                  </p>
                  <p>
                    <span className="font-semibold text-ink">Lontong {fmtNum(rk.lontong)}:</span> godokan malam {fmtNum(rk.lontongMalam)} (PO 05.00-12.00) · godokan pagi {fmtNum(rk.lontongPagi)} (PO 12.01-21.00)
                  </p>
                </div>
              )}
              <div className="flex flex-col gap-3">
                {g.orders.map((o) => (
                  <OrderTicket key={o.id} order={o} now={now} onOpen={() => setSheet({ type: "detail", id: o.id })} />
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-2xl justify-end gap-2 px-4 pb-5">
        <button type="button" className={cx(btn.secondary, "pointer-events-auto min-h-14 rounded-2xl px-4 shadow-[0_6px_16px_rgba(43,36,32,0.18)]")} onClick={() => setSheet({ type: "paste" })} data-testid="paste-wa">
          Tempel chat WA
        </button>
        <button type="button" className={cx(btn.primary, "pointer-events-auto min-h-14 rounded-2xl px-5 text-base shadow-[0_6px_16px_rgba(196,65,10,0.35)]")} onClick={() => setSheet({ type: "form" })} data-testid="new-po">
          <IconPlus /> Catat PO
        </button>
      </div>

      {toast && (
        <div role="status" className="fixed inset-x-0 top-3 z-[60] mx-auto w-fit max-w-[90vw] rounded-xl bg-ink px-4 py-2.5 text-sm font-medium text-paper shadow-lg" data-testid="toast">
          {toast}
        </div>
      )}

      {sheet.type === "paste" && (
        <PasteSheet
          onClose={close}
          onFill={(imported) => setSheet({ type: "form", imported })}
          onSearch={(q) => {
            setQuery(q);
            close();
          }}
        />
      )}
      {sheet.type === "form" && (
        <OrderForm imported={sheet.imported} editing={current ?? null} orders={orders} staff={staff.staff} lastInputter={staff.last} onAddStaff={staff.add} onSave={save} onClose={close} />
      )}
      {sheet.type === "detail" && current && (
        <OrderDetail order={current} now={now} onClose={close} onEdit={() => setSheet({ type: "form", id: current.id })} onStatus={(s) => setStatus(current, s)} onLunas={() => lunas(current)} />
      )}
      {sheet.type === "reminder" && <ReminderPanel reminders={reminders} onClose={close} onOpenOrder={(id) => setSheet({ type: "detail", id })} />}
    </div>
  );
}

