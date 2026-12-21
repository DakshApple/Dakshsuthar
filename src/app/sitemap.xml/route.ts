import { formatIstIso } from "@/lib/content";
import { getPublishedPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

function escapeXml(str: string): string {
  return (str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await getPublishedPosts().catch(() => []);
  const nowIso = formatIstIso(new Date());

  const staticPaths = [
    "/",
    "/blog",
    "/ai-business-ideas-2027",
    "/about",
    "/products",
    "/genartml",
    "/extuter",
    "/evoluter",
    "/now",
    "/book",
    "/ask",
    "/contact",
    "/press",
  ];

  const staticXml = staticPaths
    .map(
      (p) => `  <url>
    <loc>${escapeXml(absoluteUrl(p))}</loc>
    <lastmod>${nowIso}</lastmod>
  </url>`
    )
    .join("\n");

  // Only published posts whose publish time <= now; drafts & future scheduled posts are excluded
  const postXml = posts
    .filter((p) => !p.noindex)
    .map((p) => {
      const loc = escapeXml(absoluteUrl(`/blog/${p.slug}`));
      const lastmod = formatIstIso(p.updatedAt ?? p.publishedAt ?? new Date());
      const img = p.coverImage
        ? p.coverImage.startsWith("http")
          ? p.coverImage
          : absoluteUrl(p.coverImage)
        : absoluteUrl(`/og/${p.slug}`);
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <image:image>
      <image:loc>${escapeXml(img)}</image:loc>
    </image:image>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticXml}${postXml ? `\n${postXml}` : ""}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
