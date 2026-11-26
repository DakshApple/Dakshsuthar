import Link from "next/link";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "Ahmedabad. Building anyway. Founder of Genartml. Story, timeline, and operating principles.",
  path: "/about",
  image: "/opengraph-image",
});

const BELIEFS = [
  {
    n: "01",
    title: "Building beats talking.",
    body: "The person shipping the mediocre version wins over the person planning the perfect version. Every time.",
  },
  {
    n: "02",
    title: "Speed is a competitive advantage.",
    body: "If you can ship in a week what your competitor ships in a quarter, you've won thirteen weeks of feedback they don't have.",
  },
  {
    n: "03",
    title: "Ideas are cheap. Distribution isn't.",
    body: "The best product no one hears about loses to the mediocre product everyone sees. Build the audience while you build the thing.",
  },
  {
    n: "04",
    title: "Technology should remove friction.",
    body: "If your product adds a step to my day, it's not helping. The best AI feels like the friction just disappeared.",
  },
  {
    n: "05",
    title: "The best products solve boring problems.",
    body: "Nobody's building the twenty-first sexy AI notes app. The wins are in dispatch, scheduling, procurement, and invoicing, where AI is invisible and life is easier.",
  },
  {
    n: "06",
    title: "Build for usefulness, not attention.",
    body: "Attention is a rented audience. Usefulness is an owned one. I'd rather have a thousand people who need what I make than a million who watched me talk about it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      <section className="page-hero" id="top">
        <div className="page-hero__label">02 · About</div>
        <h1 className="page-hero__title">
          Ahmedabad.<em>Building anyway.</em>
        </h1>
        <p className="page-hero__sub">
          Founder. Builder. Mostly someone who ships more than he talks, which in this industry is a real edge.
        </p>
      </section>

      <section className="section" style={{ paddingTop: 80 }}>
        <div className="about-story-grid">
          <div>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(28px,3.6vw,44px)",
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
                marginBottom: 48,
              }}
              className="reveal"
            >
              None of this was a master plan. It started pretty randomly:{" "}
              <em style={{ color: "var(--ink-2)" }}>I just liked building random stuff, stumbled into AI, and got completely obsessed.</em>
            </p>
            <p style={{ fontSize: "var(--s-3)", color: "var(--ink-2)", lineHeight: 1.75, marginBottom: 24 }} className="reveal">
              Once I saw what you could actually make with <strong style={{ color: "var(--ink)" }}>AI, distribution, and speed</strong>, I couldn&apos;t stop tinkering. One weekend project turned into another, and before long I was shipping real software for real people.
            </p>
            <p style={{ fontSize: "var(--s-3)", color: "var(--ink-2)", lineHeight: 1.75, marginBottom: 24 }} className="reveal">
              I started building seriously in 2025 and dropped out of college the same year. That&apos;s not a badge. It&apos;s just the honest answer to &ldquo;how do you have time for all this?&rdquo;. I made time by removing the thing that wasn&apos;t working for me.
            </p>
            <p style={{ fontSize: "var(--s-3)", color: "var(--ink-2)", lineHeight: 1.75, marginBottom: 24 }} className="reveal">
              Today <strong style={{ color: "var(--ink)" }}>Genartml</strong> is a nine-person AI automation company in Ahmedabad building voice AI agents, workflows, and custom AI systems for Indian businesses. Client work funds <strong style={{ color: "var(--ink)" }}>Extuter</strong> (launched 3 Oct 2026 for JEE and NEET aspirants) and <strong style={{ color: "var(--ink)" }}>Evoluter</strong> (live for UPSC prep).
            </p>
            <p style={{ fontSize: "var(--s-3)", color: "var(--ink-2)", lineHeight: 1.75 }} className="reveal">
              I write on the blog when I have something honest to say, and I take a small number of meetings when the reason is clear. Everything else like announcements, jargon, and thought-leadership, I skip. There&apos;s already enough of that.
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/signature-light.png" alt="Daksh Suthar signature" className="article__sig reveal" style={{ marginTop: 40 }} />
          </div>

          <div className="reveal" style={{ position: "sticky", top: 112 }}>
            <div className="photo-frame" style={{ aspectRatio: "4 / 5" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/photos/daksh-portrait-warm.jpg" alt="Daksh Suthar" style={{ objectPosition: "center 22%" }} />
            </div>
            <div className="photo-caption">
              <span>Daksh Suthar</span>
              <span>Founder · Genartml</span>
            </div>
          </div>
        </div>

        <div className="reveal" style={{ maxWidth: 1080, margin: "72px auto 0" }}>
          <div className="photo-frame photo-wide">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photos/daksh-mountains-wide.jpg" alt="Daksh Suthar above the clouds" style={{ objectPosition: "center 55%" }} />
          </div>
          <div className="photo-caption">
            <span>Offline time</span>
            <span>Above the clouds</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="section__head reveal">
          <div className="section__label">Timeline</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            The short version
          </div>
        </div>

        <div className="timeline reveal" style={{ maxWidth: 720 }}>
          <div className="timeline__row">
            <span className="timeline__year">Early</span>
            <span className="timeline__text">Built my first website. Terrible. <em>Loved it.</em></span>
          </div>
          <div className="timeline__row">
            <span className="timeline__year">2023</span>
            <span className="timeline__text">Discovered AI wasn&apos;t just a chatbot toy.</span>
          </div>
          <div className="timeline__row">
            <span className="timeline__year">2024</span>
            <span className="timeline__text">
              First real product. First real failure. <em>Kept going.</em>
            </span>
          </div>
          <div className="timeline__row">
            <span className="timeline__year">2025</span>
            <span className="timeline__text">Started Genartml. Dropped out of college. Full-time on this.</span>
          </div>
          <div className="timeline__row">
            <span className="timeline__year">2026</span>
            <span className="timeline__text">Team of 9 at Genartml. Launched Extuter (3 Oct) and Evoluter.</span>
          </div>
          <div className="timeline__row now">
            <span className="timeline__year">Now</span>
            <span className="timeline__text">
              <em>Building the company Ahmedabad thinks of for software &amp; AI by Diwali 2027.</em>
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__head reveal">
          <div className="section__label">What I actually believe</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Six operating principles
          </div>
        </div>

        <div style={{ maxWidth: 720, display: "flex", flexDirection: "column", gap: 48 }}>
          {BELIEFS.map((b) => (
            <div key={b.n} className="reveal">
              <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 12 }}>
                {b.n}
              </div>
              <div style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px,3.6vw,44px)", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 12 }}>
                {b.title}
              </div>
              <p style={{ color: "var(--ink-2)", maxWidth: "52ch" }}>{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: "var(--bg-2)" }}>
        <div className="section__head reveal">
          <div className="section__label">Outside the company</div>
          <div className="section__label" style={{ color: "var(--ink-2)" }}>
            Currently obsessed with
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 32, maxWidth: 900 }} className="reveal">
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 8 }}>Reading</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "var(--s-4)", color: "var(--ink)" }}>Zero to One, Peter Thiel</div>
            <div style={{ color: "var(--ink-3)", fontSize: "var(--s-2)", marginTop: 4 }}>Reads differently every year.</div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 8 }}>Thinking about</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "var(--s-4)", color: "var(--ink)" }}>Distribution engines</div>
            <div style={{ color: "var(--ink-3)", fontSize: "var(--s-2)", marginTop: 4 }}>Why some founders own audiences.</div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 8 }}>Building</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "var(--s-4)", color: "var(--ink)" }}>Genartml&apos;s AI systems</div>
            <div style={{ color: "var(--ink-3)", fontSize: "var(--s-2)", marginTop: 4 }}>Aiming for #1 in Ahmedabad by Diwali 2027.</div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 8 }}>Watching</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "var(--s-4)", color: "var(--ink)" }}>Y Combinator talks</div>
            <div style={{ color: "var(--ink-3)", fontSize: "var(--s-2)", marginTop: 4 }}>The old ones. From before the podcast circuit.</div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 8 }}>Missing</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "var(--s-4)", color: "var(--ink)" }}>Walks. Long ones.</div>
            <div style={{ color: "var(--ink-3)", fontSize: "var(--s-2)", marginTop: 4 }}>Founder brain needs offline time.</div>
          </div>
          <div>
            <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 8 }}>Not doing</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "var(--s-4)", color: "var(--ink)" }}>Twitter fights</div>
            <div style={{ color: "var(--ink-3)", fontSize: "var(--s-2)", marginTop: 4 }}>Nobody won one, ever.</div>
          </div>
        </div>

        <div className="reveal" style={{ marginTop: 64 }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".14em", marginBottom: 16 }}>
            Frames
          </div>
          <div className="photo-strip">
            <div>
              <div className="photo-frame" style={{ aspectRatio: "4 / 5" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/photos/daksh-speaking.jpg" alt="Daksh Suthar speaking on stage" style={{ objectPosition: "center 18%" }} />
              </div>
              <div className="photo-caption"><span>On stage</span></div>
            </div>
            <div>
              <div className="photo-frame" style={{ aspectRatio: "4 / 5" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/photos/daksh-studio.jpg" alt="Daksh Suthar between builds" style={{ objectPosition: "center 20%" }} />
              </div>
              <div className="photo-caption"><span>Between builds</span></div>
            </div>
            <div>
              <div className="photo-frame" style={{ aspectRatio: "4 / 5" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/photos/daksh-summit.jpg" alt="Daksh Suthar in the mountains" style={{ objectPosition: "center 20%" }} />
              </div>
              <div className="photo-caption"><span>High altitude</span></div>
            </div>
            <div>
              <div className="photo-frame" style={{ aspectRatio: "4 / 5" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/photos/daksh-ai-tee.jpg" alt="Artificial Intelligence follows me for content, chaos & cookies" style={{ objectPosition: "center center" }} />
              </div>
              <div className="photo-caption"><span>On brand</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(48px,7vw,96px)", lineHeight: 1, letterSpacing: "-0.03em", marginBottom: 32 }} className="reveal">
          Enough about me.
        </h2>
        <p style={{ color: "var(--ink-2)", marginBottom: 40, fontSize: "var(--s-3)" }} className="reveal">
          If there&apos;s a reason for us to talk, I&apos;ll make time.
        </p>
        <div className="reveal">
          <Link href="/book" className="btn btn--primary">
            Book a meeting <span className="arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
