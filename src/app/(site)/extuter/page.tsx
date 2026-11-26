import Link from "next/link";
import { getPublishedPosts } from "@/lib/posts";
import { JsonLd, breadcrumbSchema, extuterPageSchema, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "AI Study App for JEE and NEET | Extuter",
  description:
    "Extuter is an AI study companion for JEE and NEET aspirants. Make exam prep less boring and more active. Live since 3 October 2026.",
  path: "/extuter",
  image: "/opengraph-image",
  absoluteTitle: true,
});

const FAQS = [
  {
    q: "What is Extuter?",
    a: "Extuter is an AI study companion built for JEE and NEET aspirants. Instead of giving students another passive library of videos or PDFs, it keeps studying active so students stay engaged and clear on what to work on next.",
  },
  {
    q: "Is Extuter a replacement for coaching?",
    a: "No. Extuter is designed as a daily study companion alongside whatever coaching, books, or classes you already use, focused on keeping self-study active instead of passive.",
  },
  {
    q: "Who is it for?",
    a: "Students preparing for JEE Main, JEE Advanced, and NEET UG across India who want an active study companion when preparing on their own.",
  },
  {
    q: "When did Extuter launch?",
    a: "Extuter launched publicly on 3 October 2026 and is live at extuter.com, where students can try it directly and share feedback.",
  },
];

export default async function ExtuterPage() {
  const posts = await getPublishedPosts().catch(() => []);
  const liveSlugs = new Set(posts.map((p) => p.slug));
  const hasStoryPost = liveSlugs.has("why-im-building-extuter-ai-study-app");

  return (
    <>
      <JsonLd
        data={[
          extuterPageSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Extuter", path: "/extuter" },
          ]),
        ]}
      />

      <section className="page-hero" id="top">
        <div className="page-hero__label">
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--live)", animation: "pulse 2.4s infinite" }}></span>
          02 · Live since 3 October 2026
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brands/extuter-lockup-light.png" alt="Extuter: Turn Dreams Into Ranks." className="product-hero-logo" />
        <h1 className="page-hero__title">
          The AI Study Companion for <em>JEE and NEET Aspirants</em>
        </h1>
        <p className="page-hero__sub">
          Extuter makes exam prep less boring and less lonely. An AI app that helps JEE and NEET students stay with their studies instead of just reading through them. Live since 3 October 2026.
        </p>
      </section>

      <section className="case">
        <div className="case__wrap">
          <div className="case__block reveal">
            <h2 className="case__label">What it is</h2>
            <div className="case__body">
              <p>
                Extuter is an AI study companion for JEE and NEET aspirants. It&apos;s not another library of videos or static PDFs.
              </p>
              <p>
                It&apos;s built to make studying active: the student does something, gets a response and keeps going, instead of passively watching and hoping it sticks.
              </p>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">Who it&apos;s for</h2>
            <div className="case__body">
              <p>
                Students preparing for JEE Main, JEE Advanced, and NEET UG across India.
              </p>
              <p>
                JEE and NEET prep has plenty of content. What it lacks is something that keeps a student in the chair at 11 pm when the same chapter has gone dull for the third time. That is what Extuter is built for.
              </p>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">How it works</h2>
            <div className="case__body">
              <p>
                The aim is simple: reduce the boredom that makes good students quit early. Instead of passively scrolling notes or switching between ten tabs, students work actively with guided questions, immediate feedback, and syllabus-aware help.
              </p>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">Why I built it</h2>
            <div className="case__body">
              <p>
                We launched Extuter on 3 October 2026, earlier than felt comfortable, because I&apos;d already learned what happens to a product you perfect in private. Real students found real problems in the first days, and that&apos;s how it&apos;s getting better.
              </p>
              <p>
                Extuter comes from the same team behind{" "}
                <Link href="/genartml" style={{ textDecoration: "underline", color: "var(--ink)" }}>Genartml</Link>, whose client work funds both Extuter and{" "}
                <Link href="/evoluter" style={{ textDecoration: "underline", color: "var(--ink)" }}>Evoluter</Link>.{" "}
                {hasStoryPost ? (
                  <Link href="/blog/why-im-building-extuter-ai-study-app" style={{ textDecoration: "underline", color: "var(--ink)" }}>
                    Read why I&apos;m building Extuter →
                  </Link>
                ) : null}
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
            <h2 className="case__label">Try Extuter</h2>
            <div className="case__body">
              <p>
                If you&apos;re preparing for JEE or NEET, try Extuter at extuter.com and tell me what breaks or feels boring. I read every message.
              </p>
              <div style={{ display: "flex", gap: 16, marginTop: 24, flexWrap: "wrap" }}>
                <a href={SITE.extuterUrl} rel="noopener" className="btn btn--primary">
                  Open Extuter <span className="arrow">→</span>
                </a>
              </div>
              <div style={{ marginTop: 28, fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-3)" }}>
                Other ventures:{" "}
                <Link href="/genartml" style={{ color: "var(--ink)", textDecoration: "underline" }}>Genartml</Link> ·{" "}
                <Link href="/evoluter" style={{ color: "var(--ink)", textDecoration: "underline" }}>Evoluter</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
