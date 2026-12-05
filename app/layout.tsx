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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dynamic-noti.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DynamicNoti — Native Dynamic Island for macOS",
    template: "%s · DynamicNoti",
  },
  description:
    "100% Native Swift 6 Dynamic Island for macOS: Live Synced Lyrics, Apple-style 16-segment HUDs, Vietnamese Lunar Calendar, Clipboard History, Quick Notes, AirDrop File Shelf, Camera Mirror & System Monitor.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    title: "DynamicNoti — Native Dynamic Island for macOS",
    description:
      "Turn your MacBook Notch into a true Dynamic Island. Download the latest release or browse all versions.",
    siteName: "DynamicNoti",
  },
  twitter: {
    card: "summary_large_image",
    title: "DynamicNoti — Native Dynamic Island for macOS",
    description:
      "100% Native Swift 6 Dynamic Island for macOS with Live Lyrics, 16-segment HUDs, Lunar Calendar & more.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[#05060a] text-[#f4f6fb] selection:bg-sky-500/30 selection:text-sky-200">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
