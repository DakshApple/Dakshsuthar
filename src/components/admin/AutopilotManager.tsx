"use client";

import Link from "next/link";
import { useState } from "react";
import type { AutopilotSettings, AutopilotTopic } from "@/lib/autopilot";

type Props = {
  initial: AutopilotSettings;
  hasGeminiKey: boolean;
  hasCronSecret: boolean;
  hoursSinceLastPost: number | null;
};

export function AutopilotManager({ initial, hasGeminiKey, hasCronSecret, hoursSinceLastPost }: Props) {
  const [settings, setSettings] = useState<AutopilotSettings>(initial);
  const [saving, setSaving] = useState(false);
  const [running, setRunning] = useState<null | "published" | "draft">(null);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string; slug?: string } | null>(null);

  const [newTitle, setNewTitle] = useState("");
  const [newKeyword, setNewKeyword] = useState("");
  const [newCategory, setNewCategory] = useState("AI Industry");
  const [newAngle, setNewAngle] = useState("");

  const queuedCount = settings.topics.filter((t) => !t.usedAt).length;

  const save = async (next: AutopilotSettings = settings) => {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/autopilot", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled: next.enabled,
          mode: next.mode,
          cadenceHours: next.cadenceHours,
          model: next.model,
          topics: next.topics,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice({ type: "err", text: data.error || "Failed to save settings." });
        return;
      }
      setSettings(data.settings);
      setNotice({ type: "ok", text: "Autopilot settings saved." });
    } finally {
      setSaving(false);
    }
  };

  const triggerRun = async (modeOverride: "published" | "draft") => {
    setRunning(modeOverride);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/autopilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modeOverride }),
      });
      const data = await res.json();
      if (data.settings) setSettings(data.settings);
      if (!res.ok || !data.ok) {
        setNotice({ type: "err", text: data.error || "Autopilot run failed." });
        return;
      }
      setNotice({
        type: "ok",
        text: `${data.post.status === "published" ? "Published live" : "Saved draft"}: "${data.post.title}" (${data.post.words} words).`,
        slug: data.post.slug,
      });
    } finally {
      setRunning(null);
    }
  };

  const addTopic = () => {
    if (!newTitle.trim() || !newKeyword.trim() || !newAngle.trim()) return;
    const topic: AutopilotTopic = {
      id: `custom-${Date.now()}`,
      title: newTitle.trim(),
      keyword: newKeyword.trim(),
      category: newCategory,
      angle: newAngle.trim(),
    };
    const next = { ...settings, topics: [topic, ...settings.topics] };
    setSettings(next);
    setNewTitle("");
    setNewKeyword("");
    setNewAngle("");
    void save(next);
  };

  const removeTopic = (id: string) => {
    setSettings({ ...settings, topics: settings.topics.filter((t) => t.id !== id) });
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <h1 className="adm-title">AI Blog Autopilot</h1>
          <div className="adm-sub">Vercel Cron · Every alternate day at 9:00 AM IST · Gemini API</div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button type="button" className="adm-btn" disabled={running !== null || !hasGeminiKey} onClick={() => triggerRun("draft")}>
            {running === "draft" ? "Generating…" : "Generate draft now"}
          </button>
          <button type="button" className="adm-btn live" disabled={running !== null || !hasGeminiKey} onClick={() => triggerRun("published")}>
            {running === "published" ? "Publishing…" : "Publish 1 post now →"}
          </button>
        </div>
      </div>

      <div className="adm-kpis">
        <div className="adm-card">
          <div className="adm-kpi-l">Autopilot Status</div>
          <div className={`adm-kpi-v${settings.enabled ? " live" : ""}`} style={{ fontSize: 30 }}>
            {settings.enabled ? "Active" : "Paused"}
          </div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Queued Topics</div>
          <div className="adm-kpi-v">{queuedCount}</div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Last Post</div>
          <div className="adm-kpi-v" style={{ fontSize: 30 }}>
            {hoursSinceLastPost === null ? "None" : hoursSinceLastPost < 24 ? `${hoursSinceLastPost.toFixed(1)}h ago` : `${(hoursSinceLastPost / 24).toFixed(1)}d ago`}
          </div>
        </div>
        <div className="adm-card">
          <div className="adm-kpi-l">Env Readiness</div>
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6, fontSize: 12, fontFamily: "var(--mono)" }}>
            <span style={{ color: hasGeminiKey ? "var(--live)" : "#ffd166" }}>
              {hasGeminiKey ? "✓ GEMINI_API_KEY set" : "○ GEMINI_API_KEY missing"}
            </span>
            <span style={{ color: hasCronSecret ? "var(--live)" : "var(--ink-3)" }}>
              {hasCronSecret ? "✓ CRON_SECRET set" : "○ CRON_SECRET optional locally"}
            </span>
          </div>
        </div>
      </div>

      {notice && (
        <div
          className="adm-card"
          style={{
            marginBottom: 20,
            color: notice.type === "ok" ? "var(--live)" : "#ff7b7b",
            borderColor: notice.type === "ok" ? "rgba(127, 231, 164, .4)" : "rgba(255, 123, 123, .4)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <span>{notice.text}</span>
          {notice.slug && (
            <Link href={`/blog/${notice.slug}`} target="_blank" style={{ textDecoration: "underline", fontSize: 13 }}>
              Open /blog/{notice.slug} ↗
            </Link>
          )}
        </div>
      )}

      <div className="adm-grid-2">
        <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="adm-kpi-l">Schedule &amp; Rules</div>
          <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, cursor: "pointer" }}>
            <input
              type="checkbox"
              style={{ width: "auto" }}
              checked={settings.enabled}
              onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })}
            />
            Enable automatic alternate-day publishing
          </label>

          <div className="adm-row-slug">
            <div>
              <label className="adm-label">Publish Mode</label>
              <select
                className="adm-select"
                value={settings.mode}
                onChange={(e) => setSettings({ ...settings, mode: e.target.value as "published" | "draft" })}
              >
                <option value="published">Auto-publish live</option>
                <option value="draft">Save as draft for review</option>
              </select>
            </div>
            <div>
              <label className="adm-label">Min gap (hours)</label>
              <input
                type="number"
                min={12}
                max={336}
                className="adm-input"
                value={settings.cadenceHours}
                onChange={(e) => setSettings({ ...settings, cadenceHours: Number(e.target.value || 44) })}
              />
            </div>
          </div>

          <div>
            <label className="adm-label">Gemini Model</label>
            <input
              className="adm-input"
              value={settings.model}
              onChange={(e) => setSettings({ ...settings, model: e.target.value })}
            />
          </div>

          <button type="button" className="adm-btn primary" disabled={saving} onClick={() => save()} style={{ width: "fit-content" }}>
            {saving ? "Saving…" : "Save autopilot settings"}
          </button>
        </div>

        <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="adm-kpi-l">Add Topic to Queue</div>
          <input className="adm-input" placeholder="Post title idea" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
          <div className="adm-row-slug">
            <input className="adm-input" placeholder="Target SEO keyword" value={newKeyword} onChange={(e) => setNewKeyword(e.target.value)} />
            <select className="adm-select" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
              <option value="AI Industry">AI Industry</option>
              <option value="Founder Notes">Founder Notes</option>
              <option value="AI for Founders">AI for Founders</option>
              <option value="Building Extuter">Building Extuter</option>
            </select>
          </div>
          <textarea
            className="adm-textarea"
            rows={2}
            placeholder="Angle / specific take (1-2 sentences)"
            value={newAngle}
            onChange={(e) => setNewAngle(e.target.value)}
          />
          <button type="button" className="adm-btn" onClick={addTopic} style={{ width: "fit-content" }}>
            + Add to top of queue
          </button>
        </div>
      </div>

      <div className="adm-card" style={{ marginBottom: 24 }}>
        <div className="adm-kpi-l" style={{ marginBottom: 12 }}>
          Topic Queue ({queuedCount} pending · {settings.topics.length - queuedCount} published)
        </div>
        <table className="adm-table">
          <thead>
            <tr>
              <th>Topic</th>
              <th>Keyword</th>
              <th>Category</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {settings.topics.map((t) => (
              <tr key={t.id}>
                <td>
                  <div style={{ fontWeight: 500 }}>{t.title}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{t.angle}</div>
                </td>
                <td style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-2)" }}>{t.keyword}</td>
                <td>{t.category}</td>
                <td>
                  {t.usedAt ? (
                    <Link href={t.postSlug ? `/blog/${t.postSlug}` : "/blog"} target="_blank" className="adm-pill published">
                      Done ↗
                    </Link>
                  ) : (
                    <span className="adm-pill">Queued</span>
                  )}
                </td>
                <td style={{ textAlign: "right" }}>
                  <button type="button" className="adm-btn danger" style={{ padding: "5px 10px", fontSize: 11 }} onClick={() => removeTopic(t.id)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="adm-card">
        <div className="adm-kpi-l" style={{ marginBottom: 12 }}>
          Recent Autopilot Runs
        </div>
        {settings.runs.length === 0 ? (
          <p style={{ fontSize: 13, color: "var(--ink-3)" }}>
            No runs yet. Add <code>GEMINI_API_KEY</code> and <code>CRON_SECRET</code> in Vercel Environment Variables to run automatically every alternate day at 9:00 AM IST.
          </p>
        ) : (
          <table className="adm-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {settings.runs.map((r, i) => (
                <tr key={r.at + i}>
                  <td style={{ fontFamily: "var(--mono)", fontSize: 12, whiteSpace: "nowrap" }}>
                    {new Date(r.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
                  </td>
                  <td>
                    <span className={`adm-pill ${r.status === "published" ? "published" : r.status === "draft" ? "scheduled" : ""}`}>
                      {r.status}
                    </span>
                  </td>
                  <td style={{ fontSize: 13, color: "var(--ink-2)" }}>
                    {r.message}{" "}
                    {r.slug ? (
                      <Link href={`/blog/${r.slug}`} target="_blank" style={{ textDecoration: "underline", color: "var(--ink)" }}>
                        View ↗
                      </Link>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
