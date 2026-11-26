import "server-only";
import { supabaseAdmin, type AnalyticsEventRow } from "@/lib/supabase";
import { plainTitle } from "./posts";

export type AnalyticsSummary = {
  days: number;
  totals: {
    visitors: number;
    pageviews: number;
    liveVisitors5m: number;
    avgReadDepth: number;
    conversions: number;
  };
  daily: { date: string; visitors: number; pageviews: number }[];
  topPages: { path: string; views: number; visitors: number }[];
  topPosts: { slug: string; title: string; views: number; avgReadDepth: number }[];
  topReferrers: { source: string; count: number }[];
  countries: { country: string; count: number }[];
  cities: { city: string; count: number }[];
  devices: { device: string; count: number }[];
  browsers: { browser: string; count: number }[];
  conversions: { label: string; count: number }[];
};

export async function getAnalyticsSummary(days = 30): Promise<AnalyticsSummary> {
  const safeDays = Math.min(90, Math.max(1, days));
  const sinceIso = new Date(Date.now() - safeDays * 86_400_000).toISOString();
  const fiveMinAgoIso = new Date(Date.now() - 5 * 60_000).toISOString();

  const [eventsRes, liveRes, postsRes] = await Promise.all([
    supabaseAdmin.from("events").select("*").gte("created_at", sinceIso).limit(50000),
    supabaseAdmin.from("events").select("visitor_id").gte("created_at", fiveMinAgoIso),
    supabaseAdmin.from("posts").select("slug, title"),
  ]);

  const rows = (eventsRes.data as AnalyticsEventRow[] | null) ?? [];
  const liveVisitors5m = new Set(((liveRes.data as { visitor_id: string }[] | null) ?? []).map((r) => r.visitor_id)).size;
  const postTitleMap = new Map(
    (((postsRes.data as { slug: string; title: string }[] | null) ?? [])).flatMap((p) => [
      [`/blog/${p.slug}`, plainTitle(p.title)],
      [`/journal/${p.slug}`, plainTitle(p.title)],
    ]),
  );

  const uniqueVisitors = new Set<string>();
  let pageviews = 0;
  let conversionTotal = 0;
  const readDepths: number[] = [];

  const dailyMap = new Map<string, { visitors: Set<string>; pageviews: number }>();
  for (let i = safeDays - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86_400_000).toISOString().slice(0, 10);
    dailyMap.set(d, { visitors: new Set(), pageviews: 0 });
  }

  const pageMap = new Map<string, { views: number; visitors: Set<string> }>();
  const postReads = new Map<string, number[]>();
  const refMap = new Map<string, number>();
  const countryMap = new Map<string, number>();
  const cityMap = new Map<string, number>();
  const deviceMap = new Map<string, number>();
  const browserMap = new Map<string, number>();
  const convMap = new Map<string, number>();

  for (const r of rows) {
    if (r.type === "pageview") {
      pageviews++;
      uniqueVisitors.add(r.visitor_id);

      const dayKey = new Date(r.created_at).toISOString().slice(0, 10);
      const dayEntry = dailyMap.get(dayKey);
      if (dayEntry) {
        dayEntry.visitors.add(r.visitor_id);
        dayEntry.pageviews++;
      }

      const pEntry = pageMap.get(r.path) ?? { views: 0, visitors: new Set() };
      pEntry.views++;
      pEntry.visitors.add(r.visitor_id);
      pageMap.set(r.path, pEntry);

      const source = r.utm_source || r.ref_host || "Direct";
      refMap.set(source, (refMap.get(source) ?? 0) + 1);

      const ctry = r.country || "Unknown";
      countryMap.set(ctry, (countryMap.get(ctry) ?? 0) + 1);

      if (r.city) cityMap.set(r.city, (cityMap.get(r.city) ?? 0) + 1);

      const dev = r.device || "desktop";
      deviceMap.set(dev, (deviceMap.get(dev) ?? 0) + 1);

      const br = r.browser || "Other";
      browserMap.set(br, (browserMap.get(br) ?? 0) + 1);
    } else if (r.type === "read" && typeof r.value === "number") {
      readDepths.push(r.value);
      const list = postReads.get(r.path) ?? [];
      list.push(r.value);
      postReads.set(r.path, list);
    } else if (r.type === "click" && r.label) {
      conversionTotal++;
      convMap.set(r.label, (convMap.get(r.label) ?? 0) + 1);
    }
  }

  const daily = Array.from(dailyMap.entries()).map(([date, v]) => ({
    date,
    visitors: v.visitors.size,
    pageviews: v.pageviews,
  }));

  const topPages = Array.from(pageMap.entries())
    .map(([path, v]) => ({ path, views: v.views, visitors: v.visitors.size }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 12);

  const topPosts = Array.from(pageMap.entries())
    .filter(([path]) => (path.startsWith("/blog/") && path !== "/blog" && path !== "/blog/rss.xml") || (path.startsWith("/journal/") && path !== "/journal"))
    .map(([path, v]) => {
      const depths = postReads.get(path) ?? [];
      const avgReadDepth = depths.length ? Math.round(depths.reduce((s, n) => s + n, 0) / depths.length) : 0;
      const slug = path.replace(/^\/(blog|journal)\//, "");
      return {
        slug,
        title: postTitleMap.get(path) || slug,
        views: v.views,
        avgReadDepth,
      };
    })
    .sort((a, b) => b.views - a.views)
    .slice(0, 10);

  const sortMap = <K extends string>(m: Map<string, number>, keyName: K) =>
    Array.from(m.entries())
      .map(([k, count]) => ({ [keyName]: k, count }) as Record<K, string> & { count: number })
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

  const avgReadDepth = readDepths.length ? Math.round(readDepths.reduce((s, n) => s + n, 0) / readDepths.length) : 0;

  return {
    days: safeDays,
    totals: {
      visitors: uniqueVisitors.size,
      pageviews,
      liveVisitors5m,
      avgReadDepth,
      conversions: conversionTotal,
    },
    daily,
    topPages,
    topPosts,
    topReferrers: sortMap(refMap, "source"),
    countries: sortMap(countryMap, "country"),
    cities: sortMap(cityMap, "city"),
    devices: sortMap(deviceMap, "device"),
    browsers: sortMap(browserMap, "browser"),
    conversions: sortMap(convMap, "label"),
  };
}
