"use client";

import { useEffect, useState } from "react";
import { enablePush, pushState, type PushState } from "@/lib/push";
import type { InAppReminder } from "@/lib/reminders";
import { Sheet, btn, cx } from "./ui";

const PUSH_TEXT: Record<PushState, string> = {
  "tidak-didukung": "Browser ini belum mendukung notifikasi HP. Coba Chrome di Android atau pasang ke layar utama di iPhone.",
  "perlu-install": "Di iPhone, pasang dulu ke layar utama: tombol Bagikan lalu Tambah ke Layar Utama. Buka dari ikon itu, baru aktifkan notifikasi.",
  ditolak: "Izin notifikasi ditolak. Aktifkan lagi lewat pengaturan situs di browser.",
  belum: "Notifikasi HP belum aktif di perangkat ini.",
  aktif: "Notifikasi HP aktif di perangkat ini.",
  "server-belum": "Notifikasi HP butuh server (Supabase + kunci VAPID). Belum disiapkan, jadi pengingat hanya tampil di sini saat aplikasi dibuka.",
};

export function ReminderPanel({
  reminders,
  onOpenOrder,
  onClose,
}: {
  reminders: InAppReminder[];
  onOpenOrder: (id: string) => void;
  onClose: () => void;
}) {
  const [ps, setPs] = useState<PushState | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let live = true;
    pushState().then((s) => live && setPs(s));
    return () => {
      live = false;
    };
  }, []);

  return (
    <Sheet label="Pengingat" title="Pengingat" onClose={onClose}>
      <ul className="mb-5 flex flex-col gap-2" data-testid="reminder-list">
        {reminders.length === 0 && <li className="rounded-xl border border-dashed border-line-strong p-4 text-sm text-ink3">Belum ada pengingat. Ringkasan besok muncul setelah jam 09.00, ringkasan hari ini setelah jam 05.00, dan PO yang tinggal 1 jam lagi.</li>}
        {reminders.map((r) => (
          <li key={r.id} className={cx("rounded-xl border p-3", r.level === "urgent" ? "border-ember bg-ember-soft/60" : "border-line bg-card")}>
            <p className="font-semibold">{r.title}</p>
            <p className="mt-0.5 text-sm text-ink2">{r.body}</p>
            {r.orderId && (
              <button type="button" className={cx(btn.ghost, "mt-1 -ml-3")} onClick={() => onOpenOrder(r.orderId as string)}>
                Buka PO
              </button>
            )}
          </li>
        ))}
      </ul>

      <section className="rounded-xl border border-line bg-card p-3">
        <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-ink3">Notifikasi ke HP</h3>
        <p className="text-sm text-ink2" data-testid="push-status">
          {ps ? PUSH_TEXT[ps] : "Memeriksa…"}
        </p>
        <p className="mt-1 text-xs text-ink3">Jadwal: H-1 jam 09.00, hari-H jam 05.00, dan 1 jam sebelum ambil/antar.</p>
        {ps === "belum" && (
          <button
            type="button"
            className={cx(btn.primary, "mt-3 w-full")}
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              setErr(null);
              try {
                setPs(await enablePush());
              } catch (e) {
                setErr(e instanceof Error ? e.message : "Gagal mengaktifkan");
              } finally {
                setBusy(false);
              }
            }}
          >
            Aktifkan notifikasi di HP ini
          </button>
        )}
        {err && (
          <p role="alert" className="mt-2 text-xs font-medium text-ember-ink">
            {err}
          </p>
        )}
      </section>
    </Sheet>
  );
}
