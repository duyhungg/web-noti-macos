"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import type { ReleaseItem } from "@/types/release";

interface NavbarProps {
  latestRelease: ReleaseItem | null;
}

export function Navbar({ latestRelease }: NavbarProps) {
  const { locale, toggleLocale, t } = useLocale();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          {/* Minimal Notch Hardware Mark */}
          <span
            aria-hidden="true"
            className="flex h-6 w-10 items-center justify-between rounded-full border border-white/15 bg-[#0a0a0c] px-1.5 transition-colors group-hover:border-white/30"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#30D158]" />
            <span className="h-1 w-2.5 rounded-full bg-white/40 transition-colors group-hover:bg-white/75" />
          </span>
          <span className="text-sm font-semibold tracking-[-0.02em] text-[#f5f5f7]">
            DynamicNoti
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-[13px] text-[#8e8e93] md:flex">
          <Link href="/#features" className="transition-colors hover:text-[#f5f5f7]">
            {t.nav.features}
          </Link>
          <Link href="/releases" className="transition-colors hover:text-[#f5f5f7]">
            {t.nav.releases}
          </Link>
          <Link href="/#install" className="transition-colors hover:text-[#f5f5f7]">
            {t.nav.install}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="inline-flex h-8 items-center rounded-md border border-white/[0.1] bg-white/[0.03] px-2.5 font-mono text-[11px] font-medium tracking-wider text-[#8e8e93] transition-colors hover:border-white/25 hover:text-[#f5f5f7] cursor-pointer"
          >
            <span className={locale === "vi" ? "text-white" : "text-zinc-500"}>VI</span>
            <span className="mx-1 text-zinc-700">/</span>
            <span className={locale === "en" ? "text-white" : "text-zinc-500"}>EN</span>
          </button>

          {latestRelease ? (
            <a
              href={latestRelease.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1 rounded-md bg-[#f5f5f7] px-3 text-xs font-semibold text-black transition-colors hover:bg-white"
            >
              <span>
                {t.nav.download} {latestRelease.tag}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <Link
              href="/releases"
              className="inline-flex h-8 items-center gap-1 rounded-md bg-[#f5f5f7] px-3 text-xs font-semibold text-black transition-colors hover:bg-white"
            >
              <span>{t.nav.download}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
