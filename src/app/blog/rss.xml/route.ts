import { getPublishedPostsWithBody, plainTitle } from "@/lib/posts";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import { SITE, absoluteUrl } from "@/lib/site";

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
  const posts = await getPublishedPostsWithBody().catch(() => []);

  const items = posts
    .filter((p) => !p.noindex)
    .map((p) => {
      const link = absoluteUrl(`/blog/${p.slug}`);
      const title = escapeXml(plainTitle(p.title));
      const desc = escapeXml(p.seoDescription || p.excerpt || title);
      const pubDate = (p.publishedAt ?? p.createdAt).toUTCString();
      const body = sanitizeArticleHtml(p.content).replace(/\]\]>/g, "]]]]><![CDATA[>");
      const coverAbs = p.coverImage
        ? p.coverImage.startsWith("http")
          ? p.coverImage
          : absoluteUrl(p.coverImage)
        : "";
      const enclosure = coverAbs ? `\n      <enclosure url="${escapeXml(coverAbs)}" type="image/png" length="0" />` : "";
      return `
    <item>
      <title>${title}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(p.category)}</category>
      <description>${desc}</description>${enclosure}
      <content:encoded><![CDATA[${body}]]></content:encoded>
    </item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${escapeXml(SITE.name)} | Blog</title>
    <link>${escapeXml(absoluteUrl("/blog"))}</link>
    <description>Honest notes on building an AI company in India: decisions, mistakes, AI strategy and the books behind them.</description>
    <language>en-IN</language>
    <atom:link href="${escapeXml(absoluteUrl("/blog/rss.xml"))}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300",
    },
  });
}
