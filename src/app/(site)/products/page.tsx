import Link from "next/link";
import { Counter } from "@/components/site/Counter";
import { ProductRowBrand } from "@/components/site/ProductBrand";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { getProductsSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Products: Genartml, Extuter, Evoluter | Daksh Suthar",
  description:
    "The three ventures I'm building: Genartml (AI automation), Extuter (AI study app for JEE and NEET) and Evoluter (AI UPSC prep). Status and links.",
  path: "/products",
  image: "/opengraph-image",
  absoluteTitle: true,
});

export default async function ProductsPage() {
  const products = await getProductsSettings();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])} />

      <section className="page-hero" id="top">
        <div className="page-hero__label">01 · Products</div>
        <h1 className="page-hero__title">
          What I&apos;m Building: <em>Genartml, Extuter and Evoluter</em>
        </h1>
        <p className="page-hero__sub">
          I run three things. Genartml is the AI automation company that pays the bills and builds for businesses across India. Extuter and Evoluter are study products for JEE/NEET and UPSC students, funded by Genartml&apos;s client work. They share one idea: AI that does the work properly instead of looking impressive.
        </p>
      </section>

      <section className="section" style={{ paddingTop: 60 }}>
        <div className="building__list">
          {products.map((p) => (
            <Link key={p.slug} href={`/${p.slug}`} className="building__row reveal">
              <span className="building__num">{p.num}</span>
              <span className="building__name">
                <ProductRowBrand slug={p.slug} name={p.name} />
              </span>
              <span className="building__desc">
                {p.desc} {p.highlight ? <strong style={{ color: "var(--live)" }}>{p.highlight}</strong> : null}
              </span>
              <span className={`building__status ${p.statusType}`}>
                <span className="s"></span>
                {p.statusLabel}
              </span>
              <span className="building__arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="proof">
        <div className="proof__grid reveal">
          <div className="proof__stat">
            <Counter n={products.length} />
            <div className="proof__l">Ventures live</div>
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
            <div className="proof__n">Ahmedabad</div>
            <div className="proof__l">Home base</div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="section__head reveal">
          <div className="section__label">The through-line</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            What connects all three
          </div>
        </div>

        <div style={{ maxWidth: 640 }}>
          <p
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(28px,3.6vw,44px)",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "var(--ink)",
              marginBottom: 32,
            }}
            className="reveal"
          >
            Every product I build tries to <em style={{ color: "var(--ink-2)" }}>remove friction from someone&apos;s day</em>.
          </p>
          <p style={{ color: "var(--ink-2)", fontSize: "var(--s-3)", lineHeight: 1.7, marginBottom: 20 }} className="reveal">
            Genartml removes the &ldquo;why is this task still manual&rdquo; friction for an operations team in India. Extuter keeps a JEE or NEET aspirant engaged instead of drifting through stale chapters at 11 pm. Evoluter gives UPSC aspirants active structure across a long syllabus.
          </p>
          <p style={{ color: "var(--ink-2)", fontSize: "var(--s-3)", lineHeight: 1.7 }} className="reveal">
            Different markets, different users, same standard: software that works reliably in practice.
          </p>
          <div className="reveal" style={{ display: "flex", gap: 16, marginTop: 28, flexWrap: "wrap", alignItems: "center" }}>
            <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
              Free 30-min AI consultation (Genartml) <span className="arrow">→</span>
            </Link>
            <Link href="/blog/free-30-minute-ai-consultation-genartml" style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-2)", textDecoration: "underline" }}>
              Read what happens on the call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
