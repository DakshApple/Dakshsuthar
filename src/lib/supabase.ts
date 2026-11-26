import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type PostStatus = "draft" | "scheduled" | "published";
export type SubmissionType = "ask" | "contact" | "waitlist" | "newsletter" | "booking";
export type SubmissionStatus = "new" | "read" | "done" | "archived";

export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string | null;
  status: PostStatus;
  featured: boolean;
  readingMinutes: number;
  seoTitle: string | null;
  seoDescription: string | null;
  focusKeyword: string | null;
  canonicalUrl: string | null;
  noindex: boolean;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
};

export type Submission = {
  id: number;
  type: SubmissionType;
  name: string | null;
  email: string | null;
  subject: string | null;
  message: string | null;
  meta: Record<string, unknown> | null;
  status: SubmissionStatus;
  createdAt: Date;
};

export type AnalyticsEventRow = {
  id: number;
  type: string;
  path: string;
  visitor_id: string;
  referrer: string | null;
  ref_host: string | null;
  utm_source: string | null;
  country: string | null;
  city: string | null;
  device: string | null;
  browser: string | null;
  os: string | null;
  value: number | null;
  label: string | null;
  created_at: string;
};

export type RawPostRow = {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  category: string | null;
  tags: unknown;
  cover_image: string | null;
  status: PostStatus;
  featured: boolean;
  reading_minutes: number | null;
  seo_title: string | null;
  seo_description: string | null;
  focus_keyword: string | null;
  canonical_url: string | null;
  noindex: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type RawSubmissionRow = {
  id: number;
  type: SubmissionType;
  name: string | null;
  email: string | null;
  subject: string | null;
  message: string | null;
  meta: Record<string, unknown> | null;
  status: SubmissionStatus;
  created_at: string;
};

const globalForSb = globalThis as unknown as { __supabaseAdmin?: SupabaseClient };

function getClient(): SupabaseClient {
  if (globalForSb.__supabaseAdmin) return globalForSb.__supabaseAdmin;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SECRET_KEY");
  }
  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  globalForSb.__supabaseAdmin = client;
  return client;
}

export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get(_target, prop, receiver) {
    const client = getClient();
    const val = Reflect.get(client, prop, receiver);
    return typeof val === "function" ? val.bind(client) : val;
  },
});

export function mapPostRow(r: RawPostRow): Post {
  return {
    id: Number(r.id),
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt ?? "",
    content: r.content ?? "",
    category: r.category ?? "Building",
    tags: Array.isArray(r.tags) ? r.tags.map(String) : [],
    coverImage: r.cover_image ?? null,
    status: r.status,
    featured: Boolean(r.featured),
    readingMinutes: Number(r.reading_minutes ?? 1),
    seoTitle: r.seo_title ?? null,
    seoDescription: r.seo_description ?? null,
    focusKeyword: r.focus_keyword ?? null,
    canonicalUrl: r.canonical_url ?? null,
    noindex: Boolean(r.noindex),
    publishedAt: r.published_at ? new Date(r.published_at) : null,
    createdAt: new Date(r.created_at),
    updatedAt: new Date(r.updated_at),
  };
}

export function mapSubmissionRow(r: RawSubmissionRow): Submission {
  return {
    id: Number(r.id),
    type: r.type,
    name: r.name ?? null,
    email: r.email ?? null,
    subject: r.subject ?? null,
    message: r.message ?? null,
    meta: r.meta ?? null,
    status: r.status,
    createdAt: new Date(r.created_at),
  };
}

export function isMissingTableError(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    (error.message?.includes("Could not find the table") ?? false)
  );
}

export async function checkSupabaseSchemaReady(): Promise<boolean> {
  try {
    const { error } = await supabaseAdmin.from("posts").select("id").limit(1);
    return !error;
  } catch {
    return false;
  }
}
