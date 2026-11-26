import { AskExperience } from "@/components/site/AskExperience";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ask Daksh",
  description: "Ask Daksh anything about building Genartml, AI automation, Extuter, Evoluter, or dropping out to build.",
  path: "/ask",
  image: "/opengraph-image",
});

export default function AskPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Ask Daksh", path: "/ask" }])} />

      <section className="page-hero" id="top">
        <div className="page-hero__label">Ask</div>
        <h1 className="page-hero__title">
          Ask me<em>anything.</em>
        </h1>
        <p className="page-hero__sub">
          A question box that sends directly to me, plus an instant AI mode grounded in my own essays and notes. If yours is a good one, I&apos;ll answer it here or on Instagram, usually within the week.
        </p>
        <div className="author-pill">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/daksh-portrait-warm.jpg" alt="Daksh Suthar" className="author-avatar" style={{ width: 42, height: 42, objectPosition: "center 22%" }} />
          <span>Daksh Suthar · Reads every submission personally</span>
        </div>
      </section>

      <section className="section">
        <AskExperience />
      </section>

      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="section__head reveal">
          <div className="section__label">Previously answered</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Selected questions
          </div>
        </div>

        <div style={{ maxWidth: 720, display: "flex", flexDirection: "column", gap: 40 }}>
          <div className="reveal">
            <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 12 }}>
              Q · Aug 2026
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "var(--s-4)", color: "var(--ink)", marginBottom: 16, letterSpacing: "-0.01em" }}>
              &ldquo;How do you get a client to trust a small team?&rdquo;
            </div>
            <p style={{ color: "var(--ink-2)", lineHeight: 1.7 }}>
              Two things: <strong style={{ color: "var(--ink)" }}>specificity</strong> and <strong style={{ color: "var(--ink)" }}>receipts</strong>. Don&apos;t pitch &ldquo;AI automation&rdquo;. Sit with the owner, find the exact manual problem, and show a working demo on a real call. Everything else gets out of the way when the work works.
            </p>
          </div>
          <div className="reveal">
            <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 12 }}>
              Q · Jul 2026
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "var(--s-4)", color: "var(--ink)", marginBottom: 16, letterSpacing: "-0.01em" }}>
              &ldquo;What&apos;s the biggest mistake founders make with first products?&rdquo;
            </div>
            <p style={{ color: "var(--ink-2)", lineHeight: 1.7 }}>
              Building the wrong thing beautifully. If you spend six months polishing a product nobody&apos;s asked for, you&apos;ve learned nothing except how to hide from customers. Ship the ugly version this week. Talk to the people who bought it. Then decide what&apos;s worth polishing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
