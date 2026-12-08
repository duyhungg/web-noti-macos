import manifestData from "@/data/releases.json";
import type {
  ReleaseArch,
  ReleaseChangelog,
  ReleaseItem,
  ReleasesPayload,
} from "@/types/release";

interface GitHubAsset {
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
}

interface GitHubRelease {
  tag_name: string;
  name: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  html_url: string;
  assets: GitHubAsset[];
}

const SAFE_DOWNLOAD_HOSTS = new Set([
  "github.com",
  "objects.githubusercontent.com",
  "release-assets.githubusercontent.com",
]);

function isSafeDownloadUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    if (SAFE_DOWNLOAD_HOSTS.has(parsed.hostname)) return true;
    // Allow custom Vercel Blob / R2 / user CDN if configured via manifest
    return parsed.hostname.endsWith(".vercel-storage.com") ||
      parsed.hostname.endsWith(".r2.dev") ||
      parsed.hostname.endsWith(".cloudfront.net");
  } catch {
    return false;
  }
}

function normalizeVersion(tag: string): string {
  return tag.replace(/^v/i, "").trim();
}

function extractSha256(body: string): string | undefined {
  const match = body.match(/\b([a-f0-9]{64})\b/i);
  return match ? match[1].toLowerCase() : undefined;
}

function extractMinMacOS(body: string): string {
  const match = body.match(/macOS\s+(\d+(?:\.\d+)?\+?)/i);
  return match ? match[1] : "14.0+";
}

function extractArch(fileName: string, body: string): ReleaseArch {
  const combined = `${fileName} ${body}`.toLowerCase();
  if (combined.includes("universal")) return "universal";
  return "arm64";
}

function parseMarkdownChangelog(body: string): ReleaseChangelog {
  const changelog: ReleaseChangelog = { added: [], improved: [], fixed: [] };
  if (!body.trim()) return changelog;

  let currentSection: keyof ReleaseChangelog = "added";
  const lines = body.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (/^#{1,4}\s+/.test(line)) {
      const heading = line.toLowerCase();
      if (heading.includes("fix") || heading.includes("sửa")) {
        currentSection = "fixed";
      } else if (
        heading.includes("improv") ||
        heading.includes("chang") ||
        heading.includes("cải tiến")
      ) {
        currentSection = "improved";
      } else {
        currentSection = "added";
      }
      continue;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      const item = bulletMatch[1].trim();
      // Skip raw sha256 checksum lines from changelog bullets
      if (!/sha-?256/i.test(item) && !/^[a-f0-9]{64}$/i.test(item)) {
        changelog[currentSection].push(item);
      }
    }
  }

  return changelog;
}

function extractSummary(body: string, fallbackName: string): string {
  const lines = body
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(
      (l) =>
        l.length > 0 &&
        !l.startsWith("#") &&
        !l.startsWith("-") &&
        !l.startsWith("*") &&
        !l.startsWith("```") &&
        !/sha-?256/i.test(l)
    );
  return lines[0] ?? fallbackName;
}

function pickPrimaryAsset(assets: GitHubAsset[]): GitHubAsset | undefined {
  return (
    assets.find((a) => /\.dmg$/i.test(a.name)) ??
    assets.find((a) => /\.zip$/i.test(a.name)) ??
    assets[0]
  );
}

function getFallbackReleases(): ReleasesPayload {
  const releases = (manifestData as ReleaseItem[]).map((item, idx) => ({
    ...item,
    isLatest: item.isLatest ?? idx === 0,
  }));
  const latestStable =
    releases.find((r) => r.channel === "stable") ?? releases[0] ?? null;

  return {
    source: "manifest",
    fetchedAt: new Date().toISOString(),
    latestStable,
    releases,
  };
}

export async function getReleases(): Promise<ReleasesPayload> {
  const repo = process.env.GITHUB_REPO?.trim();
  const isConfiguredRepo =
    Boolean(repo) &&
    repo !== "your-username/notch-space" &&
    repo !== "your-username/dynamic-noti" &&
    /^[\w.-]+\/[\w.-]+$/.test(repo!);

  if (!isConfiguredRepo || !repo) {
    return getFallbackReleases();
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "notch-space-web/1.1",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/releases?per_page=30`,
      {
        headers,
        next: { revalidate: 300, tags: ["releases"] },
      }
    );

    if (!res.ok) {
      return getFallbackReleases();
    }

    const rawReleases = (await res.json()) as GitHubRelease[];
    const published = rawReleases.filter((r) => !r.draft);

    if (published.length === 0) {
      return getFallbackReleases();
    }

    let foundLatestStable = false;

    const releases: ReleaseItem[] = published.map((rel) => {
      const asset = pickPrimaryAsset(rel.assets);
      const body = rel.body ?? "";
      const channel = rel.prerelease ? "beta" : "stable";
      const isLatest = channel === "stable" && !foundLatestStable;
      if (isLatest) foundLatestStable = true;

      const fileName =
        asset?.name ?? `NotchSpace-${normalizeVersion(rel.tag_name)}-macOS.zip`;
      const rawUrl = asset?.browser_download_url ?? rel.html_url;
      const downloadUrl = isSafeDownloadUrl(rawUrl) ? rawUrl : rel.html_url;
      const summaryText = extractSummary(body, rel.name || rel.tag_name);

      return {
        version: normalizeVersion(rel.tag_name),
        tag: rel.tag_name,
        name: rel.name || `Notch Space ${rel.tag_name}`,
        channel,
        releaseDate: (rel.published_at || new Date().toISOString()).slice(0, 10),
        minMacOS: extractMinMacOS(body),
        arch: extractArch(fileName, body),
        fileName,
        fileSizeBytes: asset?.size ?? 0,
        sha256: extractSha256(body),
        downloadUrl,
        releasePageUrl: rel.html_url,
        downloadCount: asset?.download_count,
        isLatest,
        summary: { vi: summaryText, en: summaryText },
        changelog: parseMarkdownChangelog(body),
      };
    });

    const latestStable =
      releases.find((r) => r.channel === "stable") ?? releases[0] ?? null;

    return {
      source: "github",
      repo,
      fetchedAt: new Date().toISOString(),
      latestStable,
      releases,
    };
  } catch {
    return getFallbackReleases();
  }
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "—";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let idx = 0;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  return `${value.toFixed(idx >= 2 ? 2 : 0)} ${units[idx]}`;
}

export function formatReleaseDate(isoDate: string, locale: "vi" | "en"): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
