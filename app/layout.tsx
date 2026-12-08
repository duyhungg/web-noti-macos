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
    default: "Notch Space — Native Dynamic Island for macOS",
    template: "%s · Notch Space",
  },
  description:
    "100% Native Swift 6 Dynamic Island for macOS: Live Synced Lyrics, Apple-style 16-segment HUDs, Thermal & Fan Control (M1–M4), Vietnamese Lunar Calendar, Clipboard History, Quick Notes, AirDrop File Shelf & Camera Mirror.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    title: "Notch Space — Native Dynamic Island for macOS",
    description:
      "Turn your MacBook Notch into a true Dynamic Island. Download the latest release or browse all versions.",
    siteName: "Notch Space",
  },
  twitter: {
    card: "summary_large_image",
    title: "Notch Space — Native Dynamic Island for macOS",
    description:
      "100% Native Swift 6 Dynamic Island for macOS with Live Lyrics, 16-segment HUDs, Fan Control & more.",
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
