import Link from "next/link";
import { PostsTable, type AdminPostRow } from "@/components/admin/PostsTable";
import { getAllPostsAdmin } from "@/lib/posts";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const [list, eventsRes] = await Promise.all([
    getAllPostsAdmin(),
    supabaseAdmin.from("events").select("path").eq("type", "pageview").limit(50000),
  ]);

  const viewMap = new Map<string, number>();
  for (const r of ((eventsRes.data as { path: string }[] | null) ?? [])) {
    viewMap.set(r.path, (viewMap.get(r.path) ?? 0) + 1);
  }

  const rows: AdminPostRow[] = list.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    content: p.content,
    category: p.category,
    tags: p.tags,
    coverImage: p.coverImage,
    status: p.status,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    focusKeyword: p.focusKeyword,
    readingMinutes: p.readingMinutes,
    publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
    updatedAt: p.updatedAt.toISOString(),
    views: viewMap.get(`/blog/${p.slug}`) ?? viewMap.get(`/journal/${p.slug}`) ?? 0,
  }));

  return (
    <>
      <div className="adm-head">
        <div>
          <h1 className="adm-title">Journal Posts</h1>
          <div className="adm-sub">{rows.length} total entries · instant live publishing</div>
        </div>
        <Link href="/admin/posts/new" className="adm-btn primary">
          + New Post
        </Link>
      </div>

      <PostsTable initial={rows} />
    </>
  );
}
