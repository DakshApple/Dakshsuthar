import "server-only";
import { mapPostRow, supabaseAdmin, type Post, type RawPostRow } from "@/lib/supabase";

export type { Post };
export type PublicPost = Omit<Post, "content"> & { content?: string };

const POST_LIST_COLS =
  "id,slug,title,excerpt,category,tags,cover_image,status,featured,reading_minutes,seo_title,seo_description,focus_keyword,canonical_url,noindex,published_at,created_at,updated_at";

function liveOrFilter() {
  const nowIso = new Date().toISOString();
  return `and(status.eq.published,or(published_at.is.null,published_at.lte.${nowIso})),and(status.eq.scheduled,published_at.lte.${nowIso})`;
}

/** All live posts, newest first (no body). */
export async function getPublishedPosts(): Promise<PublicPost[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from("posts")
      .select(POST_LIST_COLS)
      .or(liveOrFilter())
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("id", { ascending: false });

    if (error || !data) return [];
    return data.map((r) => {
      const mapped = mapPostRow({ ...(r as RawPostRow), content: "" });
      const { content, ...rest } = mapped;
      void content;
      return rest;
    });
  } catch {
    return [];
  }
}

/** All live posts with body (used by RSS / AI grounding). */
export async function getPublishedPostsWithBody(): Promise<Post[]> {
  try {
    const { data, error } = await supabaseAdmin
      .from("posts")
      .select("*")
      .or(liveOrFilter())
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("id", { ascending: false });

    if (error || !data) return [];
    return (data as RawPostRow[]).map(mapPostRow);
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    const { data, error } = await supabaseAdmin
      .from("posts")
      .select("*")
      .eq("slug", slug)
      .or(liveOrFilter())
      .limit(1)
      .maybeSingle();

    if (error || !data) return null;
    return mapPostRow(data as RawPostRow);
  } catch {
    return null;
  }
}

/** Admin-only preview lookup (includes drafts & future scheduled posts). */
export async function getPostBySlugForPreview(slug: string): Promise<Post | null> {
  const { data, error } = await supabaseAdmin.from("posts").select("*").eq("slug", slug).limit(1).maybeSingle();
  if (error || !data) return null;
  return mapPostRow(data as RawPostRow);
}

export async function getAllPostsAdmin(): Promise<Post[]> {
  const { data, error } = await supabaseAdmin
    .from("posts")
    .select("*")
    .order("updated_at", { ascending: false })
    .order("id", { ascending: false });

  if (error || !data) return [];
  return (data as RawPostRow[]).map(mapPostRow);
}

export async function getPostById(id: number): Promise<Post | null> {
  const { data, error } = await supabaseAdmin.from("posts").select("*").eq("id", id).limit(1).maybeSingle();
  if (error || !data) return null;
  return mapPostRow(data as RawPostRow);
}

/** Same-category first, then most recent (excluding the current post). */
export async function getRelatedPosts(post: Pick<Post, "id" | "category" | "tags">, limit = 3) {
  const all = await getPublishedPosts();
  const tagSet = new Set(post.tags);
  return all
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      p,
      score: (p.category === post.category ? 2 : 0) + p.tags.filter((t) => tagSet.has(t)).length,
    }))
    .sort((a, b) => b.score - a.score || +(b.p.publishedAt ?? 0) - +(a.p.publishedAt ?? 0))
    .slice(0, limit)
    .map((x) => x.p);
}

/** Previous & next live posts relative to the current slug (newest first ordering). */
export async function getAdjacentPosts(slug: string): Promise<{ prev: PublicPost | null; next: PublicPost | null }> {
  const all = await getPublishedPosts();
  const idx = all.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx < all.length - 1 ? all[idx + 1] : null,
    next: idx > 0 ? all[idx - 1] : null,
  };
}

/* ─────────────── helpers (pure) ─────────────── */

/** Titles may contain *emphasis*. Strip markers for meta tags. */
export function plainTitle(t: string) {
  return t.replace(/\*/g, "");
}

export function formatMonthYear(d: Date | null | undefined) {
  if (!d) return "";
  const dt = new Date(d);
  return `${String(dt.getMonth() + 1).padStart(2, "0")} · ${dt.getFullYear()}`;
}

export function formatLongDate(d: Date | null | undefined) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Kolkata" });
}
