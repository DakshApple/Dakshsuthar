"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { scoreSeo } from "@/lib/content";

export type AdminPostRow = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string | null;
  status: "draft" | "scheduled" | "published";
  seoTitle: string | null;
  seoDescription: string | null;
  focusKeyword: string | null;
  readingMinutes: number;
  publishedAt: string | null;
  updatedAt: string;
  views: number;
};

export function PostsTable({ initial }: { initial: AdminPostRow[] }) {
  const [rows, setRows] = useState(initial);
  const [filter, setFilter] = useState<"all" | "published" | "draft" | "scheduled">("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return rows.filter((r) => {
      const stOk = filter === "all" || r.status === filter;
      const qOk = !s || r.title.toLowerCase().includes(s) || r.slug.toLowerCase().includes(s) || r.category.toLowerCase().includes(s);
      return stOk && qOk;
    });
  }, [rows, filter, q]);

  const togglePublish = async (row: AdminPostRow) => {
    const nextStatus = row.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/admin/posts/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setRows((prev) => prev.map((p) => (p.id === row.id ? { ...p, status: nextStatus } : p)));
    }
  };

  const remove = async (row: AdminPostRow) => {
    if (!confirm(`Delete "${row.title.replace(/\*/g, "")}"?`)) return;
    const res = await fetch(`/api/admin/posts/${row.id}`, { method: "DELETE" });
    if (res.ok) {
      setRows((prev) => prev.filter((p) => p.id !== row.id));
    }
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {(["all", "published", "draft", "scheduled"] as const).map((st) => (
            <button
              key={st}
              type="button"
              className={`adm-btn${filter === st ? " primary" : ""}`}
              style={{ padding: "7px 14px", fontSize: 12, textTransform: "capitalize" }}
              onClick={() => setFilter(st)}
            >
              {st}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="adm-input"
          placeholder="Search posts…"
          style={{ maxWidth: 260 }}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      <div className="adm-card" style={{ padding: 0, overflowX: "auto" }}>
        <table className="adm-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>SEO</th>
              <th>Views</th>
              <th>Updated</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const { score } = scoreSeo(p);
              return (
                <tr key={p.id}>
                  <td>
                    <Link href={`/admin/posts/${p.id}`} style={{ fontWeight: 500, display: "block" }}>
                      {p.title.replace(/\*/g, "")}
                    </Link>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)" }}>/blog/{p.slug}</span>
                  </td>
                  <td>{p.category}</td>
                  <td>
                    <span className={`adm-pill ${p.status}`}>{p.status}</span>
                  </td>
                  <td>
                    <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: score >= 75 ? "var(--live)" : "var(--ink-2)" }}>
                      {score}/100
                    </span>
                  </td>
                  <td style={{ fontFamily: "var(--mono)", fontSize: 13 }}>{p.views}</td>
                  <td style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-3)" }}>
                    {new Date(p.updatedAt).toLocaleDateString()}
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                      {p.status === "published" && (
                        <Link href={`/blog/${p.slug}`} target="_blank" className="adm-btn" style={{ padding: "5px 10px", fontSize: 12 }}>
                          View ↗
                        </Link>
                      )}
                      <Link href={`/admin/posts/${p.id}`} className="adm-btn" style={{ padding: "5px 10px", fontSize: 12 }}>
                        Edit
                      </Link>
                      <button type="button" onClick={() => togglePublish(p)} className="adm-btn" style={{ padding: "5px 10px", fontSize: 12 }}>
                        {p.status === "published" ? "Unpublish" : "Publish"}
                      </button>
                      <button type="button" onClick={() => remove(p)} className="adm-btn danger" style={{ padding: "5px 10px", fontSize: 12 }}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", color: "var(--ink-3)", padding: 40 }}>
                  No posts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
