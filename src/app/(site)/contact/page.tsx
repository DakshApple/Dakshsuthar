import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "How to reach Daksh: direct email, speaking invites, media, and partnerships.",
  path: "/contact",
  image: "/opengraph-image",
});

const DOORS = [
  {
    num: "01 · Meeting",
    title: "Book a meeting with me",
    desc: "30, 45, or 60 minutes. Founder-to-founder. Topic gated so I know why we're talking.",
    cta: "Cal.com →",
    href: "/book",
    internal: true,
  },
  {
    num: "02 · Genartml",
    title: "Hire Genartml for an AI build",
    desc: "Voice agents, workflow automation, and custom AI. Include your use case and timeline so we can scope faster.",
    cta: "Email →",
    href: `mailto:${SITE.email}?subject=Genartml%20project%20inquiry`,
  },
  {
    num: "03 · Speaking",
    title: "Invite me to speak",
    desc: "Colleges, conferences, panels, founder circles. I speak on building AI systems, voice AI in India, and shipping early. Include date, city, and format.",
    cta: "Email →",
    href: `mailto:${SITE.email}?subject=Speaking%20invitation`,
  },
  {
    num: "04 · Media",
    title: "Podcast, interview, story",
    desc: "Include the outlet, the angle, and your deadline. I read every request myself.",
    cta: "Email →",
    href: `mailto:${SITE.email}?subject=Media%20request`,
  },
  {
    num: "05 · Partnership",
    title: "Partner with me on a product",
    desc: "Distribution deals, technical partnerships, and product integrations. Mention whether it's Genartml, Extuter, or Evoluter, and why.",
    cta: "Email →",
    href: `mailto:${SITE.email}?subject=Partnership%20idea`,
  },
  {
    num: "06 · Just curious",
    title: "Ask me a question",
    desc: "Not a project. Not a pitch. Just a question. Answered publicly if it's good.",
    cta: "Ask →",
    href: "/ask",
    internal: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />

      <section className="page-hero" id="top">
        <div className="page-hero__label">Contact</div>
        <h1 className="page-hero__title">
          Get in<em>touch.</em>
        </h1>
        <p className="page-hero__sub">
          The fastest way to reach me depends on what you&apos;re reaching out about. Pick the door you&apos;re actually knocking on. Response times drop fast when the ask is clear.
        </p>
      </section>

      <section className="section">
        <div style={{ maxWidth: 880, margin: "0 auto", display: "flex", flexDirection: "column" }}>
          {DOORS.map((d, i) => {
            const inner = (
              <>
                <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", textTransform: "uppercase", letterSpacing: ".14em", color: "var(--ink-3)" }}>
                  {d.num}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: "var(--s-4)", color: "var(--ink)", letterSpacing: "-0.01em", marginBottom: 8 }}>
                    {d.title}
                  </div>
                  <div style={{ color: "var(--ink-2)", fontSize: "var(--s-2)", lineHeight: 1.6 }}>{d.desc}</div>
                </div>
                <span style={{ color: "var(--ink-3)", fontFamily: "var(--mono)", fontSize: "var(--s-2)" }}>{d.cta}</span>
              </>
            );
            const rowStyle: React.CSSProperties = {
              display: "grid",
              gridTemplateColumns: "200px 1fr auto",
              gap: 32,
              alignItems: "center",
              padding: "32px 0",
              borderTop: "1px solid var(--line)",
              borderBottom: i === DOORS.length - 1 ? "1px solid var(--line)" : undefined,
              textDecoration: "none",
            };
            return d.internal ? (
              <Link key={d.num} href={d.href} className="reveal" style={rowStyle}>
                {inner}
              </Link>
            ) : (
              <a key={d.num} href={d.href} className="reveal" style={rowStyle}>
                {inner}
              </a>
            );
          })}
        </div>
      </section>

      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="section__head reveal">
          <div className="section__label">Direct note</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Lands straight in my inbox
          </div>
        </div>
        <ContactForm />
      </section>

      <section className="section" style={{ background: "var(--bg-2)", textAlign: "center" }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".16em", marginBottom: 16 }}>
          Direct email
        </div>
        <a
          href={`mailto:${SITE.email}`}
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(36px,5vw,72px)",
            color: "var(--ink)",
            borderBottom: "1px solid var(--ink-3)",
            paddingBottom: 8,
            letterSpacing: "-0.02em",
          }}
        >
          {SITE.email}
        </a>
        <p style={{ color: "var(--ink-3)", marginTop: 24, fontFamily: "var(--mono)", fontSize: "var(--s-1)", textTransform: "uppercase", letterSpacing: ".12em" }}>
          Typical response · Under 48 hours
        </p>
      </section>
    </>
  );
}
