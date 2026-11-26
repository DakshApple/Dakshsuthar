import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { mapSubmissionRow, supabaseAdmin, type RawSubmissionRow } from "@/lib/supabase";

const patchSchema = z.object({
  status: z.enum(["new", "read", "done", "archived"]),
});

type Context = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, context: Context) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid status" }, { status: 400 });

  const { data, error } = await supabaseAdmin
    .from("submissions")
    .update({ status: parsed.data.status })
    .eq("id", numId)
    .select("*")
    .maybeSingle();

  if (error || !data) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ submission: mapSubmissionRow(data as RawSubmissionRow) });
}

export async function DELETE(_req: Request, context: Context) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  await supabaseAdmin.from("submissions").delete().eq("id", numId);
  return NextResponse.json({ ok: true });
}
