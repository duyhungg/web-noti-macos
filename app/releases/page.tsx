import type { Metadata } from "next";
import { ReleasesExplorer } from "@/components/ReleasesExplorer";
import { getReleases } from "@/lib/releases";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Releases & Version Archive",
  description:
    "Download the latest stable version of DynamicNoti for macOS or choose any previous version from the release archive with SHA-256 verification.",
};

export default async function ReleasesPage() {
  const payload = await getReleases();
  return <ReleasesExplorer payload={payload} />;
}
