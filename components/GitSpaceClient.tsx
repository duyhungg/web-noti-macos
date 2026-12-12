"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileDiff,
  FolderGit2,
  GitBranch,
  GitCommitHorizontal,
  History,
  Laptop,
  Monitor,
  RotateCcw,
  Terminal,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { useLocale } from "@/components/LocaleProvider";
import { Navbar } from "@/components/Navbar";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import type { GitSpaceReleaseInfo } from "@/lib/gitspace-releases";
import { formatBytes } from "@/lib/releases";
import type { ReleaseItem } from "@/types/release";

interface GitSpaceClientProps {
  latestNotchRelease: ReleaseItem | null;
  gitSpaceRelease: GitSpaceReleaseInfo;
}

interface DemoDiffLine {
  id: number;
  kind: "context" | "deletion" | "addition";
  oldLine: string;
  newLine: string;
  code: string;
}

const INITIAL_DIFF_LINES: DemoDiffLine[] = [
  { id: 0, kind: "context", oldLine: "41", newLine: "41", code: "pub fn build_partial_hunk_patch(file: &FileDiff, hunk_idx: usize) -> GitResult<String> {" },
  { id: 1, kind: "deletion", oldLine: "42", newLine: "", code: '    let args = ["apply", "--cached"];' },
  { id: 2, kind: "addition", oldLine: "", newLine: "42", code: "    // Use --unidiff-zero so single-line patches apply cleanly on macOS & Windows" },
  { id: 3, kind: "addition", oldLine: "", newLine: "43", code: '    let args = ["apply", "--cached", "--unidiff-zero", "-"];' },
  { id: 4, kind: "context", oldLine: "43", newLine: "44", code: "    Ok(recalculate_hunk_header(file, hunk_idx))" },
];

const DEMO_COMMITS = [
  {
    oid: "9f4b2c1",
    subject: "Merge branch 'feature/hunk-staging' into main",
    author: "Duy Hung",
    time: "12m ago",
    lane: 0,
    color: "#3b82f6",
    isMerge: true,
    badges: [
      { label: "HEAD", tone: "blue" },
      { label: "main", tone: "green" },
    ],
  },
  {
    oid: "7a1d0e8",
    subject: "feat(diff): interactive hunk & line-level staging patcher",
    author: "Duy Hung",
    time: "1h ago",
    lane: 1,
    color: "#30D158",
    isMerge: false,
    badges: [{ label: "feature/hunk-staging", tone: "green" }],
  },
  {
    oid: "4c8e11b",
    subject: "feat(queue): per-repo mutex lock eliminating .git/index.lock races",
    author: "Duy Hung",
    time: "3h ago",
    lane: 0,
    color: "#3b82f6",
    isMerge: false,
    badges: [{ label: "origin/main", tone: "purple" }],
  },
  {
    oid: "1b0a99f",
    subject: "chore: initialize Rust + Tauri v2 workspace for macOS & Windows",
    author: "Duy Hung",
    time: "1d ago",
    lane: 0,
    color: "#3b82f6",
    isMerge: false,
    badges: [{ label: "v0.1.0", tone: "amber" }],
  },
] as const;

const QUARANTINE_CMD = 'xattr -cr "/Applications/Git Space.app"';

export function GitSpaceClient({
  latestNotchRelease,
  gitSpaceRelease,
}: GitSpaceClientProps) {
  const { locale, t } = useLocale();
  const gs = t.gitSpace;

  const macDownloadUrl = gitSpaceRelease.macDmg?.downloadUrl ?? gitSpaceRelease.releasePageUrl;
  const winExeDownloadUrl = gitSpaceRelease.winExe?.downloadUrl ?? gitSpaceRelease.releasePageUrl;
  const winMsiDownloadUrl = gitSpaceRelease.winMsi?.downloadUrl ?? gitSpaceRelease.releasePageUrl;
  const versionSuffix = gitSpaceRelease.tag ? ` ${gitSpaceRelease.tag}` : "";

  const [previewTab, setPreviewTab] = useState<"working-copy" | "history">("working-copy");
  const [selectedLines, setSelectedLines] = useState<number[]>([2, 3]);
  const [stagedCount, setStagedCount] = useState(1);
  const [unstagedLines, setUnstagedLines] = useState<DemoDiffLine[]>(INITIAL_DIFF_LINES);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const toggleLine = (id: number) => {
    setSelectedLines((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyStage = (lineIds: number[] | "all") => {
    const idsToStage =
      lineIds === "all"
        ? unstagedLines
            .filter((l) => l.kind === "addition" || l.kind === "deletion")
            .map((l) => l.id)
        : lineIds;

    if (idsToStage.length === 0) return;

    setUnstagedLines((prev) => prev.filter((l) => !idsToStage.includes(l.id)));
    setSelectedLines([]);
    setStagedCount((prev) => prev + 1);
    setToast(gs.stagedDoneToast);
    window.setTimeout(() => setToast(null), 2400);
  };

  const resetPreview = () => {
    setUnstagedLines(INITIAL_DIFF_LINES);
    setSelectedLines([2, 3]);
    setStagedCount(1);
    setToast(null);
  };

  const handleCopyMacCmd = async () => {
    try {
      await navigator.clipboard.writeText(QUARANTINE_CMD);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS context
    }
  };

  const hasRemainingChanges = unstagedLines.some(
    (l) => l.kind === "addition" || l.kind === "deletion"
  );

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7]">
      <Navbar latestRelease={latestNotchRelease} />

      <main className="relative overflow-hidden">
        {/* Subtle radial glow matching Notch Space dark aesthetic */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(59,130,246,0.18),transparent_70%)]"
        />

        {/* HERO */}
        <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 font-mono text-[11px] font-medium tracking-wide text-blue-300">
              <GitBranch className="h-3.5 w-3.5 text-[#30D158]" />
              <span>{gs.badge}</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-6xl sm:leading-[1.05]">
              {gs.titleLine1}
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-[#f5f5f7] to-emerald-400 bg-clip-text text-transparent">
                {gs.titleLine2}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#8e8e93] sm:text-base">
              {gs.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={macDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#f5f5f7] px-4 text-xs font-semibold text-black transition-colors hover:bg-white sm:text-sm"
              >
                <Download className="h-4 w-4" />
                <span>
                  {gs.ctaMac}
                  {versionSuffix}
                </span>
              </a>
              <a
                href={winExeDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-500/15 px-4 text-xs font-semibold text-blue-100 transition-colors hover:border-blue-400/60 hover:bg-blue-500/25 sm:text-sm"
              >
                <Download className="h-4 w-4 text-blue-300" />
                <span>
                  {gs.ctaWin}
                  {versionSuffix}
                </span>
              </a>
              <a
                href={gitSpaceRelease.releasePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/[0.1] px-3.5 text-xs font-medium text-[#8e8e93] transition-colors hover:border-white/25 hover:text-[#f5f5f7]"
              >
                <span>GitHub Releases</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-500">
              <span>{gitSpaceRelease.repo}</span>
              <span>·</span>
              <span>
                {gitSpaceRelease.hasPublishedRelease && gitSpaceRelease.tag
                  ? `${locale === "vi" ? "Bản mới nhất" : "Latest"}: ${gitSpaceRelease.tag}${
                      gitSpaceRelease.publishedAt ? ` (${gitSpaceRelease.publishedAt})` : ""
                    }`
                  : locale === "vi"
                  ? "Tự động đồng bộ từ GitHub Releases"
                  : "Auto-synced from GitHub Releases"}
              </span>
            </div>
          </div>

          {/* INTERACTIVE LIVE PREVIEW WINDOW */}
          <div className="mx-auto mt-12 max-w-5xl">
            <p className="mb-3 text-center font-mono text-[11px] text-[#8e8e93]">
              {gs.simulatorHint}
            </p>

            <Tilt3DCard maxTilt={2.5} glareOpacity={0.08} className="rounded-2xl">
              <div className="overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0b0f16] shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
                {/* Window Chrome + Repo Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#070a0f] px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px]">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#121824] px-2.5 py-1 text-[#f5f5f7]">
                        <FolderGit2 className="h-3 w-3 text-blue-400" />
                        git-space
                      </span>
                      <span className="hidden items-center gap-1.5 rounded-md px-2.5 py-1 text-zinc-500 sm:inline-flex">
                        <FolderGit2 className="h-3 w-3" />
                        notch-space
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="inline-flex rounded-md border border-white/[0.08] bg-black/50 p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setPreviewTab("working-copy")}
                        className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                          previewTab === "working-copy"
                            ? "bg-blue-600 text-white"
                            : "text-[#8e8e93] hover:text-white"
                        }`}
                      >
                        <FileDiff className="h-3 w-3" />
                        <span>{gs.tabWorkingCopy}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewTab("history")}
                        className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                          previewTab === "history"
                            ? "bg-blue-600 text-white"
                            : "text-[#8e8e93] hover:text-white"
                        }`}
                      >
                        <History className="h-3 w-3" />
                        <span>{gs.tabCommitGraph}</span>
                      </button>
                    </div>

                    <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-emerald-300 md:inline-flex">
                      <Terminal className="h-3 w-3" />
                      System Git 2.39.5
                    </span>
                  </div>
                </div>

                {/* Window Body */}
                {previewTab === "working-copy" ? (
                  <div className="grid grid-cols-1 md:grid-cols-[230px_1fr]">
                    {/* Left File Status Pane */}
                    <div className="flex flex-col justify-between border-b border-white/[0.08] bg-[#0d121b] p-3 md:border-b-0 md:border-r">
                      <div className="space-y-4">
                        <div>
                          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            <span>{gs.stagedLabel}</span>
                            <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-400">
                              {stagedCount}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 rounded bg-white/[0.03] px-2 py-1.5 font-mono text-[11px] text-zinc-300">
                            <span className="rounded bg-amber-500/20 px-1 text-[10px] font-bold text-amber-300">
                              M
                            </span>
                            <span className="truncate">crates/git-engine/runner.rs</span>
                          </div>
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                            <span>{gs.unstagedLabel}</span>
                            <span className="rounded bg-white/10 px-1.5 py-0.5 text-zinc-300">
                              {hasRemainingChanges ? 1 : 0}
                            </span>
                          </div>
                          {hasRemainingChanges ? (
                            <div className="flex items-center gap-2 rounded border border-blue-500/40 bg-blue-500/15 px-2 py-1.5 font-mono text-[11px] text-white">
                              <span className="rounded bg-amber-500/20 px-1 text-[10px] font-bold text-amber-300">
                                M
                              </span>
                              <span className="truncate">crates/git-engine/diff.rs</span>
                            </div>
                          ) : (
                            <div className="rounded bg-white/[0.02] px-2 py-2 font-mono text-[11px] text-zinc-500">
                              Working tree clean.
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-3">
                        <div className="rounded border border-white/[0.08] bg-black/50 px-2.5 py-2 font-mono text-[11px] text-zinc-400">
                          {gs.commitPlaceholder}
                        </div>
                        <div className="flex items-center justify-between rounded bg-blue-600/90 px-3 py-1.5 text-[11px] font-semibold text-white">
                          <span className="inline-flex items-center gap-1.5">
                            <GitCommitHorizontal className="h-3.5 w-3.5" />
                            {gs.commitBtn}
                          </span>
                          <span className="font-mono text-[10px] opacity-80">⌘↵</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Interactive Diff & Hunk/Line Stager */}
                    <div className="flex flex-col bg-[#090d14]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#111927] px-3.5 py-2 font-mono text-[11px]">
                        <span className="text-blue-300">
                          @@ -41,3 +41,4 @@ crates/git-engine/src/diff.rs
                        </span>

                        <div className="flex items-center gap-2">
                          {hasRemainingChanges ? (
                            <>
                              {selectedLines.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => applyStage(selectedLines)}
                                  className="rounded bg-blue-600 px-2.5 py-1 text-[10.5px] font-semibold text-white transition-colors hover:bg-blue-500 cursor-pointer"
                                >
                                  {gs.stageSelected} ({selectedLines.length})
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => applyStage("all")}
                                className="rounded border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[10.5px] text-zinc-200 transition-colors hover:bg-white/[0.1] cursor-pointer"
                              >
                                {gs.stageHunk}
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={resetPreview}
                              className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[10.5px] text-zinc-200 transition-colors hover:bg-white/[0.1] cursor-pointer"
                            >
                              <RotateCcw className="h-3 w-3" />
                              <span>{gs.resetDemo}</span>
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="overflow-x-auto py-1 font-mono text-[11.5px] leading-6">
                        {unstagedLines.map((line) => {
                          const isChange = line.kind === "addition" || line.kind === "deletion";
                          const isSelected = selectedLines.includes(line.id);
                          const bgClass =
                            line.kind === "addition"
                              ? "bg-emerald-500/12 text-emerald-200"
                              : line.kind === "deletion"
                              ? "bg-rose-500/12 text-rose-200"
                              : "text-zinc-400";

                          return (
                            <div
                              key={line.id}
                              onClick={() => isChange && toggleLine(line.id)}
                              className={`grid grid-cols-[34px_34px_20px_1fr] px-2 ${bgClass} ${
                                isChange ? "cursor-pointer hover:brightness-125" : ""
                              } ${
                                isSelected
                                  ? "shadow-[inset_3px_0_0_#3b82f6] brightness-125"
                                  : ""
                              }`}
                            >
                              <span className="select-none pr-2 text-right text-zinc-600">
                                {line.oldLine}
                              </span>
                              <span className="select-none pr-2 text-right text-zinc-600">
                                {line.newLine}
                              </span>
                              <span className="select-none text-center opacity-70">
                                {line.kind === "addition"
                                  ? "+"
                                  : line.kind === "deletion"
                                  ? "-"
                                  : " "}
                              </span>
                              <span className="whitespace-pre pr-4">{line.code}</span>
                            </div>
                          );
                        })}
                      </div>

                      {toast && (
                        <div className="flex items-center gap-2 border-t border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 font-mono text-[11px] text-emerald-300">
                          <Check className="h-3.5 w-3.5" />
                          <span>{toast}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Commit Graph Swimlane Preview */
                  <div className="bg-[#090d14] p-3 sm:p-4">
                    <div className="relative overflow-x-auto">
                      {/* Swimlane SVG overlay aligned to 44px rows */}
                      <svg
                        aria-hidden="true"
                        width="56"
                        height={DEMO_COMMITS.length * 44}
                        className="pointer-events-none absolute left-0 top-0"
                      >
                        {/* Main vertical trunk (lane 0: x=18) */}
                        <line x1="18" y1="22" x2="18" y2="154" stroke="#3b82f6" strokeWidth="2.2" />
                        {/* Merge curve from row 0 lane 0 to row 1 lane 1 (x=40) */}
                        <path
                          d="M 18 22 C 18 44, 40 44, 40 66"
                          fill="none"
                          stroke="#30D158"
                          strokeWidth="2.2"
                        />
                        {/* Branch-out curve from row 1 lane 1 back to row 2 lane 0 */}
                        <path
                          d="M 40 66 C 40 88, 18 88, 18 110"
                          fill="none"
                          stroke="#30D158"
                          strokeWidth="2.2"
                        />
                        {/* Commit nodes */}
                        {DEMO_COMMITS.map((c, idx) => {
                          const cx = c.lane === 0 ? 18 : 40;
                          const cy = idx * 44 + 22;
                          return (
                            <circle
                              key={c.oid}
                              cx={cx}
                              cy={cy}
                              r={c.isMerge ? 5.5 : 4.5}
                              fill={c.isMerge ? "#090d14" : c.color}
                              stroke={c.color}
                              strokeWidth="2.4"
                            />
                          );
                        })}
                      </svg>

                      <div className="divide-y divide-white/[0.05]">
                        {DEMO_COMMITS.map((commit) => (
                          <div
                            key={commit.oid}
                            className="flex h-[44px] items-center justify-between gap-3 pl-16 pr-2 text-xs transition-colors hover:bg-white/[0.03]"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              {commit.badges.map((b) => (
                                <span
                                  key={b.label}
                                  className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                                    b.tone === "blue"
                                      ? "border border-blue-500/40 bg-blue-500/20 text-blue-300"
                                      : b.tone === "green"
                                      ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                                      : b.tone === "purple"
                                      ? "border border-purple-500/40 bg-purple-500/15 text-purple-300"
                                      : "border border-amber-500/40 bg-amber-500/15 text-amber-300"
                                  }`}
                                >
                                  {b.label}
                                </span>
                              ))}
                              <span className="truncate text-[#f5f5f7]">{commit.subject}</span>
                            </div>

                            <div className="hidden shrink-0 items-center gap-5 font-mono text-[11px] text-zinc-500 sm:flex">
                              <span>{commit.author}</span>
                              <span className="text-zinc-400">{commit.oid}</span>
                              <span className="w-14 text-right">{commit.time}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Tilt3DCard>
          </div>

          {/* SPECS STRIP */}
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 sm:grid-cols-4">
            {gs.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <div className="font-mono text-[10px] tracking-wider text-zinc-500">
                  {spec.label}
                </div>
                <div className="mt-1.5 text-2xl font-semibold tracking-tight text-[#f5f5f7]">
                  {spec.value}
                </div>
                <div className="mt-1 text-xs text-[#8e8e93]">{spec.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CORE ARCHITECTURE FEATURES */}
        <section className="border-t border-white/[0.08] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-blue-400">
                {gs.featuresEyebrow}
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl">
                {gs.featuresTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#8e8e93] sm:text-base">
                {gs.featuresSubtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {gs.features.map((feat) => (
                <Tilt3DCard
                  key={feat.title}
                  maxTilt={4.5}
                  glareOpacity={0.1}
                  className="h-full rounded-2xl"
                >
                  <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                    <span className="w-fit rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10.5px] text-blue-300">
                      {feat.tag}
                    </span>
                    <h3 className="mt-4 text-base font-semibold tracking-[-0.02em] text-[#f5f5f7]">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#8e8e93] sm:text-[13px]">
                      {feat.desc}
                    </p>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          </div>
        </section>

        {/* PLATFORMS & INSTALL */}
        <section id="platforms" className="border-t border-white/[0.08] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-400">
                {gs.platformsEyebrow}
              </div>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-4xl">
                {gs.platformsTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#8e8e93] sm:text-base">
                {gs.platformsSubtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* macOS Card */}
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Laptop className="h-5 w-5 text-[#f5f5f7]" />
                    <h3 className="text-base font-semibold text-[#f5f5f7]">{gs.macTitle}</h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10.5px] text-zinc-300">
                    {gs.macBadge}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#8e8e93] sm:text-[13px]">
                  {gs.macDesc}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={macDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#f5f5f7] px-3.5 text-xs font-semibold text-black transition-colors hover:bg-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>
                      {locale === "vi" ? "Tải bản macOS (.dmg)" : "Download macOS (.dmg)"}
                      {gitSpaceRelease.macDmg
                        ? ` · ${formatBytes(gitSpaceRelease.macDmg.sizeBytes)}`
                        : ""}
                    </span>
                  </a>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 font-mono text-[10.5px] text-zinc-500">
                    {gs.macCmdLabel}
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-black px-3 py-2 font-mono text-xs text-emerald-300">
                    <code className="overflow-x-auto">{QUARANTINE_CMD}</code>
                    <button
                      type="button"
                      onClick={handleCopyMacCmd}
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-white/10 bg-white/[0.05] px-2 py-1 text-[11px] text-zinc-300 transition-colors hover:bg-white/[0.1] cursor-pointer"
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

              {/* Windows Card */}
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Monitor className="h-5 w-5 text-blue-400" />
                    <h3 className="text-base font-semibold text-[#f5f5f7]">{gs.winTitle}</h3>
                  </div>
                  <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10.5px] text-blue-300">
                    {gs.winBadge}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#8e8e93] sm:text-[13px]">
                  {gs.winDesc}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={winExeDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-lg bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>
                      {locale === "vi" ? "Tải Windows (.exe)" : "Download Windows (.exe)"}
                      {gitSpaceRelease.winExe
                        ? ` · ${formatBytes(gitSpaceRelease.winExe.sizeBytes)}`
                        : ""}
                    </span>
                  </a>
                  <a
                    href={winMsiDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-[#f5f5f7] transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                  >
                    <Download className="h-3.5 w-3.5 text-zinc-400" />
                    <span>
                      {locale === "vi" ? "Tải gói .msi" : "Download .msi"}
                      {gitSpaceRelease.winMsi
                        ? ` · ${formatBytes(gitSpaceRelease.winMsi.sizeBytes)}`
                        : ""}
                    </span>
                  </a>
                </div>

                <div className="mt-4 rounded-lg border border-white/[0.08] bg-black/70 px-3.5 py-3 font-mono text-[11.5px] text-zinc-400">
                  {gs.winNote}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ROADMAP */}
        <section className="border-t border-white/[0.08] py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              {gs.roadmapEyebrow}
            </div>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#f5f5f7] sm:text-3xl">
              {gs.roadmapTitle}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {gs.roadmapSteps.map((step, idx) => (
                <div
                  key={step.phase}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-zinc-400">{step.phase}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                        idx === 0
                          ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                          : idx === 1
                          ? "border border-blue-500/35 bg-blue-500/10 text-blue-300"
                          : "border border-white/10 bg-white/[0.04] text-zinc-400"
                      }`}
                    >
                      {step.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-[#f5f5f7] sm:text-base">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#8e8e93]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
