"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
  Tag,
} from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import { formatBytes, formatReleaseDate } from "@/lib/releases";
import type { ReleaseItem } from "@/types/release";

interface ReleaseCardProps {
  release: ReleaseItem;
  defaultExpanded?: boolean;
}

export function ReleaseCard({
  release,
  defaultExpanded = false,
}: ReleaseCardProps) {
  const { locale, t } = useLocale();
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [copiedSha, setCopiedSha] = useState(false);

  const hasChangelog =
    release.changelog.added.length > 0 ||
    release.changelog.improved.length > 0 ||
    release.changelog.fixed.length > 0;

  const copySha = async () => {
    if (!release.sha256) return;
    try {
      await navigator.clipboard.writeText(release.sha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <article
      id={`release-${release.version}`}
      className={`glass-card rounded-3xl p-6 transition ${
        release.isLatest ? "ring-1 ring-sky-400/35" : ""
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-lg font-bold text-white">
              <Tag className="h-4 w-4 text-sky-400" />
              {release.tag}
            </span>

            {release.isLatest && (
              <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300 ring-1 ring-sky-400/30">
                {t.releases.latestBadge}
              </span>
            )}

            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                release.channel === "stable"
                  ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/25"
                  : "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/25"
              }`}
            >
              {release.channel === "stable" ? t.releases.stable : t.releases.beta}
            </span>

            <span className="text-xs text-zinc-500">
              {formatReleaseDate(release.releaseDate, locale)}
            </span>
          </div>

          <h2 className="text-base font-semibold text-zinc-100">
            {release.name}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
            {release.summary[locale]}
          </p>
        </div>

        {/* Download Action */}
        <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
              release.isLatest
                ? "bg-white text-zinc-950 hover:bg-zinc-200"
                : "border border-white/15 bg-white/[0.06] text-white hover:bg-white/[0.12]"
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.releases.downloadBtn}</span>
          </a>

          {release.releasePageUrl && (
            <a
              href={release.releasePageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 text-[11px] text-zinc-500 transition hover:text-zinc-300"
            >
              <span>GitHub Release</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {/* Metadata Pills */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4 text-xs">
        <span className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-zinc-300">
          {release.fileName}
        </span>
        <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-zinc-400">
          {t.releases.sizeLabel}:{" "}
          <strong className="font-mono text-zinc-200">
            {formatBytes(release.fileSizeBytes)}
          </strong>
        </span>
        <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-zinc-400">
          {t.releases.macosLabel}:{" "}
          <strong className="font-mono text-zinc-200">
            macOS {release.minMacOS}
          </strong>
        </span>
        <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-zinc-400">
          {t.releases.archLabel}:{" "}
          <strong className="font-mono text-zinc-200">
            {release.arch === "universal" ? "Universal" : "Apple Silicon (arm64)"}
          </strong>
        </span>
        {typeof release.downloadCount === "number" && (
          <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-zinc-400">
            {t.releases.downloadsLabel}:{" "}
            <strong className="font-mono text-zinc-200">
              {release.downloadCount.toLocaleString()}
            </strong>
          </span>
        )}
      </div>

      {/* SHA-256 Checksum */}
      {release.sha256 && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-black/45 px-3.5 py-2">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
            <span className="shrink-0 text-[11px] font-medium text-zinc-400">
              {t.releases.shaLabel}:
            </span>
            <code className="truncate font-mono text-[11px] text-zinc-300">
              {release.sha256}
            </code>
          </div>
          <button
            type="button"
            onClick={copySha}
            className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[11px] font-medium text-zinc-200 transition hover:bg-white/20 cursor-pointer"
          >
            {copiedSha ? (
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
      )}

      {/* Expandable Changelog */}
      {hasChangelog && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 transition hover:text-sky-200 cursor-pointer"
          >
            {expanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
            <span>
              Changelog ({release.changelog.added.length + release.changelog.improved.length + release.changelog.fixed.length})
            </span>
          </button>

          {expanded && (
            <div className="mt-3 space-y-4 rounded-2xl border border-white/[0.07] bg-black/35 p-4 text-sm">
              {release.changelog.added.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    {t.releases.added}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-zinc-300">
                    {release.changelog.added.map((line, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {release.changelog.improved.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                    {t.releases.improved}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-zinc-300">
                    {release.changelog.improved.map((line, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {release.changelog.fixed.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    {t.releases.fixed}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-zinc-300">
                    {release.changelog.fixed.map((line, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
