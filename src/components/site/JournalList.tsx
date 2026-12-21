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

  const { categories, counts } = useMemo(() => {
    const map = new Map<string, number>();
    map.set("All", posts.length);
    for (const p of posts) {
      map.set(p.category, (map.get(p.category) ?? 0) + 1);
    }
    return { categories: Array.from(map.keys()), counts: map };
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const catOk = cat === "All" || p.category === cat;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [posts, cat, query]);

  const showFeatured = cat === "All" && !query.trim() && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const gridPosts = showFeatured ? filtered.slice(1) : filtered;

  return (
    <>
      <div className="blog-toolbar">
        <div className="blog-chips" role="tablist" aria-label="Filter blog posts by category">
          {categories.map((c) => {
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active}
                className={`blog-chip${active ? " on" : ""}`}
                onClick={() => setCat(c)}
              >
                <span>{c}</span>
                <span className="blog-chip__count">{counts.get(c) ?? 0}</span>
              </button>
            );
          })}
        </div>

        <div className="blog-search-wrap">
          <svg
            className="blog-search-icon"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            className="blog-search"
            placeholder="Search notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search blog posts"
          />
          {query ? (
            <button
              type="button"
              className="blog-search-clear"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              ×
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="blog-empty">
          <p>No notes match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              setCat("All");
              setQuery("");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {featured ? (
            <Link href={`/blog/${featured.slug}`} className="blog-featured">
              {featured.coverImage ? (
                <div className="blog-featured__media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.coverImage}
                    alt={featured.coverAlt || featured.title}
                    width={1200}
                    height={630}
                    fetchPriority="high"
                  />
                </div>
              ) : null}
              <div className="blog-featured__body">
                <div className="blog-card__meta">
                  <span className="blog-badge">Latest</span>
                  <span className="journal__cat">{featured.category}</span>
                  <span>{featured.dateLabel}</span>
                  <span>{featured.readingMinutes} min</span>
                </div>
                <h2 className="blog-featured__title">
                  <RichTitle text={featured.title} />
                </h2>
                {featured.excerpt ? <p className="blog-featured__excerpt">{featured.excerpt}</p> : null}
                <span className="blog-card__read">
                  Read essay <span className="arrow">→</span>
                </span>
              </div>
            </Link>
          ) : null}

          {gridPosts.length > 0 ? (
            <div className="blog-grid">
              {gridPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="blog-card">
                  {post.coverImage ? (
                    <div className="blog-card__thumb">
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
                  <div className="blog-card__body">
                    <div className="blog-card__meta">
                      <span className="journal__cat">{post.category}</span>
                      <span>{post.dateLabel}</span>
                      <span>{post.readingMinutes} min</span>
                    </div>
                    <h2 className="blog-card__title">
                      <RichTitle text={post.title} />
                    </h2>
                    {post.excerpt ? <p className="blog-card__excerpt">{post.excerpt}</p> : null}
                    <span className="blog-card__read">
                      Read note <span className="arrow">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}
        </>
      )}
    </>
  );
}
