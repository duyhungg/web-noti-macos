"use client";

import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";

export function Footer() {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-black py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-[#8e8e93] sm:flex-row sm:items-center sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-semibold tracking-[-0.01em] text-[#f5f5f7]">
            Notch Space
          </span>
          <span className="text-zinc-700">/</span>
          <span>{t.footer.tagline}</span>
        </div>

        <div className="flex items-center gap-6 font-mono text-[11px]">
          <Link href="/git-space" className="transition-colors hover:text-[#f5f5f7]">
            {t.footer.gitSpaceLink}
          </Link>
          <Link href="/releases" className="transition-colors hover:text-[#f5f5f7]">
            {t.footer.releasesLink}
          </Link>
          <a
            href="/api/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f5f7]"
          >
            {t.footer.apiLink}
          </a>
          <span className="text-zinc-600">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
