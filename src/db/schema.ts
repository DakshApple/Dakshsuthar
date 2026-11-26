import { sql } from "drizzle-orm";
import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const posts = sqliteTable(
  "posts",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    // Optional rich title: wrap words in *asterisks* to render them in italic serif (brand style)
    excerpt: text("excerpt").notNull().default(""),
    content: text("content").notNull().default(""), // sanitized HTML
    category: text("category").notNull().default("Building"),
    tags: text("tags", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    coverImage: text("cover_image"),
    status: text("status", { enum: ["draft", "scheduled", "published"] }).notNull().default("draft"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    readingMinutes: integer("reading_minutes").notNull().default(1),
    // SEO overrides (fallback to title / excerpt when empty)
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    focusKeyword: text("focus_keyword"),
    canonicalUrl: text("canonical_url"),
    noindex: integer("noindex", { mode: "boolean" }).notNull().default(false),
    publishedAt: integer("published_at", { mode: "timestamp_ms" }),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
  },
  (t) => [index("posts_status_idx").on(t.status, t.publishedAt)],
);

export const submissions = sqliteTable(
  "submissions",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    type: text("type", { enum: ["ask", "contact", "waitlist", "newsletter", "booking"] }).notNull(),
    name: text("name"),
    email: text("email"),
    subject: text("subject"),
    message: text("message"),
    meta: text("meta", { mode: "json" }).$type<Record<string, unknown>>(),
    status: text("status", { enum: ["new", "read", "done", "archived"] }).notNull().default("new"),
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
  },
  (t) => [index("submissions_type_idx").on(t.type, t.createdAt)],
);

/** First-party analytics. One row per event; no cookies, no raw IPs stored. */
export const events = sqliteTable(
  "events",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    type: text("type").notNull(), // pageview | read | click
    path: text("path").notNull(),
    visitorId: text("visitor_id").notNull(), // daily-rotating salted hash
    referrer: text("referrer"),
    refHost: text("ref_host"),
    utmSource: text("utm_source"),
    country: text("country"),
    city: text("city"),
    device: text("device"), // desktop | mobile | tablet
    browser: text("browser"),
    os: text("os"),
    value: integer("value"), // read depth % / time on page (s)
    label: text("label"), // click target etc.
    createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
  },
  (t) => [index("events_time_idx").on(t.createdAt), index("events_path_idx").on(t.path, t.type)],
);

/** Key/value settings editable from admin (Now page, status bar…). */
export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value", { mode: "json" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});

export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;
export type Submission = typeof submissions.$inferSelect;

