import Link from "next/link";
import { getPublishedPosts } from "@/lib/posts";
import { JsonLd, breadcrumbSchema, genartmlPageSchema, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata({
  title: "AI Automation Company in India | Genartml, Ahmedabad",
  description:
    "Genartml builds voice AI agents, workflow automation and custom AI for Indian businesses. Book a free 30-minute AI consultation to map what to automate.",
  path: "/genartml",
  image: "/opengraph-image",
  absoluteTitle: true,
});

const FAQS = [
  {
    q: "What happens on Genartml's free 30-minute AI consultation call?",
    a: "We spend 30 minutes understanding how your business operates today, show you the exact places where AI can speed up your work and support growth, and tell you honestly where AI does not make sense yet so you avoid wasted spend. There is no cost and no obligation.",
  },
  {
    q: "What does an AI automation company actually do?",
    a: "We sit with your team to identify repetitive manual work across calls, WhatsApp, CRM, and back-office tools, build voice AI agents or workflow systems to handle it reliably, deploy them into your existing operations, and train your staff so the system keeps running after handover.",
  },
  {
    q: "Which businesses do you work with?",
    a: "We work with real estate teams, coaching institutes, healthcare clinics, solar companies, agritech businesses, hospitality, export, and small to mid-sized companies across India that want practical automation rather than slide decks.",
  },
  {
    q: "How long does it take to build a voice AI agent?",
    a: "Timeline depends on the languages, call flow complexity, and CRM or WhatsApp integrations involved. We align on a clear scope and delivery schedule before writing a line of code so your team knows when the system goes live.",
  },
  {
    q: "Do I need technical staff to use what you build?",
    a: "No. We handle deployment, monitoring setup, and team training directly with your existing staff so they do not need engineering experience to operate it day to day.",
  },
];

export default async function GenartmlPage() {
  const posts = await getPublishedPosts().catch(() => []);
  const liveSlugs = new Set(posts.map((p) => p.slug));
  const hasVoicePost = liveSlugs.has("voice-ai-india-why-it-breaks");
  const hasDiwaliPost = liveSlugs.has("diwali-2027-goal-genartml");

  return (
    <>
      <JsonLd
        data={[
          genartmlPageSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Genartml", path: "/genartml" },
          ]),
        ]}
      />

      <section className="page-hero" id="top">
        <div className="page-hero__label">
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--live)", animation: "pulse 2.4s infinite" }}></span>
          01 · Taking clients · Ahmedabad, India
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brands/genartml-lockup-light.png" alt="Genartml" className="product-hero-logo" />
        <h1 className="page-hero__title">
          AI Automation for Indian Businesses, <em>Built and Run For You</em>
        </h1>
        <p className="page-hero__sub">
          Genartml is an AI automation company in Ahmedabad. We find what in your business should be automated, build it, deploy it and train your team to use it. Voice AI agents, workflow automation and custom AI systems.
        </p>
        <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap" }}>
          <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
            Book a free 30-min AI consultation <span className="arrow">→</span>
          </Link>
          <Link href="/blog/free-30-minute-ai-consultation-genartml" className="btn btn--ghost">
            Why we started this <span className="arrow">↗</span>
          </Link>
        </div>
      </section>

      <section className="case">
        <div className="case__wrap">
          <div className="case__block reveal">
            <h2 className="case__label">What it is</h2>
            <div className="case__body">
              <p>
                I started <a href={SITE.company.url} rel="noopener" style={{ textDecoration: "underline", color: "var(--ink)" }}>Genartml</a> because most Indian businesses don&apos;t need &ldquo;AI&rdquo;. They need the missed calls answered, the leads followed up and the three hours of daily manual work gone. Genartml is an AI automation company based in Ahmedabad, and we do that work end to end.
              </p>
              <p>
                Everything is built for how business here actually operates: Hindi, Gujarati and English on the same call, WhatsApp-first customers, and owners who want results, not dashboards.{" "}
                {hasVoicePost ? (
                  <>
                    If you want the honest technical picture, read{" "}
                    <Link href="/blog/voice-ai-india-why-it-breaks" style={{ textDecoration: "underline", color: "var(--ink)" }}>
                      why voice AI breaks in India
                    </Link>
                    .
                  </>
                ) : null}
              </p>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">Who it&apos;s for</h2>
            <div className="case__body">
              <p>
                We work with real estate, coaching institutes, healthcare, solar, hospitality, export, agritech and small to mid-sized businesses across India.
              </p>
              <p>
                If you have enquiries falling through the cracks after hours, or an operations process that eats your team&apos;s time every day, that&apos;s where we start.
              </p>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">Free 30-min AI consultation</h2>
            <div className="case__body">
              <div className="consult-box">
                <div className="consult-box__badge">
                  <span className="d"></span>
                  Free · 30 minutes · No obligation
                </div>
                <h3>Find out where AI helps your business, and where it doesn&apos;t.</h3>
                <p>
                  Most business owners know AI could speed up their team, yet nobody gives them a straight answer without trying to push a retainer. Take a free 30-minute consultation call with Genartml before spending a rupee.
                </p>
                <ul>
                  <li>
                    <span>
                      <strong>Understand your business first:</strong> we walk through how enquiries, follow-ups, operations, and reporting run in your company today.
                    </span>
                  </li>
                  <li>
                    <span>
                      <strong>Suggest where AI creates real speed:</strong> we point to the exact bottlenecks where voice agents or workflow automation save hours and support growth.
                    </span>
                  </li>
                  <li>
                    <span>
                      <strong>Tell you where NOT to use AI:</strong> if a task is better solved with a simpler process or human judgment, we say so plainly.
                    </span>
                  </li>
                </ul>
                <div style={{ display: "flex", gap: 16, marginTop: 24, flexWrap: "wrap", alignItems: "center" }}>
                  <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
                    Claim your free 30-min call <span className="arrow">→</span>
                  </Link>
                  <Link href="/blog/free-30-minute-ai-consultation-genartml" style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-2)", textDecoration: "underline" }}>
                    Read the announcement post
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">How it works</h2>
            <div className="case__body">
              <p>
                We&apos;re not a software product you sign up for and figure out alone. We&apos;re a done-for-you partner. First we sit with you and work out what is actually worth automating.
              </p>
              <ul>
                <li>
                  <span>
                    <strong>Voice AI agents:</strong> inbound and outbound calls that answer, qualify enquiries, and handle natural Hinglish, Hindi, Gujarati, and English conversations.
                  </span>
                </li>
                <li>
                  <span>
                    <strong>Workflow automation:</strong> connecting your CRM, spreadsheets, email, and WhatsApp so repetitive operational steps happen automatically.
                  </span>
                </li>
                <li>
                  <span>
                    <strong>Custom AI systems &amp; websites:</strong> systems built around how your business actually runs, then deployed and handed over with full team training.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="case__block reveal">
            <h2 className="case__label">Why I built it</h2>
            <div className="case__body">
              <p>
                Our nine-person team builds every project to be better than the last. Client work at Genartml also funds our education products:{" "}
                <Link href="/extuter" style={{ textDecoration: "underline", color: "var(--ink)" }}>Extuter</Link> and{" "}
                <Link href="/evoluter" style={{ textDecoration: "underline", color: "var(--ink)" }}>Evoluter</Link>.
              </p>
              <p>
                My public goal is straightforward: by Diwali 2027, Genartml is the company Ahmedabad thinks of first when a business needs software or AI built properly.{" "}
                {hasDiwaliPost ? (
                  <Link href="/blog/diwali-2027-goal-genartml" style={{ textDecoration: "underline", color: "var(--ink)" }}>
                    Read the full Diwali 2027 note →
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
            <h2 className="case__label">Contact / Try it</h2>
            <div className="case__body">
              <p>
                Start with a free 30-minute AI consultation call, or write directly with the workflow slowing your team down. We&apos;ll look at your business together and tell you plainly what is worth automating.
              </p>
              <div style={{ display: "flex", gap: 16, marginTop: 24, flexWrap: "wrap" }}>
                <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
                  Book free 30-min AI consultation <span className="arrow">→</span>
                </Link>
                <Link href="/contact" className="btn btn--ghost">
                  Contact Genartml <span className="arrow">↗</span>
                </Link>
              </div>
              <div style={{ marginTop: 28, fontFamily: "var(--mono)", fontSize: 12, color: "var(--ink-3)" }}>
                Other ventures:{" "}
                <Link href="/extuter" style={{ color: "var(--ink)", textDecoration: "underline" }}>Extuter</Link> ·{" "}
                <Link href="/evoluter" style={{ color: "var(--ink)", textDecoration: "underline" }}>Evoluter</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
