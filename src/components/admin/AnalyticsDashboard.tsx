"use client";

import { useState } from "react";
import type { AnalyticsSummary } from "@/lib/analytics";

function ListCard({ title, rows }: { title: string; rows: { label: string; value: string | number; pct: number }[] }) {
  return (
    <div className="adm-card">
      <div className="adm-kpi-l" style={{ marginBottom: 16 }}>
        {title}
      </div>
      {rows.length === 0 ? (
        <p style={{ color: "var(--ink-3)", fontSize: 13 }}>No data in this range yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {rows.map((r) => (
            <div key={r.label}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                <span style={{ color: "var(--ink-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "75%" }}>
                  {r.label}
                </span>
                <span style={{ fontFamily: "var(--mono)", color: "var(--ink)" }}>{r.value}</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${Math.max(4, r.pct)}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AnalyticsDashboard({ initial }: { initial: AnalyticsSummary }) {
  const [data, setData] = useState(initial);
  const [days, setDays] = useState(initial.days);
  const [loading, setLoading] = useState(false);

  const changeRange = async (d: number) => {
    setDays(d);
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/analytics?days=${d}`);
      if (res.ok) setData(await res.json());
    } finally {
      setLoading(false);
    }
  };

  const maxViews = Math.max(1, ...data.daily.map((d) => d.pageviews));
  const maxPage = Math.max(1, ...data.topPages.map((p) => p.views));
  const maxRef = Math.max(1, ...data.topReferrers.map((r) => r.count));
  const maxCountry = Math.max(1, ...data.countries.map((c) => c.count));
  const maxDevice = Math.max(1, ...data.devices.map((d) => d.count));

  return (
    <>
      <div className="adm-head">
        <div>
          <h1 className="adm-title">Visitor Analytics</h1>
          <div className="adm-sub">First-party · Cookie-free · Last {days} days {loading ? "· refreshing…" : ""}</div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {[1, 7, 30, 90].map((d) => (
            <button
              key={d}
              type="button"
              className={`adm-btn${days === d ? " primary" : ""}`}
              style={{ padding: "7px 14px", fontSize: 12 }}
              onClick={() => changeRange(d)}
            >
              {d === 1 ? "24h" : `${d}d`}
            </button>
          ))}
        </div>
      </div>

      <div className="adm-kpis">
        <div className="adm-card">
          <div className="adm-kpi-l">Live visitors (5m)</div>
          <div className="adm-kpi-v live">{data.totals.liveVisitors5m}</div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Unique visitors</div>
          <div className="adm-kpi-v">{data.totals.visitors}</div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Pageviews</div>
          <div className="adm-kpi-v">{data.totals.pageviews}</div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Avg blog read depth</div>
          <div className="adm-kpi-v">{data.totals.avgReadDepth}%</div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Key actions</div>
          <div className="adm-kpi-v">{data.totals.conversions}</div>
        </div>
      </div>

      <div className="adm-card" style={{ marginBottom: 24 }}>
        <div className="adm-kpi-l" style={{ marginBottom: 16 }}>
          Daily Pageviews
        </div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${data.daily.length}, minmax(4px, 1fr))`, gap: 4, alignItems: "end", height: 140 }}>
          {data.daily.map((d) => {
            const h = Math.max(4, Math.round((d.pageviews / maxViews) * 100));
            return (
              <div key={d.date} title={`${d.date}: ${d.pageviews} views (${d.visitors} visitors)`} style={{ height: "100%", display: "flex", alignItems: "flex-end" }}>
                <div style={{ width: "100%", height: `${h}%`, background: d.pageviews > 0 ? "var(--live)" : "var(--line)", borderRadius: 3 }} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="adm-grid-2">
        <ListCard
          title="Top Pages"
          rows={data.topPages.map((p) => ({
            label: p.path,
            value: `${p.views} (${p.visitors}u)`,
            pct: Math.round((p.views / maxPage) * 100),
          }))}
        />
        <ListCard
          title="Top Traffic Sources / Referrers"
          rows={data.topReferrers.map((r) => ({
            label: r.source,
            value: r.count,
            pct: Math.round((r.count / maxRef) * 100),
          }))}
        />
        <ListCard
          title="Countries"
          rows={data.countries.map((c) => ({
            label: c.country,
            value: c.count,
            pct: Math.round((c.count / maxCountry) * 100),
          }))}
        />
        <ListCard
          title="Devices"
          rows={data.devices.map((d) => ({
            label: d.device,
            value: d.count,
            pct: Math.round((d.count / maxDevice) * 100),
          }))}
        />
      </div>

      <div className="adm-grid-2">
        <div className="adm-card" style={{ padding: 0, overflowX: "auto" }}>
          <div style={{ padding: "18px 20px 10px" }} className="adm-kpi-l">
            Blog Performance &amp; Read Depth
          </div>
          <table className="adm-table">
            <thead>
              <tr>
                <th>Post</th>
                <th>Views</th>
                <th>Avg Depth</th>
              </tr>
            </thead>
            <tbody>
              {data.topPosts.map((p) => (
                <tr key={p.slug}>
                  <td>{p.title}</td>
                  <td style={{ fontFamily: "var(--mono)" }}>{p.views}</td>
                  <td style={{ fontFamily: "var(--mono)", color: "var(--live)" }}>{p.avgReadDepth}%</td>
                </tr>
              ))}
              {data.topPosts.length === 0 && (
                <tr>
                  <td colSpan={3} style={{ color: "var(--ink-3)", textAlign: "center", padding: 28 }}>
                    No article reads recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <ListCard
          title="Conversions & Actions"
          rows={data.conversions.map((c) => ({
            label: c.label,
            value: c.count,
            pct: 100,
          }))}
        />
      </div>
    </>
  );
}
