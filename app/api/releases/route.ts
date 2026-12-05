import { NextResponse } from "next/server";
import { getReleases } from "@/lib/releases";

export const revalidate = 300;

export async function GET() {
  const payload = await getReleases();
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
    },
  });
}
