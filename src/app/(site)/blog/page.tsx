import Link from "next/link";
import { HeroUnderline } from "@/components/site/CoreGraphics";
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
    <div className="home-shell" id="top">
      <JsonLd
        data={[
          blogSchema(posts.map((p) => ({ title: plainTitle(p.title), slug: p.slug, publishedAt: p.publishedAt }))),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />

      <section className="blog-hero m-hero--canvas">
        <div className="blog-hero__meta">
          <div className="m-hero__eyebrow blog-hero__eyebrow">
            <span className="m-hero__dot" aria-hidden="true" />
            <span>
              Blog · {posts.length} {posts.length === 1 ? "note" : "notes"} · Every alternate day
            </span>
          </div>
          <Link href="/blog/rss.xml" className="m-section__more">
            RSS feed ↗
          </Link>
        </div>

        <h1 className="blog-hero__title">
          Notes from building{" "}
          <span className="m-hero__name">
            <em>Genartml.</em>
            <HeroUnderline />
          </span>
        </h1>
        <p className="blog-hero__sub">
          Honest notes on building an AI company in India: real decisions, voice AI, shipping products early, and the books behind them.
        </p>
      </section>

      <section className="blog-feed">
        <JournalList posts={cards} />
      </section>

      <section className="blog-foot-cta">
        <p>Have a question about AI systems or building products in India?</p>
        <div className="blog-foot-cta__links">
          <Link href="/ask" className="m-section__more">
            Suggest a topic →
          </Link>
          <Link href="/book?topic=free-ai-consultation" className="btn btn--ghost">
            Free 30-min consultation <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
