import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mapSubmissionRow, supabaseAdmin, type RawSubmissionRow } from "@/lib/supabase";

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const status = searchParams.get("status");

  let q = supabaseAdmin
    .from("submissions")
    .select("*")
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(200);

  if (type && ["ask", "contact", "waitlist", "newsletter", "booking"].includes(type)) {
    q = q.eq("type", type);
  }
  if (status && ["new", "read", "done", "archived"].includes(status)) {
    q = q.eq("status", status);
  }

  const { data, error } = await q;
  if (error || !data) return NextResponse.json({ submissions: [] });

  return NextResponse.json({
    submissions: (data as RawSubmissionRow[]).map(mapSubmissionRow),
  });
}
