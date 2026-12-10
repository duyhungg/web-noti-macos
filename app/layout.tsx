import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LocaleProvider } from "@/components/LocaleProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://notch-space.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Notch Space — Your Notch. Your Space.",
    template: "%s · Notch Space",
  },
  description:
    "Dynamic Island for macOS: Live Synced Lyrics, Apple-style 16-segment HUDs, Thermal & Fan Control for Apple Silicon M-series Macs, Vietnamese Lunar Calendar, Clipboard History, Quick Notes, AirDrop File Shelf & Camera Mirror.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    title: "Notch Space — Your Notch. Your Space.",
    description:
      "Turn your MacBook Notch into a true Dynamic Island. Download the latest release or browse all versions.",
    siteName: "Notch Space",
  },
  twitter: {
    card: "summary_large_image",
    title: "Notch Space — Your Notch. Your Space.",
    description:
      "Dynamic Island for macOS with Live Lyrics, 16-segment HUDs, Fan Control for M-series Macs & more.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-black text-[#f5f5f7] selection:bg-white/20 selection:text-white">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
