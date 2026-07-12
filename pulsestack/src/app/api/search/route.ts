import { NextRequest, NextResponse } from "next/server";
import { runSearch } from "@/lib/aggregate";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q")?.trim();
  if (!query) {
    return NextResponse.json({ error: "Missing query param `q`" }, { status: 400 });
  }

  const result = await runSearch(query);
  return NextResponse.json(result);
}
