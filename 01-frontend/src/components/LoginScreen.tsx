"use client";

import { useState } from "react";
import { getDb } from "@/lib/data/client";
import { Field, btn, cx, inputCls } from "./ui";

/** Satu akun bersama untuk keluarga/pegawai. Akun dibuat pemilik di dashboard Supabase (pendaftaran umum dimatikan). */
export function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Isi email dan kata sandi");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const { error: err } = await getDb().auth.signInWithPassword({ email: email.trim(), password });
      if (err) setError(err.status && err.status >= 500 ? "Server sedang bermasalah, coba lagi sebentar" : "Email atau kata sandi salah");
    } catch {
      setError("Tidak bisa terhubung ke server. Cek sinyal internet lalu coba lagi.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center px-5">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ember">Sate Beringin Pak Mail</p>
      <h1 className="mb-1 text-[26px] font-bold tracking-tight">Pesanan PO</h1>
      <p className="mb-6 text-sm text-ink2">Masuk dulu untuk melihat dan mencatat pesanan.</p>
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <Field label="Email" htmlFor="l-email">
          <input id="l-email" type="email" autoComplete="username" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Kata sandi" htmlFor="l-pass" error={error ?? undefined}>
          <input id="l-pass" type="password" autoComplete="current-password" className={inputCls} value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!error || undefined} />
        </Field>
        <button type="submit" disabled={busy} className={cx(btn.primary, "w-full")} data-testid="login">
          {busy ? "Masuk…" : "Masuk"}
        </button>
      </form>
    </main>
  );
}
