"use client";

import { useEffect, useRef, useState } from "react";
import { repo } from "@/lib/data";
import type { Role } from "@/lib/types";
import { useOrders } from "@/lib/useOrders";
import CashierPage from "./CashierPage";
import InputPage from "./InputPage";
import QueuePage from "./QueuePage";

type Tab = "input" | "antrean" | "kasir";

const ROLES: { key: Role; label: string }[] = [
  { key: "staf", label: "Staf" },
  { key: "dapur", label: "Dapur" },
  { key: "kasir", label: "Kasir" },
];

const TABS_BY_ROLE: Record<Role, Tab[]> = {
  staf: ["input", "antrean"],
  dapur: ["antrean"],
  kasir: ["kasir", "antrean"],
};

const TAB_LABEL: Record<Tab, string> = { input: "Input Pesanan", antrean: "Antrean Dapur", kasir: "Kasir" };
const TAB_ICON: Record<Tab, string> = { input: "📝", antrean: "🔥", kasir: "💵" };
const ROLE_KEY = "bf_role";

export default function AppShell() {
  const { orders, loading, error, lastSync, refresh } = useOrders();
  const [role, setRole] = useState<Role>("staf");
  const [tab, setTab] = useState<Tab>("input");
  const [toast, setToast] = useState<{ msg: string; tone: "ok" | "error" } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pulihkan peran terakhir (hanya di browser, sesudah render pertama).
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(ROLE_KEY) as Role | null;
        if (saved && TABS_BY_ROLE[saved]) {
          setRole(saved);
          setTab(TABS_BY_ROLE[saved][0]);
        }
      } catch {
        /* abaikan */
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  function chooseRole(r: Role) {
    setRole(r);
    setTab(TABS_BY_ROLE[r][0]);
    try {
      window.localStorage.setItem(ROLE_KEY, r);
    } catch {
      /* abaikan */
    }
  }

  function notify(msg: string, tone: "ok" | "error" = "ok") {
    setToast({ msg, tone });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3500);
  }

  const tabs = TABS_BY_ROLE[role];

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col">
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-extrabold leading-tight text-orange-700">Sate Beringin Pak Mail</h1>
            <p className="text-xs text-stone-500">
              Manajemen Pesanan · data: {repo.kind === "supabase" ? "Supabase" : "lokal (browser ini)"}
            </p>
          </div>
        </div>
        <div className="mt-2 flex gap-1 rounded-xl bg-stone-100 p-1" role="group" aria-label="Pilih peran">
          {ROLES.map((r) => (
            <button
              key={r.key}
              onClick={() => chooseRole(r.key)}
              aria-pressed={role === r.key}
              className={`min-h-11 flex-1 rounded-lg text-sm font-semibold ${role === r.key ? "bg-white text-orange-700 shadow-sm" : "text-stone-600"}`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1 px-4 pb-28 pt-4">
        {tab === "input" && <InputPage orders={orders} refresh={refresh} notify={notify} />}
        {tab === "antrean" && (
          <QueuePage orders={orders} role={role} loading={loading} error={error} lastSync={lastSync} refresh={refresh} notify={notify} />
        )}
        {tab === "kasir" && <CashierPage orders={orders} refresh={refresh} notify={notify} />}
      </main>

      {toast && (
        <div
          role="status"
          className={`fixed inset-x-4 top-3 z-[60] mx-auto max-w-md rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg ${toast.tone === "ok" ? "bg-green-700" : "bg-red-700"}`}
        >
          {toast.msg}
        </div>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white" aria-label="Navigasi utama">
        <div className="mx-auto flex max-w-2xl">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              aria-current={tab === t ? "page" : undefined}
              className={`flex min-h-16 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold ${tab === t ? "text-orange-700" : "text-stone-500"}`}
            >
              <span className="text-xl" aria-hidden>{TAB_ICON[t]}</span>
              {TAB_LABEL[t]}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
