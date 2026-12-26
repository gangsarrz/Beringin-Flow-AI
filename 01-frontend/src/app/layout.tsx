import type { Metadata } from "next";
import { Public_Sans, JetBrains_Mono } from "next/font/google";
import { AppStoreProvider } from "@/store/AppStoreContext";
import { ToastContainer } from "@/components/ui/ToastContainer";
import "./globals.css";

const publicSans = Public_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
    variable: "--font-public-sans",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--font-jetbrains-mono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Sate Beringin Pak Mail — Sistem Manajemen Pesanan Terpadu",
    description: "Sistem Manajemen Pesanan Terpadu Real-Time untuk Sate Beringin Pak Mail Salatiga.",
    icons: {
        icon: "/assets/brand/favicon.jpg",
        shortcut: "/assets/brand/favicon.jpg",
        apple: "/assets/brand/favicon.jpg",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="id" className={`light ${publicSans.variable} ${jetbrainsMono.variable}`}>
            <body className="min-h-screen font-sans antialiased selection:bg-brand selection:text-brand-foreground">
                <AppStoreProvider>
                    {children}
                    <ToastContainer />
                </AppStoreProvider>
            </body>
        </html>
    );
}