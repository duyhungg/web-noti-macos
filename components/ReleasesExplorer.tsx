"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Download, GitBranch, Search } from "lucide-react";
import { Footer } from "@/components/Footer";
import { useLocale } from "@/components/LocaleProvider";
import { Navbar } from "@/components/Navbar";
import { ReleaseCard } from "@/components/ReleaseCard";
import type { ReleaseChannel, ReleasesPayload } from "@/types/release";

type ChannelFilter = "all" | ReleaseChannel;

export function ReleasesExplorer({ payload }: { payload: ReleasesPayload }) {
  const { locale, t } = useLocale();
  const [channel, setChannel] = useState<ChannelFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedVersion, setSelectedVersion] = useState<string>(
    payload.latestStable?.version ?? payload.releases[0]?.version ?? ""
  );

  const selectedRelease = useMemo(
    () => payload.releases.find((r) => r.version === selectedVersion) ?? null,
    [payload.releases, selectedVersion]
  );

  const filteredReleases = useMemo(() => {
    const q = query.trim().toLowerCase();
    return payload.releases.filter((rel) => {
      if (channel !== "all" && rel.channel !== channel) return false;
      if (!q) return true;
      const haystack = [
        rel.version,
        rel.tag,
        rel.name,
        rel.summary.vi,
        rel.summary.en,
        ...rel.changelog.added,
        ...rel.changelog.improved,
        ...rel.changelog.fixed,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [payload.releases, channel, query]);

  return (
    <div className="relative min-h-screen">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.14),rgba(139,92,246,0.06)_45%,transparent_72%)]"
      />

      <Navbar latestRelease={payload.latestStable} />

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-12 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center text-xs font-medium text-zinc-400 transition hover:text-white"
        >
          {t.releases.backHome}
        </Link>

        {/* Header */}
        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-400">
              {t.releases.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.releases.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {t.releases.subtitle}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-zinc-400 sm:self-auto">
            <GitBranch className="h-3.5 w-3.5 text-emerald-400" />
            <span>
              {payload.source === "github"
                ? `${t.releases.sourceGithub} (${payload.repo})`
                : t.releases.sourceManifest}
            </span>
          </div>
        </div>

        {/* Quick Version Picker Bar */}
        {payload.releases.length > 0 && (
          <div className="glass-card mt-8 flex flex-col items-stretch justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center">
            <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
              <label
                htmlFor="quick-version-select"
                className="shrink-0 text-xs font-medium text-zinc-300"
              >
                {t.releases.quickPickLabel}
              </label>
              <select
                id="quick-version-select"
                value={selectedVersion}
                onChange={(e) => setSelectedVersion(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0a0d16] px-3 py-2 font-mono text-xs text-white outline-none focus:border-sky-400 sm:max-w-xs"
              >
                {payload.releases.map((rel) => (
                  <option key={rel.version} value={rel.version}>
                    {rel.tag} — {rel.channel === "stable" ? "Stable" : "Beta"} ({rel.releaseDate})
                    {rel.isLatest ? ` ★ ${t.releases.latestBadge}` : ""}
                  </option>
                ))}
              </select>
            </div>

            {selectedRelease && (
              <a
                href={selectedRelease.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <Download className="h-3.5 w-3.5" />
                <span>
                  {t.nav.download} {selectedRelease.tag}
                </span>
              </a>
            )}
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {(["all", "stable", "beta"] as const).map((item) => {
              const active = channel === item;
              const label =
                item === "all"
                  ? t.releases.allChannels
                  : item === "stable"
                    ? t.releases.stable
                    : t.releases.beta;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setChannel(item)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-white text-zinc-950"
                      : "border border-white/10 bg-white/[0.04] text-zinc-300 hover:bg-white/[0.08]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.releases.searchPlaceholder}
              aria-label={t.releases.searchPlaceholder}
              className="w-full rounded-full border border-white/12 bg-white/[0.04] py-2 pl-9 pr-4 text-xs text-white placeholder:text-zinc-500 outline-none focus:border-sky-400/60"
            />
          </div>
        </div>

        {/* Releases Timeline */}
        <div className="mt-8 space-y-5">
          {filteredReleases.length > 0 ? (
            filteredReleases.map((rel, idx) => (
              <ReleaseCard
                key={`${rel.tag}-${locale}`}
                release={rel}
                defaultExpanded={idx === 0}
              />
            ))
          ) : (
            <div className="glass-card rounded-2xl p-10 text-center text-sm text-zinc-400">
              {t.releases.noResults}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
