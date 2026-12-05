"use client";

import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";

export function Footer() {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#040508] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-zinc-400 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="font-semibold text-white">DynamicNoti</span>
          <span className="text-zinc-600">·</span>
          <span>{t.footer.tagline}</span>
        </div>

        <div className="flex items-center gap-5 text-xs">
          <Link href="/releases" className="transition hover:text-white">
            {t.footer.releasesLink}
          </Link>
          <a
            href="/api/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            {t.footer.apiLink}
          </a>
          <span className="text-zinc-600">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
