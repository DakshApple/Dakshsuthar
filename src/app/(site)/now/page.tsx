import { IstClock } from "@/components/site/IstClock";
import { RichTitle } from "@/components/site/RichTitle";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { getNowSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "Now",
  description: "What Daksh is actually working on right now. Updated weekly.",
  path: "/now",
  image: "/opengraph-image",
});

export default async function NowPage() {
  const now = await getNowSettings();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Now", path: "/now" }])} />

      <section className="page-hero" id="top">
        <div className="page-hero__label">
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--live)", animation: "pulse 2.4s infinite" }}></span>
          04 · Right now
        </div>
        <h1 className="page-hero__title">
          Right<em>now.</em>
        </h1>
        <p className="page-hero__sub">
          What I&apos;m actually working on, reading, and thinking about. Updated every week, usually Sundays. If it&apos;s more than a week stale, ping me and I&apos;ll fix it.
        </p>
      </section>

      <section className="section now">
        <div className="section__head reveal">
          <div className="section__label">Building</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Ordered by attention
          </div>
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
      </section>

      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="section__head reveal">
          <div className="section__label">Consuming</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Currently in rotation
          </div>
        </div>

        <div className="now__list">
          {now.consuming.map((item, i) => (
            <div key={i} className="now__row reveal">
              <span className="now__num">→</span>
              <span className="now__task">
                <RichTitle text={item.task} />
              </span>
              <span className="now__meta">{item.meta}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ textAlign: "center" }}>
        <div className="now__stamp" style={{ justifyContent: "center", marginBottom: 32 }}>
          <span className="dot"></span>
          <span>
            Last updated: {now.updatedLabel} · Live from Ahmedabad · <IstClock /> IST
          </span>
        </div>
        <p style={{ color: "var(--ink-3)", fontSize: "var(--s-2)" }}>
          This page is inspired by{" "}
          <a href="https://nownownow.com" target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink-2)", borderBottom: "1px solid var(--ink-4)" }}>
            nownownow.com
          </a>
          .
        </p>
      </section>
    </>
  );
}
