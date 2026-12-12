import type { Metadata } from "next";
import { GitSpaceClient } from "@/components/GitSpaceClient";
import { getGitSpaceRelease } from "@/lib/gitspace-releases";
import { getReleases } from "@/lib/releases";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Git Space — Fast Git GUI Client for macOS & Windows",
  description:
    "Modern SourceTree-inspired Git GUI Client built with Rust + Tauri v2 for macOS & Windows. Ultra-lightweight (~20MB), 100% System Git compatible, with interactive Hunk/Line staging and 60fps Commit Graph.",
  openGraph: {
    title: "Git Space — Fast Git GUI Client for macOS & Windows",
    description:
      "Lightweight Rust + Web UI Git GUI Client for macOS and Windows with interactive Hunk/Line staging and 60fps Canvas Commit Graph.",
  },
};

export default async function GitSpacePage() {
  const [payload, gitSpaceRelease] = await Promise.all([
    getReleases(),
    getGitSpaceRelease(),
  ]);
  return (
    <GitSpaceClient
      latestNotchRelease={payload.latestStable}
      gitSpaceRelease={gitSpaceRelease}
    />
  );
}
