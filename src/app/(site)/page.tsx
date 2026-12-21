import Link from "next/link";
import {
  ConsultFlowGraphic,
  DiwaliTimelineGraphic,
  HeroUnderline,
  PortraitMarks,
  VentureGraphic,
} from "@/components/site/CoreGraphics";
import { IstClock } from "@/components/site/IstClock";
import { ProductRowBrand } from "@/components/site/ProductBrand";
import { RichTitle } from "@/components/site/RichTitle";
import { formatLongDate, getPublishedPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import { getNowSettings, getProductsSettings } from "@/lib/settings";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: SITE.title,
  description: SITE.description,
  path: "/",
  ogTitle: "Daksh Suthar | Founder of Genartml",
  image: "/opengraph-image",
});

const SNAPSHOTS = [
  {
    src: "/photos/daksh-mountains-wide.jpg",
    alt: "Daksh Suthar standing on a mountain ridge above clouds",
    caption: "offline, above the clouds",
    position: "center 45%",
  },
  {
    src: "/photos/daksh-studio.jpg",
    alt: "Daksh Suthar sitting on a desk with his laptop",
    caption: "between builds",
    position: "center 20%",
  },
  {
    src: "/photos/daksh-speaking.jpg",
    alt: "Daksh Suthar speaking on stage",
    caption: "on stage",
    position: "center 18%",
  },
  {
    src: "/photos/daksh-ai-tee.jpg",
    alt: "Daksh Suthar wearing an AI content chaos and cookies t-shirt",
    caption: "content, chaos & cookies",
    position: "center 28%",
  },
];

export default async function HomePage() {
  const [posts, products, now] = await Promise.all([
    getPublishedPosts(),
    getProductsSettings(),
    getNowSettings(),
  ]);
  const latestPosts = posts.slice(0, 5);
  const buildingNow = (now.building ?? []).slice(0, 4);
  const consumingNow = (now.consuming ?? []).slice(0, 4);

  return (
    <div className="home-shell" id="top">
      {/* 01 · PERSONAL SPLIT HERO */}
      <section className="m-hero m-hero--split m-hero--canvas">
        <div className="m-hero__copy">
          <div className="m-hero__eyebrow">
            <span className="m-hero__dot" aria-hidden="true" />
            <span>
              Ahmedabad · <IstClock suffix=" IST" /> · Diwali 2027
            </span>
          </div>
          <h1 className="m-hero__title">
            Hey, I&apos;m{" "}
            <span className="m-hero__name">
              Daksh.
              <HeroUnderline />
            </span>
            <em>Tinkering with AI, shipping products, figuring it out in public.</em>
          </h1>
          <p className="m-hero__sub">
            I got into tech completely randomly, got obsessed with AI, and dropped out of college to build full-time. Today I run <strong>Genartml</strong> with nine people in Ahmedabad, ship Extuter and Evoluter on the side, and argue with AI models before making big bets.
          </p>
          <div className="m-hero__ctas">
            <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
              Have a chat on AI <span className="arrow">→</span>
            </Link>
            <Link href="/blog" className="btn btn--ghost">
              Read my notes
            </Link>
            <Link href="/ask" className="m-section__more m-hero__ask">
              Ask me anything ↗
            </Link>
          </div>
        </div>

        <div className="m-hero__card">
          <div className="m-hero__portrait-wrap">
            <PortraitMarks />
            <div className="photo-frame m-hero__portrait">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/daksh-skyline.jpg"
                alt="Daksh Suthar smiling over the city skyline"
                fetchPriority="high"
                style={{ objectPosition: "center 18%" }}
              />
            </div>
          </div>
          <div className="m-hero__sigrow">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/signature-light.png"
              alt="Daksh signature"
              className="m-hero__sig"
            />
            <span className="m-hero__loc">Ahmedabad, IN</span>
          </div>
        </div>
      </section>

      {/* 02 · REAL-LIFE SNAPSHOTS */}
      <section className="m-section m-section--tight" aria-label="Snapshots">
        <div className="core-strip">
          {SNAPSHOTS.map((item) => (
            <figure key={item.src} className="core-card">
              <div className="photo-frame core-card__frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  style={{ objectPosition: item.position }}
                />
              </div>
              <figcaption className="core-card__cap">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 03 · WHAT I'M BUILDING */}
      <section className="m-section" id="building">
        <div className="m-section__head">
          <span className="m-section__label">What I&apos;m building</span>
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
              <div className="m-venture__content">
                <p className="m-venture__desc">
                  {p.desc} {p.highlight ? <strong style={{ color: "var(--ink)" }}>{p.highlight}</strong> : null}
                </p>
                <div className="m-venture__art">
                  <VentureGraphic slug={p.slug} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="m-consult">
          <div className="m-consult__body">
            <span className="m-consult__tag">Genartml · Free 30-min chat on AI</span>
            <p>
              I keep 30-minute slots open with our team for business owners who want an honest look at where AI fits. Tell us how you operate, and we will map out what speeds up growth and what isn&apos;t worth automating. Real humans, zero pitch deck.
            </p>
            <ConsultFlowGraphic />
          </div>
          <div className="m-consult__actions">
            <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
              Have a chat on AI <span className="arrow">→</span>
            </Link>
            <Link href="/blog/free-30-minute-ai-consultation-genartml" className="m-section__more">
              Why I started this ↗
            </Link>
          </div>
        </div>
      </section>

      {/* 04 · RIGHT NOW */}
      <section className="m-section" id="now">
        <div className="m-section__head">
          <span className="m-section__label">Right now · {now.updatedLabel}</span>
          <Link href="/now" className="m-section__more">
            Full /now log →
          </Link>
        </div>

        <DiwaliTimelineGraphic />

        <div className="core-now">
          <div>
            <h2 className="core-now__heading">Building</h2>
            <ul className="core-now__list">
              {buildingNow.map((item, idx) => (
                <li key={`${item.task}-${idx}`} className="core-now__row">
                  <span>
                    <RichTitle text={item.task} />
                  </span>
                  <span className="core-now__meta">{item.meta}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="core-now__heading">Reading &amp; thinking</h2>
            <ul className="core-now__list">
              {consumingNow.map((item, idx) => (
                <li key={`${item.task}-${idx}`} className="core-now__row">
                  <span>
                    <RichTitle text={item.task} />
                  </span>
                  <span className="core-now__meta">{item.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 05 · LATEST NOTES + SIGN-OFF */}
      <section className="m-section" id="blog">
        <Link href="/ai-business-ideas-2027" className="ideas-promo">
          <div className="ideas-promo__body">
            <span className="ideas-promo__tag">New playbook · 2027</span>
            <p className="ideas-promo__title">Top 10 AI Business Ideas to Work On for 2027</p>
            <p className="ideas-promo__sub">Researched execution blueprints, capital needs, and honest risk appetites. Zero thin wrappers.</p>
          </div>
          <span className="ideas-promo__cta">
            Explore all 10 <span className="arrow">→</span>
          </span>
        </Link>

        <div className="m-section__head">
          <span className="m-section__label">Latest notes</span>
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

        <div className="m-signoff">
          <div className="m-signoff__left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/signature-light.png"
              alt="Daksh signature"
              className="m-signoff__sig"
            />
            <p>Always happy to talk AI systems, products, or books over chai in Ahmedabad.</p>
          </div>
          <div className="m-signoff__links">
            <Link href="/about">Full story →</Link>
            <Link href="/ask">Ask me anything →</Link>
            <Link href="/contact">Contact →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
