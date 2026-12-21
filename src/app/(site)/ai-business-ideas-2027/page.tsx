import Link from "next/link";
import { HeroUnderline } from "@/components/site/CoreGraphics";
import { IdeasPlaybook } from "@/components/site/IdeasPlaybook";
import { AI_IDEAS_2027 } from "@/lib/aiIdeas2027";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Top 10 AI Business Ideas to Work On for 2027 | Daksh Suthar",
  description:
    "Ten vetted AI business ideas for 2027 with execution blueprints, why each works, startup capital, and honest risk appetites. No generic wrappers.",
  path: "/ai-business-ideas-2027",
  image: "/opengraph-image",
  absoluteTitle: true,
});

export default function AiBusinessIdeas2027Page() {
  const url = absoluteUrl("/ai-business-ideas-2027");
  const itemListSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: "Top 10 AI Business Ideas to Work On for 2027",
        description:
          "Ten vetted AI business ideas to build before April 2027, covering what to build, why each works, startup capital, and honest risk appetites.",
        url,
        image: absoluteUrl("/opengraph-image"),
        datePublished: "2026-12-21T09:00:00+05:30",
        dateModified: "2026-12-21T09:00:00+05:30",
        inLanguage: "en-IN",
        author: {
          "@type": "Person",
          "@id": `${SITE.url}/#daksh`,
          name: SITE.name,
          url: SITE.url,
          worksFor: { "@type": "Organization", name: SITE.company.name, url: SITE.company.url },
        },
      },
      {
        "@type": "ItemList",
        name: "Top 10 AI Business Ideas to Work On for 2027",
        numberOfItems: AI_IDEAS_2027.length,
        itemListElement: AI_IDEAS_2027.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.title,
          description: item.tagline,
          url: `${url}#idea-${item.id}`,
        })),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Top 10 AI Business Ideas for 2027", path: "/ai-business-ideas-2027" },
      ]),
    ],
  };

  return (
    <div className="home-shell" id="top">
      <JsonLd data={itemListSchema} />

      <section className="ideas-hero m-hero--canvas">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <span className="breadcrumbs__current" aria-current="page">
            2027 AI Ideas
          </span>
        </nav>

        <div className="m-hero__eyebrow blog-hero__eyebrow" style={{ marginBottom: 18 }}>
          <span className="m-hero__dot" aria-hidden="true" />
          <span>Curated playbook · Start before April 2027 · India &amp; Global</span>
        </div>

        <h1 className="ideas-hero__title">
          Top 10 AI Business Ideas{" "}
          <span className="m-hero__name">
            <em>to work on for 2027.</em>
            <HeroUnderline />
          </span>
        </h1>

        <p className="ideas-hero__sub">
          Generic chatbots and thin prompt wrappers are getting wiped out by base model updates. These are the 10 real, workflow-deep AI businesses worth starting before April 2027, broken down by what to build, why each can work, startup capital, and the honest risk behind every single one.
        </p>

        <div className="ideas-stats">
          <div className="ideas-stat">
            <strong>10</strong>
            <span>Vetted plays</span>
          </div>
          <div className="ideas-stat">
            <strong>3</strong>
            <span>Risk appetite tiers</span>
          </div>
          <div className="ideas-stat">
            <strong>0</strong>
            <span>Wrapper fluff</span>
          </div>
        </div>
      </section>

      <IdeasPlaybook ideas={AI_IDEAS_2027} />

      <section className="ideas-closing">
        <div className="m-section__head" style={{ marginBottom: 20 }}>
          <span className="m-section__label">How to pick yours</span>
        </div>

        <div className="ideas-rules">
          <div className="ideas-rule ideas-rule--low">
            <span className="ideas-rule__k">Low risk · Fast cash</span>
            <p>Start with 01, 02, or 03. Sell a narrow done-for-you automation first, learn where real operations break, then turn the repeatable core into software.</p>
          </div>
          <div className="ideas-rule ideas-rule--medium">
            <span className="ideas-rule__k">Medium risk · Durable SaaS</span>
            <p>Pick 04, 05, 06, or 07. Keep a human approval step in the loop, wire deeply into boring legacy records, and charge for accuracy and saved hours.</p>
          </div>
          <div className="ideas-rule ideas-rule--high">
            <span className="ideas-rule__k">High risk · Big swing</span>
            <p>Only touch 08, 09, or 10 if you already have strong distribution, real student reach, or trusted access inside factories and commercial contractors.</p>
          </div>
        </div>

        <div className="m-signoff" style={{ marginTop: 36 }}>
          <div className="m-signoff__left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/signature-light.png"
              alt="Daksh signature"
              className="m-signoff__sig"
            />
            <p>Thinking of building one of these for your business, or want an honest stress-test on your idea?</p>
          </div>
          <div className="ideas-closing__actions">
            <Link href="/book?topic=free-ai-consultation" className="btn btn--primary">
              Have a chat on AI <span className="arrow">→</span>
            </Link>
            <Link href="/ask" className="btn btn--ghost">
              Ask me anything
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
