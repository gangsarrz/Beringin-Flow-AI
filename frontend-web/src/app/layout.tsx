import type { Metadata } from "next";
import { JetBrains_Mono, Public_Sans } from "next/font/google";
import { AppProviders } from "@/providers/AppProviders";
import "./globals.css";

const publicSans = Public_Sans({
    subsets: ["latin"],
    variable: "--font-public-sans",
    display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains-mono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Sate Beringin Pak Mail — Antrean & Kasir",
    description: "Sistem operasional antrean dapur, pre-order WhatsApp AI, dan kasir.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="id"
            className={`${publicSans.variable} ${jetbrainsMono.variable}`}
        >
            <body className="min-h-screen bg-background text-foreground font-sans antialiased">
                <AppProviders>{children}</AppProviders>
            </body>
        </html>
    );
}