export interface GitSpaceAsset {
  fileName: string;
  sizeBytes: number;
  downloadUrl: string;
  downloadCount: number;
}

export interface GitSpaceReleaseInfo {
  repo: string;
  hasPublishedRelease: boolean;
  tag: string | null;
  publishedAt: string | null;
  releasePageUrl: string;
  macDmg: GitSpaceAsset | null;
  winExe: GitSpaceAsset | null;
  winMsi: GitSpaceAsset | null;
}

interface RawGitHubAsset {
  name: string;
  size: number;
  download_count: number;
  browser_download_url: string;
}

interface RawGitHubRelease {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  html_url: string;
  assets: RawGitHubAsset[];
}

const DEFAULT_GITSPACE_REPO = "duyhungg/gitspace";

function toAsset(raw: RawGitHubAsset | undefined): GitSpaceAsset | null {
  if (!raw) return null;
  return {
    fileName: raw.name,
    sizeBytes: raw.size,
    downloadUrl: raw.browser_download_url,
    downloadCount: raw.download_count,
  };
}

export async function getGitSpaceRelease(): Promise<GitSpaceReleaseInfo> {
  const repo = process.env.GITSPACE_GITHUB_REPO?.trim() || DEFAULT_GITSPACE_REPO;
  const fallbackUrl = `https://github.com/${repo}/releases`;

  const fallback: GitSpaceReleaseInfo = {
    repo,
    hasPublishedRelease: false,
    tag: null,
    publishedAt: null,
    releasePageUrl: fallbackUrl,
    macDmg: null,
    winExe: null,
    winMsi: null,
  };

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "notch-space-web/1.1",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/repos/${repo}/releases?per_page=10`,
      {
        headers,
        next: { revalidate: 300, tags: ["gitspace-releases"] },
      }
    );

    if (!res.ok) {
      return fallback;
    }

    const releases = (await res.json()) as RawGitHubRelease[];
    const published = releases.filter((r) => !r.draft);
    const latest =
      published.find((r) => !r.prerelease) ?? published[0] ?? null;

    if (!latest) {
      return fallback;
    }

    const macDmg = toAsset(
      latest.assets.find((a) => /universal.*\.dmg$/i.test(a.name)) ??
        latest.assets.find((a) => /\.dmg$/i.test(a.name))
    );
    const winExe = toAsset(
      latest.assets.find((a) => /setup\.exe$/i.test(a.name)) ??
        latest.assets.find((a) => /\.exe$/i.test(a.name))
    );
    const winMsi = toAsset(
      latest.assets.find((a) => /\.msi$/i.test(a.name))
    );

    return {
      repo,
      hasPublishedRelease: true,
      tag: latest.tag_name,
      publishedAt: (latest.published_at || "").slice(0, 10) || null,
      releasePageUrl: latest.html_url || fallbackUrl,
      macDmg,
      winExe,
      winMsi,
    };
  } catch {
    return fallback;
  }
}
