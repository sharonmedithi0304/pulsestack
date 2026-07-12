import { NextRequest, NextResponse } from "next/server";
import { runSearch } from "@/lib/aggregate";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const a = req.nextUrl.searchParams.get("a")?.trim();
  const b = req.nextUrl.searchParams.get("b")?.trim();

  if (!a || !b) {
    return NextResponse.json({ error: "Both `a` and `b` query params are required" }, { status: 400 });
  }

  const [left, right] = await Promise.all([runSearch(a), runSearch(b)]);
  return NextResponse.json({ left, right });
}
