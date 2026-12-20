"use client";

import { Toaster } from "sonner";
import { AuthProvider } from "@/providers/AuthProvider";
import { QueryProvider } from "@/providers/QueryProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <QueryProvider>
            <AuthProvider>
                {children}
                <Toaster position="top-right" richColors closeButton />
            </AuthProvider>
        </QueryProvider>
    );
}