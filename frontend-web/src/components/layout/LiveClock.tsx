"use client";

import { Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { formatDateWib, formatTimeWib } from "@/lib/format";

export function LiveClock() {
    const [now, setNow] = useState<Date | null>(null);

    useEffect(() => {
        setNow(new Date());
        const timer = window.setInterval(() => setNow(new Date()), 1_000);
        return () => window.clearInterval(timer);
    }, []);

    return (
        <div
            className="hidden sm:flex items-center gap-2 rounded-md border border-border bg-muted/60 px-2.5 py-1 text-xs text-muted-foreground"
            aria-label="Waktu Indonesia Barat saat ini"
        >
            <Clock className="h-3.5 w-3.5 text-brand" />
            <span className="font-mono font-medium tabular-nums text-foreground">
                {now ? `${formatTimeWib(now, true)} WIB` : "--:--:-- WIB"}
            </span>
            <span className="hidden md:inline text-border">|</span>
            <span className="hidden md:inline">
                {now ? formatDateWib(now) : "Memuat..."}
            </span>
        </div>
    );
}