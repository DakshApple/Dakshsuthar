"use client";

import { useMemo, useState } from "react";

export type InboxItem = {
  id: number;
  type: "ask" | "contact" | "waitlist" | "newsletter" | "booking";
  name: string | null;
  email: string | null;
  subject: string | null;
  message: string | null;
  status: "new" | "read" | "done" | "archived";
  createdAt: string;
};

const TYPES = ["all", "ask", "waitlist", "contact", "newsletter", "booking"] as const;

export function InboxManager({ initial }: { initial: InboxItem[] }) {
  const [items, setItems] = useState(initial);
  const [typeFilter, setTypeFilter] = useState<(typeof TYPES)[number]>("all");

  const filtered = useMemo(
    () => items.filter((i) => typeFilter === "all" || i.type === typeFilter),
    [items, typeFilter],
  );

  const setStatus = async (id: number, status: InboxItem["status"]) => {
    const res = await fetch(`/api/admin/submissions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));
    }
  };

  const remove = async (id: number) => {
    const res = await fetch(`/api/admin/submissions/${id}`, { method: "DELETE" });
    if (res.ok) setItems((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <>
      <div className="adm-head">
        <div>
          <h1 className="adm-title">Inbox &amp; Leads</h1>
          <div className="adm-sub">Ask Daksh · Extuter waitlist · Contact · Newsletter · Bookings</div>
        </div>
        <a
          href={`/api/admin/submissions/export${typeFilter !== "all" ? `?type=${typeFilter}` : ""}`}
          className="adm-btn primary"
        >
          Export CSV ↓
        </a>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            className={`adm-btn${typeFilter === t ? " primary" : ""}`}
            style={{ padding: "7px 14px", fontSize: 12, textTransform: "capitalize" }}
            onClick={() => setTypeFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filtered.map((item) => (
          <div key={item.id} className="adm-card" style={{ display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
                <span className={`adm-pill ${item.status}`}>{item.status}</span>
                <span className="adm-pill">{item.type}</span>
                <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)" }}>
                  {new Date(item.createdAt).toLocaleString()}
                </span>
              </div>
              <div style={{ fontWeight: 500, fontSize: 15, marginBottom: 4 }}>
                {item.subject || item.email || "Submission"}
              </div>
              {(item.name || item.email) && (
                <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-3)", marginBottom: 8 }}>
                  {[item.name, item.email].filter(Boolean).join(" · ")}
                </div>
              )}
              {item.message && <p style={{ color: "var(--ink-2)", fontSize: 14, lineHeight: 1.6 }}>{item.message}</p>}
            </div>

            <div style={{ display: "flex", gap: 8, alignItems: "flex-start", flexWrap: "wrap" }}>
              {item.email && (
                <a href={`mailto:${item.email}?subject=Re: ${encodeURIComponent(item.subject || "Your note")}`} className="adm-btn" style={{ padding: "6px 12px", fontSize: 12 }}>
                  Reply ↗
                </a>
              )}
              {item.status !== "done" && (
                <button type="button" onClick={() => setStatus(item.id, "done")} className="adm-btn" style={{ padding: "6px 12px", fontSize: 12 }}>
                  Mark done
                </button>
              )}
              {item.status === "new" && (
                <button type="button" onClick={() => setStatus(item.id, "read")} className="adm-btn" style={{ padding: "6px 12px", fontSize: 12 }}>
                  Mark read
                </button>
              )}
              <button type="button" onClick={() => remove(item.id)} className="adm-btn danger" style={{ padding: "6px 12px", fontSize: 12 }}>
                Delete
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="adm-card" style={{ textAlign: "center", color: "var(--ink-3)", padding: 48 }}>
            No {typeFilter === "all" ? "" : typeFilter} submissions yet.
          </div>
        )}
      </div>
    </>
  );
}
