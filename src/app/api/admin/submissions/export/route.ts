import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { mapSubmissionRow, supabaseAdmin, type RawSubmissionRow } from "@/lib/supabase";

function csvCell(val: unknown): string {
  const str = String(val ?? "").replace(/"/g, '""');
  return `"${str}"`;
}

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const validType = type && ["ask", "contact", "waitlist", "newsletter", "booking"].includes(type);

  let q = supabaseAdmin.from("submissions").select("*").order("created_at", { ascending: false }).limit(5000);
  if (validType) q = q.eq("type", type);

  const { data } = await q;
  const rows = ((data as RawSubmissionRow[] | null) ?? []).map(mapSubmissionRow);

  const header = ["id", "type", "status", "name", "email", "subject", "message", "created_at"].join(",");
  const lines = rows.map((r) =>
    [
      csvCell(r.id),
      csvCell(r.type),
      csvCell(r.status),
      csvCell(r.name),
      csvCell(r.email),
      csvCell(r.subject),
      csvCell(r.message),
      csvCell(r.createdAt.toISOString()),
    ].join(","),
  );

  const csv = [header, ...lines].join("\n");
  const filename = validType ? `${type}-submissions.csv` : "all-submissions.csv";

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
