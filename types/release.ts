export type Locale = "vi" | "en";

export type ReleaseChannel = "stable" | "beta";

export type ReleaseArch = "arm64" | "universal";

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface ReleaseChangelog {
  added: string[];
  improved: string[];
  fixed: string[];
}

export interface ReleaseItem {
  version: string;
  tag: string;
  name: string;
  channel: ReleaseChannel;
  releaseDate: string;
  minMacOS: string;
  arch: ReleaseArch;
  fileName: string;
  fileSizeBytes: number;
  sha256?: string;
  downloadUrl: string;
  releasePageUrl?: string;
  downloadCount?: number;
  isLatest: boolean;
  summary: LocalizedText;
  changelog: ReleaseChangelog;
}

export interface ReleasesPayload {
  source: "github" | "manifest";
  repo?: string;
  fetchedAt: string;
  latestStable: ReleaseItem | null;
  releases: ReleaseItem[];
}
