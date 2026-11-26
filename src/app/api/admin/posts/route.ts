import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { calcReadingMinutes, slugify } from "@/lib/content";
import { getAllPostsAdmin } from "@/lib/posts";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import { isMissingTableError, mapPostRow, supabaseAdmin, type RawPostRow } from "@/lib/supabase";

const canonicalSchema = z
  .string()
  .max(400)
  .refine((v) => !v.trim() || v.startsWith("/") || v.startsWith("http://") || v.startsWith("https://"), {
    message: "Canonical URL must start with /, http://, or https://",
  });

const createSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  slug: z.string().max(200).optional(),
  excerpt: z.string().max(600).optional().default(""),
  content: z.string().optional().default(""),
  category: z.string().trim().min(1).max(60).optional().default("Building"),
  tags: z.array(z.string().max(40)).max(12).optional().default([]),
  coverImage: z.string().max(600).nullable().optional(),
  status: z.enum(["draft", "scheduled", "published"]).optional().default("draft"),
  featured: z.boolean().optional().default(false),
  seoTitle: z.string().max(160).nullable().optional(),
  seoDescription: z.string().max(320).nullable().optional(),
  focusKeyword: z.string().max(80).nullable().optional(),
  canonicalUrl: canonicalSchema.nullable().optional(),
  noindex: z.boolean().optional().default(false),
  publishedAt: z.string().nullable().optional(),
});

async function uniqueSlug(baseInput: string): Promise<string> {
  const base = slugify(baseInput) || `post-${Date.now()}`;
  let candidate = base;
  let i = 2;
  while (true) {
    const { data, error } = await supabaseAdmin.from("posts").select("id").eq("slug", candidate).limit(1).maybeSingle();
    if (error) throw error;
    if (!data) return candidate;
    candidate = `${base}-${i++}`;
  }
}

export function revalidatePostRoutes(slug?: string) {
  revalidatePath("/");
  revalidatePath("/blog");
  if (slug) {
    revalidatePath(`/blog/${slug}`);
    revalidatePath(`/og/${slug}`);
  }
  revalidatePath("/sitemap.xml");
  revalidatePath("/blog/rss.xml");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [list, eventsRes] = await Promise.all([
    getAllPostsAdmin(),
    supabaseAdmin.from("events").select("path").eq("type", "pageview").limit(50000),
  ]);

  const viewMap = new Map<string, number>();
  for (const r of ((eventsRes.data as { path: string }[] | null) ?? [])) {
    viewMap.set(r.path, (viewMap.get(r.path) ?? 0) + 1);
  }

  const enriched = list.map((p) => ({
    ...p,
    views: viewMap.get(`/blog/${p.slug}`) ?? viewMap.get(`/journal/${p.slug}`) ?? 0,
  }));

  return NextResponse.json({ posts: enriched });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid post data" }, { status: 400 });
    }
    const d = parsed.data;

    let publishedAt: string | null = null;
    if (d.publishedAt?.trim()) {
      const dt = new Date(d.publishedAt);
      if (Number.isNaN(dt.getTime())) {
        return NextResponse.json({ error: "Invalid publish date." }, { status: 400 });
      }
      publishedAt = dt.toISOString();
    } else if (d.status === "scheduled") {
      return NextResponse.json({ error: "Scheduled posts require a publish date & time." }, { status: 400 });
    } else if (d.status === "published") {
      publishedAt = new Date().toISOString();
    }

    const cleanHtml = sanitizeArticleHtml(d.content);
    const slug = await uniqueSlug(d.slug?.trim() || d.title);
    const readingMinutes = calcReadingMinutes(cleanHtml);
    const nowIso = new Date().toISOString();
    const cleanTags = Array.from(new Set(d.tags.map((t) => t.trim()).filter(Boolean)));

    const { data: created, error } = await supabaseAdmin
      .from("posts")
      .insert({
        slug,
        title: d.title,
        excerpt: d.excerpt.trim(),
        content: cleanHtml,
        category: d.category,
        tags: cleanTags,
        cover_image: d.coverImage?.trim() || null,
        status: d.status,
        featured: d.featured,
        reading_minutes: readingMinutes,
        seo_title: d.seoTitle?.trim() || null,
        seo_description: d.seoDescription?.trim() || null,
        focus_keyword: d.focusKeyword?.trim() || null,
        canonical_url: d.canonicalUrl?.trim() || null,
        noindex: d.noindex,
        published_at: publishedAt,
        created_at: nowIso,
        updated_at: nowIso,
      })
      .select("*")
      .single();

    if (error) {
      if (isMissingTableError(error)) {
        return NextResponse.json(
          { error: "Database tables not created yet. Run supabase/schema.sql in your Supabase SQL Editor." },
          { status: 503 },
        );
      }
      throw error;
    }

    const mapped = mapPostRow(created as RawPostRow);
    revalidatePostRoutes(mapped.slug);
    return NextResponse.json({ post: mapped }, { status: 201 });
  } catch (err) {
    console.error("Create post error:", err);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
