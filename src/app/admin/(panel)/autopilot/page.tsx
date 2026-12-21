import { AutopilotManager } from "@/components/admin/AutopilotManager";
import { getAutopilotSettings, getHoursSinceLastPost } from "@/lib/autopilot";

export const dynamic = "force-dynamic";

export default async function AdminAutopilotPage() {
  const [settings, hoursSinceLastPost] = await Promise.all([
    getAutopilotSettings(),
    getHoursSinceLastPost(),
  ]);

  return (
    <AutopilotManager
      initial={settings}
      hasGeminiKey={Boolean(process.env.GEMINI_API_KEY?.trim())}
      hasCronSecret={Boolean(process.env.CRON_SECRET?.trim())}
      hoursSinceLastPost={hoursSinceLastPost}
    />
  );
}
