import Link from "next/link";
import { ProductRowBrand } from "@/components/site/ProductBrand";
import { RichTitle } from "@/components/site/RichTitle";
import { formatLongDate, getPublishedPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import { getProductsSettings } from "@/lib/settings";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: SITE.title,
  description: SITE.description,
  path: "/",
  ogTitle: "Daksh Suthar | Founder of Genartml",
  image: "/opengraph-image",
});

export default async function HomePage() {
  const [posts, products] = await Promise.all([
    getPublishedPosts(),
    getProductsSettings(),
  ]);
  const latestPosts = posts.slice(0, 5);

  return (
    <div className="home-shell" id="top">
      {/* 01 · HERO */}
      <section className="m-hero">
        <div className="m-hero__eyebrow">Ahmedabad, India · Genartml, Extuter &amp; Evoluter</div>
        <h1 className="m-hero__title">
          Daksh Suthar.
          <em>Building AI systems that actually run.</em>
        </h1>
        <p className="m-hero__sub">
          Founder of <strong>Genartml</strong>, a nine-person AI automation company building voice agents, workflows, and custom software for Indian businesses. That work funds Extuter and Evoluter.
        </p>
        <div className="m-hero__ctas">
          <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
            Free 30-min AI call <span className="arrow">→</span>
          </Link>
          <Link href="/blog" className="btn btn--ghost">
            Read the blog
          </Link>
        </div>
      </section>

      {/* 02 · VENTURES */}
      <section className="m-section" id="building">
        <div className="m-section__head">
          <span className="m-section__label">Ventures</span>
          <Link href="/products" className="m-section__more">
            All products →
          </Link>
        </div>

        <div className="m-ventures">
          {products.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="m-venture">
              <div className="m-venture__top">
                <ProductRowBrand slug={p.slug} name={p.name} />
                <span className={`building__status ${p.statusType}`}>
                  <span className="s"></span>
                  {p.statusLabel}
                </span>
              </div>
              <p className="m-venture__desc">
                {p.desc} {p.highlight ? <strong style={{ color: "var(--ink)" }}>{p.highlight}</strong> : null}
              </p>
            </Link>
          ))}
        </div>

        <div className="m-consult">
          <div className="m-consult__body">
            <span className="m-consult__tag">Genartml · Free 30-min AI consultation</span>
            <p>
              Unsure where AI helps your business, or where it doesn&apos;t? Book a free 30-minute call. We look at how you operate and give you an honest map before you spend a rupee.
            </p>
          </div>
          <div className="m-consult__actions">
            <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
              Book free call <span className="arrow">→</span>
            </Link>
            <Link href="/blog/free-30-minute-ai-consultation-genartml" className="m-section__more">
              How it works ↗
            </Link>
          </div>
        </div>
      </section>

      {/* 03 · LATEST WRITING */}
      <section className="m-section" id="blog">
        <div className="m-section__head">
          <span className="m-section__label">Latest writing</span>
          <Link href="/blog" className="m-section__more">
            All posts →
          </Link>
        </div>

        {latestPosts.length === 0 ? (
          <p style={{ color: "var(--ink-3)", fontSize: "var(--s-2)" }}>New posts go live every alternate day.</p>
        ) : (
          <div className="writing-list">
            {latestPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="writing-row">
                <div className="writing-row__main">
                  <h2 className="writing-row__title">
                    <RichTitle text={post.title} />
                  </h2>
                  {post.excerpt ? <p className="writing-row__excerpt">{post.excerpt}</p> : null}
                </div>
                <div className="writing-row__meta">
                  <span>{formatLongDate(post.publishedAt ?? post.createdAt)}</span>
                  <span className="writing-row__sep">·</span>
                  <span>{post.readingMinutes} min</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 04 · ABOUT */}
      <section className="m-section" id="about">
        <div className="m-section__head">
          <span className="m-section__label">About</span>
          <Link href="/about" className="m-section__more">
            Full story →
          </Link>
        </div>

        <div className="m-about">
          <div className="photo-frame m-about__photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/daksh-skyline.jpg" alt="Daksh Suthar" style={{ objectPosition: "center 20%" }} />
          </div>
          <div className="m-about__body">
            <p>
              I started randomly by tinkering with software on my laptop, got into AI, and dropped out of college to build full-time. Today my goal is simple: by <strong>Diwali 2027</strong>, Genartml is the company Ahmedabad thinks of first when a business needs software or AI built properly.
            </p>
            <p>
              I write honest notes on AI systems, founder decisions, and shipping products every alternate day on this blog.
            </p>
            <div className="m-about__links">
              <Link href="/about">More about me →</Link>
              <Link href="/now">What I&apos;m doing now →</Link>
              <Link href="/contact">Contact →</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
