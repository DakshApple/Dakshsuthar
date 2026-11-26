import { AnalyticsDashboard } from "@/components/admin/AnalyticsDashboard";
import { getAnalyticsSummary } from "@/lib/analytics";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  const initial = await getAnalyticsSummary(30);
  return <AnalyticsDashboard initial={initial} />;
}
