import Link from "next/link";
import { PressCopyButton } from "@/components/site/PressCopyButton";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Press Kit",
  description: "Official bio, speaking topics, and product overview for Daksh Suthar, founder of Genartml, Extuter, and Evoluter.",
  path: "/press",
  image: "/opengraph-image",
});

const BIOS = [
  {
    label: "One-line",
    text: "Daksh Suthar is the founder of Genartml in Ahmedabad, building AI automation for Indian businesses alongside Extuter and Evoluter.",
  },
  {
    label: "Short bio",
    text: "Daksh Suthar is the founder of Genartml, an AI automation company in Ahmedabad with a team of 9 building voice AI agents, workflow automation, and custom AI systems for Indian businesses. He dropped out of college to build full-time and runs Extuter (an AI study companion for JEE and NEET launched 3 Oct 2026) and Evoluter (AI-powered UPSC preparation).",
  },
  {
    label: "Full bio",
    text: "Daksh Suthar is a founder, builder, and writer based in Ahmedabad, India. What began as tinkering with side projects quickly turned into building AI software full-time after dropping out of college. He leads Genartml, a nine-person AI automation company building voice AI agents, workflows, and custom AI systems for Indian businesses, which funds two consumer education products: Extuter for JEE and NEET aspirants and Evoluter for UPSC candidates. He writes honestly about building AI products and companies at dakshsuthar.com.",
  },
];

export default function PressPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Press Kit", path: "/press" }])} />

      <section className="page-hero" id="top">
        <div className="page-hero__label">Media &amp; Speaking</div>
        <h1 className="page-hero__title">
          Press<em>kit.</em>
        </h1>
        <p className="page-hero__sub">
          Everything an event organizer, podcast host, or journalist needs: copy-ready bios, speaking topics, photos, and brand marks.
        </p>
      </section>

      <section className="section">
        <div className="section__head reveal">
          <div className="section__label">Approved bios</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Copy as written
          </div>
        </div>

        <div style={{ maxWidth: 780, display: "flex", flexDirection: "column", gap: 36 }}>
          {BIOS.map((b) => (
            <div key={b.label} className="reveal" style={{ paddingBottom: 32, borderBottom: "1px solid var(--line)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", textTransform: "uppercase", letterSpacing: ".14em", color: "var(--ink-3)" }}>
                  {b.label}
                </span>
                <PressCopyButton text={b.text} />
              </div>
              <p style={{ color: "var(--ink-2)", fontSize: "var(--s-3)", lineHeight: 1.7 }}>{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="section__head reveal">
          <div className="section__label">Official photos</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            High-res · Press &amp; event use
          </div>
        </div>

        <div className="photo-strip reveal" style={{ maxWidth: 960, marginBottom: 64 }}>
          {[
            { src: "/photos/daksh-headshot.jpg", dl: "daksh-suthar-headshot.jpg", label: "Primary headshot", pos: "center 20%" },
            { src: "/photos/daksh-speaking.jpg", dl: "daksh-suthar-speaking.jpg", label: "On stage", pos: "center 18%" },
            { src: "/photos/daksh-skyline.jpg", dl: "daksh-suthar-editorial.jpg", label: "Editorial", pos: "center 20%" },
            { src: "/photos/daksh-portrait-warm.jpg", dl: "daksh-suthar-portrait.jpg", label: "Casual portrait", pos: "center 22%" },
          ].map((ph) => (
            <div key={ph.src}>
              <div className="photo-frame" style={{ aspectRatio: "4 / 5" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ph.src} alt={`Daksh Suthar (${ph.label})`} style={{ objectPosition: ph.pos }} />
              </div>
              <div className="photo-caption" style={{ alignItems: "center" }}>
                <span>{ph.label}</span>
                <a href={ph.src} download={ph.dl} className="chip" style={{ padding: "4px 10px", fontSize: 10 }}>
                  Download ↓
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="section__head reveal">
          <div className="section__label">Brand marks &amp; logos</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            PNG · Transparent &amp; square
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, maxWidth: 960 }} className="reveal">
          <div style={{ border: "1px solid var(--line-2)", borderRadius: 12, padding: 24, background: "#0A0A0A", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/signature-light.png" alt="Daksh signature white" style={{ maxHeight: 56, width: "auto" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase" }}>
              <span>Wordmark · Light</span>
              <a href="/brand/signature-light.png" download="daksh-signature-light.png" className="chip" style={{ padding: "6px 12px", fontSize: 11 }}>
                Download ↓
              </a>
            </div>
          </div>

          <div style={{ border: "1px solid var(--line-2)", borderRadius: 12, padding: 24, background: "#FAFAFA", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/signature-dark.png" alt="Daksh signature dark" style={{ maxHeight: 56, width: "auto" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "#3D3D3D", textTransform: "uppercase" }}>
              <span>Wordmark · Dark</span>
              <a href="/brand/signature-dark.png" download="daksh-signature-dark.png" style={{ padding: "6px 12px", border: "1px solid #D4D4D4", borderRadius: 999, color: "#0A0A0A", fontSize: 11 }}>
                Download ↓
              </a>
            </div>
          </div>

          <div style={{ border: "1px solid var(--line-2)", borderRadius: 12, padding: 24, background: "#0A0A0A", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/monogram-light.png" alt="D monogram" style={{ maxHeight: 68, width: "auto" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase" }}>
              <span>Monogram · D</span>
              <a href="/brand/monogram-square.png" download="daksh-monogram.png" className="chip" style={{ padding: "6px 12px", fontSize: 11 }}>
                Download ↓
              </a>
            </div>
          </div>
        </div>

        <div className="section__head reveal" style={{ marginTop: 64 }}>
          <div className="section__label">Product &amp; company logos</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Genartml · Extuter · Evoluter
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, maxWidth: 960 }} className="reveal">
          <div style={{ border: "1px solid var(--line-2)", borderRadius: 12, padding: 24, background: "#0A0A0A", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/genartml-lockup-light.png" alt="Genartml lockup light" style={{ maxHeight: 40, width: "auto" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase" }}>
              <span>Genartml · Light</span>
              <a href="/brands/genartml-lockup-light.png" download="genartml-logo-light.png" className="chip" style={{ padding: "6px 12px", fontSize: 11 }}>
                Download ↓
              </a>
            </div>
          </div>

          <div style={{ border: "1px solid var(--line-2)", borderRadius: 12, padding: 24, background: "#FAFAFA", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/genartml-lockup-dark.png" alt="Genartml lockup dark" style={{ maxHeight: 40, width: "auto" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "#3D3D3D", textTransform: "uppercase" }}>
              <span>Genartml · Dark</span>
              <a href="/brands/genartml-lockup-dark.png" download="genartml-logo-dark.png" style={{ padding: "6px 12px", border: "1px solid #D4D4D4", borderRadius: 999, color: "#0A0A0A", fontSize: 11 }}>
                Download ↓
              </a>
            </div>
          </div>

          <div style={{ border: "1px solid rgba(130, 134, 224, 0.35)", borderRadius: 12, padding: 24, background: "#52549B", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/extuter-lockup-light.png" alt="Extuter brand lockup" style={{ maxHeight: 54, width: "auto" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "rgba(255,255,255,0.85)", textTransform: "uppercase" }}>
              <span>Extuter · Brand</span>
              <a href="/brands/extuter-square.png" download="extuter-logo-brand.png" style={{ padding: "6px 12px", border: "1px solid rgba(255,255,255,0.35)", borderRadius: 999, color: "#FFFFFF", fontSize: 11 }}>
                Download ↓
              </a>
            </div>
          </div>

          <div style={{ border: "1px solid var(--line-2)", borderRadius: 12, padding: 24, background: "#FAFAFA", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/extuter-lockup-indigo.png" alt="Extuter indigo lockup" style={{ maxHeight: 54, width: "auto" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "#3D3D3D", textTransform: "uppercase" }}>
              <span>Extuter · Indigo</span>
              <a href="/brands/extuter-lockup-indigo.png" download="extuter-logo-indigo.png" style={{ padding: "6px 12px", border: "1px solid #D4D4D4", borderRadius: 999, color: "#0A0A0A", fontSize: 11 }}>
                Download ↓
              </a>
            </div>
          </div>

          <div style={{ border: "1px solid var(--line-2)", borderRadius: 12, padding: 24, background: "#0A0A0A", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/evoluter-wordmark-light.png" alt="Evoluter wordmark" style={{ maxHeight: 42, width: "auto" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase" }}>
              <span>Evoluter · Wordmark</span>
              <a href="/brands/evoluter-wordmark-light.png" download="evoluter-logo-light.png" className="chip" style={{ padding: "6px 12px", fontSize: 11 }}>
                Download ↓
              </a>
            </div>
          </div>

          <div style={{ border: "1px solid var(--line-2)", borderRadius: 12, padding: 24, background: "#0A0A0A", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}>
            <div style={{ height: 84, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brands/evoluter-mark-light.png" alt="Evoluter monogram" style={{ maxHeight: 54, width: "auto" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase" }}>
              <span>Evoluter · Mark</span>
              <a href="/brands/evoluter-mark-light.png" download="evoluter-mark-light.png" className="chip" style={{ padding: "6px 12px", fontSize: 11 }}>
                Download ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="section__head reveal">
          <div className="section__label">Speaking topics</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Panels, podcasts &amp; campuses
          </div>
        </div>

        <div className="case__wrap">
          <div className="case__block reveal">
            <div className="case__label">01 · AI Systems</div>
            <div className="case__body">
              <h3>Why most AI startups shouldn&apos;t build models</h3>
              <p>How vertical teams win on workflow, memory, last-mile integrations, and distribution rather than training infrastructure.</p>
            </div>
          </div>
          <div className="case__block reveal">
            <div className="case__label">02 · Shipping Early</div>
            <div className="case__body">
              <h3>Launch before it feels ready</h3>
              <p>Why perfecting software in private kills momentum, and what changed when we shipped Extuter publicly on 3 October 2026.</p>
            </div>
          </div>
          <div className="case__block reveal">
            <div className="case__label">03 · Distribution</div>
            <div className="case__body">
              <h3>Building distribution engines in India</h3>
              <p>What actually works for consumer EdTech and B2B automation across Indian markets and offline constraints.</p>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginTop: 64 }}>
          <Link href="/contact" className="btn btn--primary">
            Invite Daksh to speak <span className="arrow">→</span>
          </Link>
          <a href={`mailto:${SITE.email}?subject=Media%20request`} className="btn btn--ghost">
            Media email <span className="arrow">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
