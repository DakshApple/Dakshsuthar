import { JournalList } from "@/components/site/JournalList";
import { COVER_ALTS } from "@/lib/content";
import { formatLongDate, getPublishedPosts, plainTitle } from "@/lib/posts";
import { JsonLd, blogSchema, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Blog | Daksh Suthar: Notes from building Genartml",
  description: "Honest notes on building an AI company in India: decisions, mistakes, AI strategy and the books behind them.",
  path: "/blog",
  image: "/opengraph-image",
  absoluteTitle: true,
});

export default async function BlogIndexPage() {
  const posts = await getPublishedPosts();
  const cards = posts.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    readingMinutes: p.readingMinutes,
    dateLabel: formatLongDate(p.publishedAt ?? p.createdAt),
    coverImage: p.coverImage || `/og/${p.slug}`,
    coverAlt: COVER_ALTS[p.slug] || plainTitle(p.title),
  }));

  return (
    <>
      <JsonLd
        data={[
          blogSchema(posts.map((p) => ({ title: plainTitle(p.title), slug: p.slug, publishedAt: p.publishedAt }))),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />

      <section className="page-hero" id="top">
        <div className="page-hero__label">03 · Blog</div>
        <h1 className="page-hero__title">
          Notes from building<em>Genartml.</em>
        </h1>
        <p className="page-hero__sub">
          Honest notes on building an AI company in India: decisions, mistakes, AI strategy and the books behind them.
        </p>
      </section>

      <section className="section" style={{ paddingTop: 60 }}>
        <JournalList posts={cards} />
      </section>
    </>
  );
}
