import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { calcReadingMinutes, slugify } from "@/lib/content";
import { getPostById } from "@/lib/posts";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import { isMissingTableError, mapPostRow, supabaseAdmin, type RawPostRow } from "@/lib/supabase";
import { revalidatePostRoutes } from "../route";

const canonicalSchema = z
  .string()
  .max(400)
  .refine((v) => !v.trim() || v.startsWith("/") || v.startsWith("http://") || v.startsWith("https://"), {
    message: "Canonical URL must start with /, http://, or https://",
  });

const updateSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200).optional(),
  slug: z.string().min(1).max(200).optional(),
  excerpt: z.string().max(600).optional(),
  content: z.string().optional(),
  category: z.string().trim().min(1).max(60).optional(),
  tags: z.array(z.string().max(40)).max(12).optional(),
  coverImage: z.string().max(600).nullable().optional(),
  status: z.enum(["draft", "scheduled", "published"]).optional(),
  featured: z.boolean().optional(),
  seoTitle: z.string().max(160).nullable().optional(),
  seoDescription: z.string().max(320).nullable().optional(),
  focusKeyword: z.string().max(80).nullable().optional(),
  canonicalUrl: canonicalSchema.nullable().optional(),
  noindex: z.boolean().optional(),
  publishedAt: z.string().nullable().optional(),
});

type Context = { params: Promise<{ id: string }> };

export async function GET(_req: Request, context: Context) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  const post = await getPostById(numId);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ post });
}

export async function PATCH(req: Request, context: Context) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  const existing = await getPostById(numId);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  try {
    const body = await req.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid post data" }, { status: 400 });
    }
    const d = parsed.data;

    let nextSlug = existing.slug;
    if (d.slug !== undefined) {
      const base = slugify(d.slug) || existing.slug;
      let candidate = base;
      let i = 2;
      while (true) {
        const { data: clash, error } = await supabaseAdmin
          .from("posts")
          .select("id")
          .eq("slug", candidate)
          .neq("id", numId)
          .limit(1)
          .maybeSingle();
        if (error) throw error;
        if (!clash) break;
        candidate = `${base}-${i++}`;
      }
      nextSlug = candidate;
    }

    const nextContent = d.content !== undefined ? sanitizeArticleHtml(d.content) : existing.content;
    const nextReading = d.content !== undefined ? calcReadingMinutes(nextContent) : existing.readingMinutes;
    const nextStatus = d.status ?? existing.status;

    let nextPublishedAt: Date | null = existing.publishedAt;
    if (d.publishedAt !== undefined) {
      if (d.publishedAt?.trim()) {
        const dt = new Date(d.publishedAt);
        if (Number.isNaN(dt.getTime())) {
          return NextResponse.json({ error: "Invalid publish date." }, { status: 400 });
        }
        nextPublishedAt = dt;
      } else {
        nextPublishedAt = null;
      }
    }
    if (nextStatus === "scheduled" && !nextPublishedAt) {
      return NextResponse.json({ error: "Scheduled posts require a publish date & time." }, { status: 400 });
    }
    if (nextStatus === "published" && !nextPublishedAt) {
      nextPublishedAt = new Date();
    }

    const nextTags =
      d.tags !== undefined ? Array.from(new Set(d.tags.map((t) => t.trim()).filter(Boolean))) : existing.tags;

    const { data: updated, error } = await supabaseAdmin
      .from("posts")
      .update({
        title: d.title !== undefined ? d.title : existing.title,
        slug: nextSlug,
        excerpt: d.excerpt !== undefined ? d.excerpt.trim() : existing.excerpt,
        content: nextContent,
        category: d.category !== undefined ? d.category : existing.category,
        tags: nextTags,
        cover_image: d.coverImage !== undefined ? d.coverImage?.trim() || null : existing.coverImage,
        status: nextStatus,
        featured: d.featured !== undefined ? d.featured : existing.featured,
        reading_minutes: nextReading,
        seo_title: d.seoTitle !== undefined ? d.seoTitle?.trim() || null : existing.seoTitle,
        seo_description: d.seoDescription !== undefined ? d.seoDescription?.trim() || null : existing.seoDescription,
        focus_keyword: d.focusKeyword !== undefined ? d.focusKeyword?.trim() || null : existing.focusKeyword,
        canonical_url: d.canonicalUrl !== undefined ? d.canonicalUrl?.trim() || null : existing.canonicalUrl,
        noindex: d.noindex !== undefined ? d.noindex : existing.noindex,
        published_at: nextPublishedAt ? nextPublishedAt.toISOString() : null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", numId)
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

    const mapped = mapPostRow(updated as RawPostRow);
    revalidatePostRoutes(existing.slug);
    if (mapped.slug !== existing.slug) revalidatePostRoutes(mapped.slug);
    return NextResponse.json({ post: mapped });
  } catch (err) {
    console.error("Update post error:", err);
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, context: Context) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const numId = Number(id);
  if (!Number.isInteger(numId)) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });

  const existing = await getPostById(numId);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { error } = await supabaseAdmin.from("posts").delete().eq("id", numId);
  if (error) return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });

  revalidatePostRoutes(existing.slug);
  return NextResponse.json({ ok: true });
}
