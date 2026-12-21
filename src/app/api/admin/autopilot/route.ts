import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import {
  getAutopilotSettings,
  getHoursSinceLastPost,
  runAutopilotCycle,
  saveAutopilotSettings,
} from "@/lib/autopilot";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const topicSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(3).max(160),
  keyword: z.string().min(2).max(120),
  category: z.string().min(2).max(60),
  angle: z.string().min(3).max(400),
  usedAt: z.string().nullable().optional(),
  postSlug: z.string().nullable().optional(),
});

const putSchema = z.object({
  enabled: z.boolean(),
  mode: z.enum(["published", "draft"]),
  cadenceHours: z.number().min(12).max(336),
  model: z.string().min(3).max(80),
  topics: z.array(topicSchema).max(200),
});

const postSchema = z.object({
  modeOverride: z.enum(["published", "draft"]).optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [settings, hoursSinceLastPost] = await Promise.all([
    getAutopilotSettings(),
    getHoursSinceLastPost(),
  ]);

  return NextResponse.json({
    settings,
    hoursSinceLastPost,
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY?.trim()),
    hasCronSecret: Boolean(process.env.CRON_SECRET?.trim()),
  });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = putSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid settings" }, { status: 400 });
    }
    const current = await getAutopilotSettings();
    const saved = await saveAutopilotSettings({
      ...parsed.data,
      runs: current.runs,
    });
    return NextResponse.json({ settings: saved });
  } catch {
    return NextResponse.json({ error: "Failed to save autopilot settings" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json().catch(() => ({}));
    const parsed = postSchema.safeParse(body);
    const result = await runAutopilotCycle({
      force: true,
      modeOverride: parsed.success ? parsed.data.modeOverride : undefined,
    });
    const settings = await getAutopilotSettings();
    return NextResponse.json({ ...result, settings }, { status: result.ok ? 200 : 500 });
  } catch {
    return NextResponse.json({ error: "Failed to run autopilot" }, { status: 500 });
  }
}
