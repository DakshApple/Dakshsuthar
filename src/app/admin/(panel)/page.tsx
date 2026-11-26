import Link from "next/link";
import { getAnalyticsSummary } from "@/lib/analytics";
import { getAllPostsAdmin, plainTitle } from "@/lib/posts";
import { checkSupabaseSchemaReady, mapSubmissionRow, supabaseAdmin, type RawSubmissionRow } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const schemaReady = await checkSupabaseSchemaReady();

  const [analytics, allPosts, inboxRes, unreadRes] = await Promise.all([
    getAnalyticsSummary(14),
    getAllPostsAdmin(),
    supabaseAdmin.from("submissions").select("*").order("created_at", { ascending: false }).limit(5),
    supabaseAdmin.from("submissions").select("*", { count: "exact", head: true }).eq("status", "new"),
  ]);

  const recentPosts = allPosts.slice(0, 5);
  const publishedCount = allPosts.filter((p) => p.status === "published").length;
  const recentInbox = ((inboxRes.data as RawSubmissionRow[] | null) ?? []).map(mapSubmissionRow);
  const unreadCount = Number(unreadRes.count ?? 0);
  const maxViews = Math.max(1, ...analytics.daily.map((d) => d.pageviews));

  return (
    <>
      <div className="adm-head">
        <div>
          <h1 className="adm-title">Command Center</h1>
          <div className="adm-sub">dakshsuthar.com · Supabase · last 14 days</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/admin/posts/new" className="adm-btn primary">
            + Write new post
          </Link>
        </div>
      </div>

      {!schemaReady && (
        <div className="adm-card" style={{ marginBottom: 24, borderColor: "rgba(255, 209, 102, .5)", color: "#ffd166" }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>One-time Supabase SQL setup needed</div>
          <p style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.6 }}>
            Your Supabase project and <strong>media</strong> storage bucket are connected, but the database tables (<code>posts</code>,{" "}
            <code>submissions</code>, <code>events</code>, <code>settings</code>) haven&apos;t been created yet. Open your{" "}
            <a
              href="https://supabase.com/dashboard/project/vrmwfynhzubkgmdaccts/sql/new"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#ffd166", textDecoration: "underline" }}
            >
              Supabase SQL Editor ↗
            </a>{" "}
            and paste &amp; run <code>supabase/schema.sql</code>.
          </p>
        </div>
      )}

      <div className="adm-kpis">
        <div className="adm-card">
          <div className="adm-kpi-l">Live now (5m)</div>
          <div className="adm-kpi-v live">{analytics.totals.liveVisitors5m}</div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Unique visitors (14d)</div>
          <div className="adm-kpi-v">{analytics.totals.visitors}</div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Pageviews (14d)</div>
          <div className="adm-kpi-v">{analytics.totals.pageviews}</div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Published posts</div>
          <div className="adm-kpi-v">
            {publishedCount}
            <span style={{ fontSize: 18, color: "var(--ink-3)" }}> / {allPosts.length}</span>
          </div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Unread inbox</div>
          <div className="adm-kpi-v">{unreadCount}</div>
        </div>
      </div>

      <div className="adm-card" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span className="adm-kpi-l">Traffic (last 14 days)</span>
          <Link href="/admin/analytics" style={{ fontSize: 12, color: "var(--ink-2)" }}>
            Full analytics →
          </Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${analytics.daily.length}, 1fr)`, gap: 6, alignItems: "end", height: 120 }}>
          {analytics.daily.map((d) => {
            const h = Math.max(4, Math.round((d.pageviews / maxViews) * 100));
            return (
              <div key={d.date} title={`${d.date}: ${d.pageviews} views / ${d.visitors} visitors`} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ width: "100%", height: `${h}%`, minHeight: 4, background: d.pageviews > 0 ? "var(--live)" : "var(--line)", borderRadius: 4 }} />
                <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--ink-4)" }}>{d.date.slice(8)}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="adm-grid-2">
        <div className="adm-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span className="adm-kpi-l">Recent posts</span>
            <Link href="/admin/posts" style={{ fontSize: 12, color: "var(--ink-2)" }}>
              All posts →
            </Link>
          </div>
          {recentPosts.length === 0 ? (
            <p style={{ color: "var(--ink-3)", fontSize: 13 }}>No posts yet.</p>
          ) : (
            recentPosts.map((p) => (
              <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 0", borderTop: "1px solid var(--line)" }}>
                <div style={{ minWidth: 0 }}>
                  <Link href={`/admin/posts/${p.id}`} style={{ fontWeight: 500, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {plainTitle(p.title)}
                  </Link>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)" }}>/{p.slug}</span>
                </div>
                <span className={`adm-pill ${p.status}`}>{p.status}</span>
              </div>
            ))
          )}
        </div>

        <div className="adm-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span className="adm-kpi-l">Recent inbox</span>
            <Link href="/admin/inbox" style={{ fontSize: 12, color: "var(--ink-2)" }}>
              Open inbox →
            </Link>
          </div>
          {recentInbox.length === 0 ? (
            <p style={{ color: "var(--ink-3)", fontSize: 13 }}>No submissions yet. Ask questions, waitlist signups &amp; contacts appear here.</p>
          ) : (
            recentInbox.map((s) => (
              <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 0", borderTop: "1px solid var(--line)" }}>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {s.email || s.subject || s.message || "Submission"}
                  </div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)" }}>
                    {s.type} · {s.createdAt.toLocaleDateString()}
                  </div>
                </div>
                <span className={`adm-pill ${s.status}`}>{s.status}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
