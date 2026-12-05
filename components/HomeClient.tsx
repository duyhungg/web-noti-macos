"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Camera,
  Check,
  ClipboardCheck,
  Copy,
  Cpu,
  Download,
  Layers,
  Music2,
  Sliders,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { IslandSimulator } from "@/components/IslandSimulator";
import { useLocale } from "@/components/LocaleProvider";
import { Navbar } from "@/components/Navbar";
import { formatBytes } from "@/lib/releases";
import type { ReleasesPayload } from "@/types/release";

const FEATURE_ICONS = [Music2, Sliders, ClipboardCheck, Calendar, Camera, Cpu];
const FEATURE_ACCENTS = [
  "text-sky-400 bg-sky-400/10 border-sky-400/20",
  "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  "text-violet-400 bg-violet-400/10 border-violet-400/20",
  "text-rose-400 bg-rose-400/10 border-rose-400/20",
  "text-amber-400 bg-amber-400/10 border-amber-400/20",
  "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
];

const GATEKEEPER_CMD = "xattr -cr /Applications/DynamicNoti.app";

export function HomeClient({ payload }: { payload: ReleasesPayload }) {
  const { t } = useLocale();
  const [copiedCmd, setCopiedCmd] = useState(false);

  const latest = payload.latestStable;

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(GATEKEEPER_CMD);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      // Fallback ignored in unsupported contexts
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),rgba(139,92,246,0.08)_42%,transparent_72%)]"
      />

      <Navbar latestRelease={latest} />

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-14 text-center sm:px-6 sm:pt-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
            {t.hero.titleLine1}{" "}
            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              {t.hero.titleLine2}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {t.hero.subtitle}
          </p>

          {/* Primary Download & Version Picker CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {latest ? (
              <a
                href={latest.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_40px_rgba(255,255,255,0.2)] transition hover:bg-zinc-200"
              >
                <Download className="h-4 w-4" />
                <span>
                  {t.hero.downloadLatest} ({latest.tag})
                </span>
              </a>
            ) : (
              <Link
                href="/releases"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <Download className="h-4 w-4" />
                <span>{t.hero.downloadLatest}</span>
              </Link>
            )}

            <Link
              href="/releases"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Layers className="h-4 w-4 text-sky-400" />
              <span>
                {t.hero.allVersions} ({payload.releases.length})
              </span>
              <ArrowRight className="h-4 w-4 text-zinc-400" />
            </Link>
          </div>

          {latest && (
            <p className="mt-3.5 font-mono text-xs text-zinc-500">
              {latest.fileName} · {formatBytes(latest.fileSizeBytes)} · {t.hero.metaPrefix}{" "}
              {latest.minMacOS} · {latest.arch === "universal" ? "Universal" : t.hero.metaArch}
            </p>
          )}

          {/* Interactive MacBook Dynamic Island Simulator */}
          <IslandSimulator />
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-400">
              {t.features.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.features.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {t.features.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((item, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              const accent = FEATURE_ACCENTS[idx % FEATURE_ACCENTS.length];
              return (
                <article
                  key={item.title}
                  className="glass-card glass-card-hover rounded-2xl p-6 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* First-Launch Gatekeeper Install Guide */}
        <section id="install" className="mx-auto max-w-4xl px-4 pb-24 pt-6 sm:px-6">
          <div className="glass-card rounded-3xl p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
              {t.install.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.install.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {t.install.subtitle}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <h3 className="text-sm font-semibold text-white">
                  {t.install.step1Title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {t.install.step1Desc}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <h3 className="text-sm font-semibold text-white">
                  {t.install.step2Title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {t.install.step2Desc}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#07090f] px-3 py-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <code className="truncate font-mono text-xs text-emerald-300">
                      {GATEKEEPER_CMD}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={copyCommand}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-white/20 cursor-pointer"
                  >
                    {copiedCmd ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>{t.install.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{t.install.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
