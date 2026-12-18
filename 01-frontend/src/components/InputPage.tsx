"use client";

import { useState } from "react";
import type { Order } from "@/lib/types";
import OnSiteForm from "./OnSiteForm";
import WaPreview from "./WaPreview";

export default function InputPage({
  orders,
  refresh,
  notify,
}: {
  orders: Order[];
  refresh: () => void;
  notify: (msg: string, tone?: "ok" | "error") => void;
}) {
  const [tab, setTab] = useState<"wa" | "onsite">("wa");
  const cls = (active: boolean) =>
    `min-h-11 flex-1 rounded-lg px-2 text-sm font-semibold ${active ? "bg-orange-600 text-white" : "text-stone-700"}`;
  return (
    <div className="space-y-4">
      <div className="flex gap-1 rounded-xl bg-stone-200 p-1" role="tablist">
        <button role="tab" aria-selected={tab === "wa"} onClick={() => setTab("wa")} className={cls(tab === "wa")}>
          Pesan WhatsApp (Pratinjau AI)
        </button>
        <button role="tab" aria-selected={tab === "onsite"} onClick={() => setTab("onsite")} className={cls(tab === "onsite")}>
          Pesanan Langsung (On-Site)
        </button>
      </div>
      {tab === "wa" ? (
        <WaPreview orders={orders} onSaved={refresh} notify={notify} />
      ) : (
        <OnSiteForm onSaved={refresh} notify={notify} />
      )}
    </div>
  );
}
