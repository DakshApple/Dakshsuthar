import Link from "next/link";
import { Counter } from "@/components/site/Counter";
import { IstClock } from "@/components/site/IstClock";
import { Manifesto } from "@/components/site/Manifesto";
import { ProductRowBrand } from "@/components/site/ProductBrand";
import { RichTitle } from "@/components/site/RichTitle";
import { formatMonthYear, getPublishedPosts } from "@/lib/posts";
import { pageMetadata } from "@/lib/seo";
import { getNowSettings, getProductsSettings } from "@/lib/settings";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: SITE.title,
  description: SITE.description,
  path: "/",
  ogTitle: "Daksh Suthar | Founder, Builder, Thinker",
  image: "/opengraph-image",
});

export default async function HomePage() {
  const [posts, now, products] = await Promise.all([
    getPublishedPosts(),
    getNowSettings(),
    getProductsSettings(),
  ]);
  const latestPosts = posts.slice(0, 4);

  return (
    <>
      {/* HERO */}
      <section className="hero" id="top">
        <div className="hero__eyebrow">
          <span className="dot"></span>
          <span>Available for a small number of new projects</span>
        </div>

        <h1 className="hero__name">Daksh Suthar</h1>

        <h2 className="hero__headline">
          <span className="word"><span style={{ animationDelay: ".55s" }}>I</span></span>{" "}
          <span className="word"><span style={{ animationDelay: ".65s" }}>build</span></span>{" "}
          <span className="word"><span style={{ animationDelay: ".75s" }}>things</span></span>{" "}
          <span className="word"><span style={{ animationDelay: ".85s" }}>that</span></span>{" "}
          <span className="word"><em><span style={{ animationDelay: ".95s" }}>shouldn&apos;t</span></em></span>{" "}
          <span className="word"><em><span style={{ animationDelay: "1.05s" }}>exist</span></em></span>{" "}
          <span className="word"><em><span style={{ animationDelay: "1.15s" }}>yet.</span></em></span>
        </h2>

        <p className="hero__sub">
          Founder of <strong style={{ color: "var(--ink)" }}>Genartml</strong>. Building AI products, companies and systems at the intersection of technology, business and human behaviour. Mostly out of Ahmedabad, sometimes out of a plane.
        </p>

        <div className="hero__ctas">
          <a href="#building" className="btn btn--primary">
            Explore the work <span className="arrow">→</span>
          </a>
          <Link href="/book" className="btn btn--ghost">
            Book a meeting <span className="arrow">↗</span>
          </Link>
        </div>

        <div className="hero__scroll">
          <span>Scroll to explore</span>
          <div className="line"></div>
        </div>

        <div className="hero__meta">
          <span className="k">Location</span>
          <span>Ahmedabad · IST</span>
        </div>
      </section>

      {/* PRODUCTS LAUNCHED BANNER */}
      <div className="launch-banner">
        <div className="launch-banner__pulse">
          <span className="d"></span>Now live
        </div>
        <div className="launch-banner__text">
          <span className="launch-banner__marks">
            <span className="launch-banner__mark launch-banner__mark--extuter">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/extuter-mark-light.png" alt="" />
            </span>
            <span className="launch-banner__mark launch-banner__mark--evoluter">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/evoluter-mark-light.png" alt="" />
            </span>
          </span>
          <strong>Extuter &amp; Evoluter</strong> have launched for JEE, NEET, and UPSC aspirants.
        </div>
        <Link href="/products" className="launch-banner__cta">
          Explore the products <span>→</span>
        </Link>
      </div>

      {/* BUILDING */}
      <section className="section" id="building">
        <div className="section__head reveal">
          <div className="section__label">01 · Currently building</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Three products. One operator.
          </div>
        </div>

        <div className="building__list">
          {products.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="building__row reveal">
              <span className="building__num">{p.num}</span>
              <span className="building__name">
                <ProductRowBrand slug={p.slug} name={p.name} />
              </span>
              <span className="building__desc">
                {p.desc}{" "}
                {p.highlight ? <strong style={{ color: "var(--live)" }}>{p.highlight}</strong> : null}
              </span>
              <span className={`building__status ${p.statusType}`}>
                <span className="s"></span>
                {p.statusLabel}
              </span>
              <span className="building__arrow">↗</span>
            </Link>
          ))}
        </div>

        <div className="consult-banner reveal">
          <div className="consult-banner__left">
            <div className="consult-banner__eyebrow">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/genartml-mark-light.png" alt="Genartml" width={18} height={18} />
              <span>Genartml · Free 30-minute AI consultation</span>
            </div>
            <h3 className="consult-banner__title">Not sure where AI fits in your business?</h3>
            <p className="consult-banner__desc">
              Get on a free 30-minute consultation call with us at Genartml. We&apos;ll understand how your business runs, show you where AI can speed things up and help you grow, and tell you plainly where you don&apos;t need AI yet.
            </p>
          </div>
          <div className="consult-banner__actions">
            <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
              Book free 30-min call <span className="arrow">→</span>
            </Link>
            <Link href="/blog/free-30-minute-ai-consultation-genartml" className="consult-banner__link">
              Why we&apos;re offering this ↗
            </Link>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="proof">
        <div className="proof__grid reveal">
          <div className="proof__stat">
            <Counter n={products.length} />
            <div className="proof__l">Products live</div>
          </div>
          <div className="proof__stat">
            <Counter n={9} />
            <div className="proof__l">Team at Genartml</div>
          </div>
          <div className="proof__stat">
            <div className="proof__n">Diwali 2027</div>
            <div className="proof__l">Ahmedabad goal</div>
          </div>
          <div className="proof__stat">
            <div className="proof__n">∞</div>
            <div className="proof__l">Days spent building</div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about" id="about">
        <div className="section__head reveal">
          <div className="section__label">02 · The founder behind it</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Ahmedabad, India
          </div>
        </div>

        <div className="about__grid">
          <div>
            <h2 className="about__title reveal">
              Ahmedabad.<em>Building anyway.</em>
            </h2>
            <div className="reveal" style={{ maxWidth: 340, marginTop: 32 }}>
              <div className="photo-frame" style={{ aspectRatio: "4 / 5" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/photos/daksh-skyline.jpg" alt="Daksh Suthar" style={{ objectPosition: "center 20%" }} />
              </div>
              <div className="photo-caption">
                <span>Daksh Suthar</span>
                <span>Ahmedabad</span>
              </div>
            </div>
          </div>
          <div className="about__body reveal">
            <p>I&apos;m Daksh, founder of Genartml in Ahmedabad, focused on building products, understanding people, and turning ideas into systems that work reliably.</p>
            <p>
              I didn&apos;t have some grand plan to start a company. It started pretty randomly: I just liked tinkering and building stuff on my laptop, stumbled into AI, and got completely obsessed with what you can ship with <strong>AI, distribution, and speed</strong>.
            </p>
            <p>I dropped out of college to work on this full-time. That&apos;s not a badge; it&apos;s just the honest answer to &ldquo;how do you have time?&rdquo;.</p>
            <p>
              <Link href="/about" style={{ color: "var(--ink)", borderBottom: "1px solid var(--ink-3)", paddingBottom: 2 }}>
                Read the longer version →
              </Link>
            </p>
          </div>
        </div>

        <div className="timeline reveal">
          <div className="timeline__row">
            <span className="timeline__year">Early</span>
            <span className="timeline__text">
              Built my first website and got pulled into building products on my laptop.
            </span>
          </div>
          <div className="timeline__row">
            <span className="timeline__year">2024</span>
            <span className="timeline__text">
              First real product. First real failure. <em>Kept going.</em>
            </span>
          </div>
          <div className="timeline__row">
            <span className="timeline__year">2025</span>
            <span className="timeline__text">Started building seriously. Dropped out of college.</span>
          </div>
          <div className="timeline__row">
            <span className="timeline__year">2026</span>
            <span className="timeline__text">Genartml grew to a team of 9. Launched Extuter (3 Oct) and Evoluter.</span>
          </div>
          <div className="timeline__row now">
            <span className="timeline__year">Now</span>
            <span className="timeline__text">
              <em>Making Genartml the company Ahmedabad thinks of for software &amp; AI by Diwali 2027.</em>
            </span>
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <Manifesto />

      {/* NOW PREVIEW */}
      <section className="section now" id="now">
        <div className="section__head reveal">
          <div className="section__label">03 · Right now</div>
          <Link href="/now" className="section__label" style={{ color: "var(--ink-2)" }}>
            <span
              className="dot"
              style={{
                display: "inline-block",
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--live)",
                marginRight: 8,
                verticalAlign: "middle",
              }}
            ></span>
            Full log →
          </Link>
        </div>

        <div className="now__list">
          {now.building.map((item, i) => (
            <div key={i} className="now__row reveal">
              <span className="now__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="now__task">
                <RichTitle text={item.task} />
              </span>
              <span className="now__meta">{item.meta}</span>
            </div>
          ))}
        </div>

        <div className="now__stamp">
          <span className="dot"></span>
          <span>
            Live from Ahmedabad · <IstClock /> IST
          </span>
        </div>
      </section>

      {/* BLOG PREVIEW (LIVE FROM DB) */}
      <section className="section" id="blog">
        <div className="section__head reveal">
          <div className="section__label">04 · Inside my head</div>
          <Link href="/blog" className="section__label" style={{ color: "var(--ink-2)" }}>
            All posts →
          </Link>
        </div>

        <div className="journal__grid">
          {latestPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="journal__card reveal">
              <div className="journal__meta">
                <span className="journal__cat">{post.category}</span>
                <span>{formatMonthYear(post.publishedAt)}</span>
                <span>{post.readingMinutes} min</span>
              </div>
              <h3 className="journal__title">
                <RichTitle text={post.title} />
              </h3>
              <span className="journal__read">
                Read post <span className="arrow">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA BOOK */}
      <section className="section book" id="cta-book">
        <div className="section__head reveal">
          <div className="section__label">05 · Talk to me</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Once I know why.
          </div>
        </div>

        <div className="book__wrap">
          <h2 className="book__lede reveal">
            Get on my calendar.
            <br />
            <em>Once I know why.</em>
          </h2>
          <p className="book__sub reveal">
            Book a free 30-minute AI consultation with Genartml to map where AI can speed up your business, or reach out for a founder conversation. Tell me what you want to talk about and I&apos;ll read it personally.
          </p>
          <div className="reveal" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
              Free 30-min AI consultation <span className="arrow">→</span>
            </Link>
            <Link href="/book" className="btn btn--ghost">
              Founder meeting <span className="arrow">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
