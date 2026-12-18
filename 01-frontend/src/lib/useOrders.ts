"use client";

import { useCallback, useEffect, useState } from "react";
import { repo } from "./data";
import { LOCAL_KEY } from "./data/local";
import type { Order } from "./types";

/** Memuat pesanan, polling tiap 5 detik, dan sinkron antar tab (mode lokal). */
export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<Date | null>(null);

  const refresh = useCallback(async () => {
    try {
      const data = await repo.list();
      setOrders(data);
      setError(null);
      setLastSync(new Date());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal memuat pesanan");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(refresh, 0);
    const poll = setInterval(refresh, 5000);
    const onStorage = (e: StorageEvent) => {
      if (e.key === LOCAL_KEY) refresh();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      clearTimeout(first);
      clearInterval(poll);
      window.removeEventListener("storage", onStorage);
    };
  }, [refresh]);

  return { orders, loading, error, lastSync, refresh };
}

/** Jam sekarang yang diperbarui tiap 30 detik (untuk sorotan "segera diambil"). */
export function useNow(intervalMs = 30000): Date {
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}
