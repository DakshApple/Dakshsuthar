"use client";

import { useState } from "react";
import type { NowSettings, ProductItem } from "@/lib/settings";

export function SettingsEditor({
  initialNow,
  initialProducts,
}: {
  initialNow: NowSettings;
  initialProducts: ProductItem[];
}) {
  const [now, setNow] = useState(initialNow);
  const [products, setProducts] = useState(initialProducts);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const save = async () => {
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ now, products }),
      });
      if (res.ok) setMsg("Saved & published to /, /now, and /products.");
      else setMsg("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <h1 className="adm-title">Now &amp; Products</h1>
          <div className="adm-sub">Live status bar · /now log · Home &amp; /products rows</div>
        </div>
        <button type="button" className="adm-btn live" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save changes →"}
        </button>
      </div>

      {msg && (
        <div className="adm-card" style={{ marginBottom: 20, color: "var(--live)", borderColor: "rgba(127, 231, 164, .4)" }}>
          {msg}
        </div>
      )}

      <div className="adm-grid-2">
        <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="adm-kpi-l">Status Pill &amp; Now Meta</div>
          <div>
            <label className="adm-label">Status Label (bottom-left pill)</label>
            <input className="adm-input" value={now.statusLabel} onChange={(e) => setNow({ ...now, statusLabel: e.target.value })} />
          </div>
          <div>
            <label className="adm-label">Now Highlight</label>
            <input className="adm-input" value={now.statusNow} onChange={(e) => setNow({ ...now, statusNow: e.target.value })} />
          </div>
          <div>
            <label className="adm-label">Last Updated Label (/now)</label>
            <input className="adm-input" value={now.updatedLabel} onChange={(e) => setNow({ ...now, updatedLabel: e.target.value })} />
          </div>
        </div>

        <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="adm-kpi-l">Now: Building</span>
            <button
              type="button"
              className="adm-btn"
              style={{ padding: "5px 10px", fontSize: 11 }}
              onClick={() => setNow({ ...now, building: [...now.building, { task: "", meta: "This week" }] })}
            >
              + Add row
            </button>
          </div>
          {now.building.map((item, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 120px auto", gap: 8 }}>
              <input
                className="adm-input"
                value={item.task}
                placeholder="Task (*italic*)"
                onChange={(e) => {
                  const next = [...now.building];
                  next[i] = { ...item, task: e.target.value };
                  setNow({ ...now, building: next });
                }}
              />
              <input
                className="adm-input"
                value={item.meta}
                placeholder="Meta"
                onChange={(e) => {
                  const next = [...now.building];
                  next[i] = { ...item, meta: e.target.value };
                  setNow({ ...now, building: next });
                }}
              />
              <button
                type="button"
                className="adm-btn danger"
                style={{ padding: "6px 10px", fontSize: 12 }}
                onClick={() => setNow({ ...now, building: now.building.filter((_, idx) => idx !== i) })}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="adm-card" style={{ marginBottom: 24, display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="adm-kpi-l">Now: Consuming</span>
          <button
            type="button"
            className="adm-btn"
            style={{ padding: "5px 10px", fontSize: 11 }}
            onClick={() => setNow({ ...now, consuming: [...now.consuming, { task: "", meta: "Now" }] })}
          >
            + Add row
          </button>
        </div>
        {now.consuming.map((item, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 160px auto", gap: 8 }}>
            <input
              className="adm-input"
              value={item.task}
              onChange={(e) => {
                const next = [...now.consuming];
                next[i] = { ...item, task: e.target.value };
                setNow({ ...now, consuming: next });
              }}
            />
            <input
              className="adm-input"
              value={item.meta}
              onChange={(e) => {
                const next = [...now.consuming];
                next[i] = { ...item, meta: e.target.value };
                setNow({ ...now, consuming: next });
              }}
            />
            <button
              type="button"
              className="adm-btn danger"
              style={{ padding: "6px 10px", fontSize: 12 }}
              onClick={() => setNow({ ...now, consuming: now.consuming.filter((_, idx) => idx !== i) })}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="adm-kpi-l">Products (Homepage &amp; /products)</div>
        {products.map((p, i) => (
          <div key={p.slug} style={{ paddingTop: 14, borderTop: "1px solid var(--line)", display: "grid", gridTemplateColumns: "160px 1fr 130px 110px", gap: 10 }}>
            <input
              className="adm-input"
              value={p.name}
              onChange={(e) => {
                const next = [...products];
                next[i] = { ...p, name: e.target.value };
                setProducts(next);
              }}
            />
            <input
              className="adm-input"
              value={p.desc}
              onChange={(e) => {
                const next = [...products];
                next[i] = { ...p, desc: e.target.value };
                setProducts(next);
              }}
            />
            <input
              className="adm-input"
              value={p.statusLabel}
              onChange={(e) => {
                const next = [...products];
                next[i] = { ...p, statusLabel: e.target.value };
                setProducts(next);
              }}
            />
            <select
              className="adm-select"
              value={p.statusType}
              onChange={(e) => {
                const next = [...products];
                next[i] = { ...p, statusType: e.target.value as "live" | "beta" };
                setProducts(next);
              }}
            >
              <option value="live">Live (green)</option>
              <option value="beta">Beta (muted)</option>
            </select>
          </div>
        ))}
      </div>
    </>
  );
}
