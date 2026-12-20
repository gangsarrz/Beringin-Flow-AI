"use client";

import { Loader2, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { LiveClock } from "@/components/layout/LiveClock";
import { APP_ROUTES, ROLE_DEFAULT_ROUTE, ROLE_LABELS } from "@/lib/constants";
import { useAuth } from "@/providers/AuthProvider";

export function Header() {
    const { user, logout } = useAuth();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const homeHref = user ? ROLE_DEFAULT_ROUTE[user.role] : APP_ROUTES.LOGIN;

    async function handleLogout() {
        setIsLoggingOut(true);
        try {
            await logout();
        } catch {
            toast.error("Sesi lokal diakhiri, namun gagal menghubungi server.");
        } finally {
            setIsLoggingOut(false);
        }
    }

    return (
        <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur print:hidden">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
                <Link href={homeHref} className="flex min-w-0 items-center gap-3">
                    <Image
                        src="/images/brand/logo-header.webp"
                        alt="Logo Sate Beringin Pak Mail"
                        width={36}
                        height={36}
                        priority
                        className="h-9 w-9 shrink-0 rounded-lg object-contain"
                    />
                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold leading-tight text-foreground">
                            Sate Beringin Pak Mail
                        </p>
                        <p className="truncate text-[11px] text-muted-foreground">
                            Operasional Antrean &amp; Kasir
                        </p>
                    </div>
                </Link>

                <div className="flex items-center gap-3">
                    <LiveClock />

                    {user && (
                        <div className="flex items-center gap-2 border-l border-border pl-3">
                            <div className="hidden text-right leading-tight sm:block">
                                <p className="max-w-[140px] truncate text-xs font-semibold text-foreground">
                                    {user.displayName}
                                </p>
                                <span className="inline-block rounded-full border border-orange-200 bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">
                                    {ROLE_LABELS[user.role]}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={() => void handleLogout()}
                                disabled={isLoggingOut}
                                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
                                title="Keluar dari akun"
                            >
                                {isLoggingOut ? (
                                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                    <LogOut className="h-3.5 w-3.5" />
                                )}
                                <span className="hidden sm:inline">Keluar</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}