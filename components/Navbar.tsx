"use client";

import Link from "next/link";
import { Download, Globe } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import type { ReleaseItem } from "@/types/release";

interface NavbarProps {
  latestRelease: ReleaseItem | null;
}

export function Navbar({ latestRelease }: NavbarProps) {
  const { locale, toggleLocale, t } = useLocale();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#05060a]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-b from-[#171b2b] to-[#080a10] shadow-inner">
            <span className="h-2.5 w-5 rounded-full bg-black ring-1 ring-white/25 flex items-center justify-between px-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="h-1 w-1.5 rounded-full bg-sky-400" />
            </span>
          </span>
          <span className="text-base font-semibold tracking-tight text-white">
            DynamicNoti
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
          <Link href="/#features" className="transition hover:text-white">
            {t.nav.features}
          </Link>
          <Link href="/releases" className="transition hover:text-white">
            {t.nav.releases}
          </Link>
          <Link href="/#install" className="transition hover:text-white">
            {t.nav.install}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-sky-400" />
            <span>{locale === "vi" ? "VI" : "EN"}</span>
          </button>

          {latestRelease ? (
            <a
              href={latestRelease.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>
                {t.nav.download} {latestRelease.tag}
              </span>
            </a>
          ) : (
            <Link
              href="/releases"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.nav.download}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
