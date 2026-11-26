import { NextResponse } from "next/server";
import { getAnalyticsSummary } from "@/lib/analytics";
import { getAdminSession } from "@/lib/auth";

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const days = Number(searchParams.get("days") || "30");
  const data = await getAnalyticsSummary(Number.isFinite(days) ? days : 30);
  return NextResponse.json(data);
}
