import { NextResponse } from "next/server";
import { z } from "zod";
import { SITE } from "@/lib/site";
import { isMissingTableError, supabaseAdmin } from "@/lib/supabase";

const schema = z.object({
  type: z.enum(["ask", "contact", "waitlist", "newsletter", "booking"]),
  name: z.string().max(120).optional(),
  email: z.string().email().max(200).optional(),
  subject: z.string().max(240).optional(),
  message: z.string().max(5000).optional(),
  meta: z.record(z.string(), z.unknown()).optional(),
  botcheck: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    const data = parsed.data;
    if (data.botcheck && data.botcheck.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const { data: inserted, error } = await supabaseAdmin
      .from("submissions")
      .insert({
        type: data.type,
        name: data.name ?? null,
        email: data.email ?? null,
        subject: data.subject ?? null,
        message: data.message ?? null,
        meta: data.meta ?? null,
        status: "new",
      })
      .select("id")
      .single();

    if (error && !isMissingTableError(error)) {
      console.error("Submission insert error:", error);
    }

    // Best-effort non-blocking Web3Forms notification for key leads
    if (SITE.web3formsKey && (data.type === "ask" || data.type === "waitlist" || data.type === "contact")) {
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject: `[${data.type.toUpperCase()}] ${data.subject || "New submission on dakshsuthar.com"}`,
          from_name: data.name || "dakshsuthar.com",
          email: data.email || "no-reply@dakshsuthar.com",
          message: data.message || "(No message body)",
        }),
      }).catch(() => {});
    }

    return NextResponse.json({ ok: true, id: inserted?.id ?? null });
  } catch {
    return NextResponse.json({ error: "Failed to save submission" }, { status: 500 });
  }
}
