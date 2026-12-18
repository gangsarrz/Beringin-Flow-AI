import { Suspense } from "react";
import { PoApp } from "@/components/PoApp";

export default function Home() {
  return (
    <Suspense fallback={<p className="py-20 text-center text-sm text-ink3">Memuat…</p>}>
      <PoApp />
    </Suspense>
  );
}
