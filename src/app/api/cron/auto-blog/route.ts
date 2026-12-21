import { NextResponse } from "next/server";
import { runAutopilotCycle } from "@/lib/autopilot";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (secret) {
    const auth = req.headers.get("authorization") || "";
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const result = await runAutopilotCycle({ force: false });
  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
