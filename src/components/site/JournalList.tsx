"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { RichTitle } from "./RichTitle";

export type JournalCardItem = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingMinutes: number;
  dateLabel: string;
  coverImage?: string | null;
  coverAlt?: string;
};

export function JournalList({ posts }: { posts: JournalCardItem[] }) {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    posts.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk = cat === "All" || p.category === cat;
      const qOk = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [posts, cat, query]);

  return (
    <>
      <div className="journal-toolbar">
        <div className="chips" style={{ marginBottom: 0 }}>
          {categories.map((c) => (
            <button key={c} type="button" className={`chip${cat === c ? " on" : ""}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="journal-search"
          placeholder="Search notes…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search blog posts"
        />
      </div>

      {filtered.length === 0 ? (
        <div style={{ padding: "64px 0", textAlign: "center", color: "var(--ink-3)", borderTop: "1px solid var(--line)" }}>
          No posts match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="journal__grid">
          {filtered.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="journal__card reveal in">
              {post.coverImage ? (
                <div className="journal__thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt || post.title}
                    width={1200}
                    height={630}
                    loading="lazy"
                  />
                </div>
              ) : null}
              <div className="journal__meta">
                <span className="journal__cat">{post.category}</span>
                <span>{post.dateLabel}</span>
                <span>{post.readingMinutes} min</span>
              </div>
              <h2 className="journal__title">
                <RichTitle text={post.title} />
              </h2>
              {post.excerpt ? <p className="journal__excerpt">{post.excerpt}</p> : null}
              <span className="journal__read">
                Read post <span className="arrow">→</span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
