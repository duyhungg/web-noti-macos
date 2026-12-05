import { HomeClient } from "@/components/HomeClient";
import { getReleases } from "@/lib/releases";

export const revalidate = 300;

export default async function HomePage() {
  const payload = await getReleases();
  return <HomeClient payload={payload} />;
}
