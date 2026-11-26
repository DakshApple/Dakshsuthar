import Link from "next/link";
import { JsonLd, breadcrumbSchema, evoluterPageSchema, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "AI UPSC Preparation Platform | Evoluter",
  description:
    "Evoluter is an AI-powered UPSC study platform built by the Genartml team to make long-term UPSC preparation active, structured, and consistent.",
  path: "/evoluter",
  image: "/opengraph-image",
  absoluteTitle: true,
});

const FAQS = [
  {
    q: "Is Evoluter available now?",
    a: "Yes. Evoluter has launched alongside Extuter and is live for UPSC Civil Services aspirants.",
  },
  {
    q: "Who is Evoluter for?",
    a: "UPSC Civil Services aspirants across India who want active, consistent study loops across a huge syllabus instead of spending half their evening figuring out what to revise next.",
  },
  {
    q: "Is it related to Extuter?",
    a: "Yes. It is built by the same Genartml team and applies the same active-learning idea to a different exam: JEE and NEET for Extuter, UPSC for Evoluter.",
  },
];

export default function EvoluterPage() {
  return (
    <>
      <JsonLd
        data={[
          evoluterPageSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Evoluter", path: "/evoluter" },
          ]),
        ]}
      />

      <section className="page-hero" id="top">
        <div className="page-hero__label">
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--live)", animation: "pulse 2.4s infinite" }}></span>
          03 · Live · Launched
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brands/evoluter-wordmark-light.png" alt="Evoluter" className="product-hero-logo" />
        <h1 className="page-hero__title">
          AI-Powered UPSC Preparation, <em>Built Around How Aspirants Actually Study</em>
        </h1>
        <p className="page-hero__sub">
          Evoluter is an AI UPSC prep platform from the Genartml team, launched to help aspirants study actively, stay consistent across subjects, and make steady progress instead of guessing.
        </p>
      </section>

      <section className="case">
        <div className="case__wrap">
          <div className="case__block reveal">
            <h2 className="case__label">What it is</h2>
            <div className="case__body">
              <p>
                UPSC preparation is a long road with a lot of reading, and most of it is spent figuring out what to read next. Evoluter is the AI UPSC preparation platform I&apos;m building to help with that.
              </p>
              <p>
                Now live alongside <Link href="/extuter" style={{ textDecoration: "underline", color: "var(--ink)" }}>Extuter</Link>, it focuses on turning passive reading into structured daily execution.
              </p>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">Who it&apos;s for</h2>
            <div className="case__body">
              <p>
                UPSC Civil Services aspirants across India balancing prelims coverage, mains answer writing, and revision over long study cycles.
              </p>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">How it works</h2>
            <div className="case__body">
              <p>
                UPSC asks for a different kind of consistency, years of it, across a huge syllabus. Evoluter is built so aspirants can practise actively, evaluate written answers, track recurring weak spots, and stay on track across subjects without wasted evenings.
              </p>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">Why I built it</h2>
            <div className="case__body">
              <p>
                The idea is the same one behind Extuter: reduce the boredom and the confusion that make long preparation harder than it needs to be. Built by the same{" "}
                <Link href="/genartml" style={{ textDecoration: "underline", color: "var(--ink)" }}>Genartml</Link> team and improved directly from real aspirant feedback in public.
              </p>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">FAQ</h2>
            <div className="case__body">
              <div className="faq-list">
                {FAQS.map((f) => (
                  <div key={f.q} className="faq-item">
                    <h3>{f.q}</h3>
                    <p>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">Contact / Try it</h2>
            <div className="case__body">
              <p>If you&apos;re preparing for UPSC and want access or want to share feedback on what needs work, write directly.</p>
              <div style={{ display: "flex", gap: 16, marginTop: 24, flexWrap: "wrap" }}>
                <a href={`mailto:${SITE.email}?subject=Evoluter%20access`} className="btn btn--primary">
                  Get Evoluter access <span className="arrow">→</span>
                </a>
              </div>
              <div style={{ marginTop: 28, fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-3)" }}>
                Other ventures:{" "}
                <Link href="/extuter" style={{ color: "var(--ink)", textDecoration: "underline" }}>Extuter</Link> ·{" "}
                <Link href="/genartml" style={{ color: "var(--ink)", textDecoration: "underline" }}>Genartml</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
