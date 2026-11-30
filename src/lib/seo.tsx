import type { Metadata } from "next";
import { formatIstIso } from "@/lib/content";
import { SITE, absoluteUrl } from "@/lib/site";

/* ───────── Metadata builder for static pages ───────── */

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  image?: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const ogTitle = opts.ogTitle ?? opts.title;
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: "website",
      url: opts.path,
      title: ogTitle,
      description: opts.description,
      siteName: SITE.name,
      locale: SITE.locale,
      ...(opts.image ? { images: [{ url: opts.image, width: 1200, height: 630 }] } : {}),
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: opts.description, creator: SITE.twitterHandle },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ───────── JSON-LD (structured data for Google) ───────── */

type Json = Record<string, unknown>;

export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never break out of the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const PERSON_ID = `${SITE.url}/#daksh`;
const ORG_ID = `${SITE.url}/#genartml`;

export function personSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE.name,
    url: SITE.url,
    image: absoluteUrl("/photos/daksh-headshot.jpg"),
    email: `mailto:${SITE.email}`,
    jobTitle: SITE.jobTitle,
    description: SITE.description,
    worksFor: { "@type": "Organization", "@id": ORG_ID, name: SITE.company.name, url: SITE.company.url },
    founder: { "@id": ORG_ID },
    homeLocation: { "@type": "Place", name: SITE.location },
    knowsAbout: ["Artificial Intelligence", "AI automation", "Voice AI agents", "EdTech", "Startups", "Distribution"],
    sameAs: Object.values(SITE.socials),
  };
}

export function organizationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.company.name,
    url: SITE.company.url,
    logo: absoluteUrl("/brands/genartml-square.jpg"),
    founder: { "@id": PERSON_ID },
    areaServed: ["Ahmedabad", "India"],
    description: "AI automation company in Ahmedabad building voice AI agents, workflow automation, and custom AI systems for Indian businesses.",
  };
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    publisher: { "@id": PERSON_ID },
    inLanguage: "en-IN",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function faqObject(faqs: { q: string; a: string }[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    ...faqObject(faqs),
  };
}

export function articleGraphSchema(p: {
  headline: string;
  displayTitle: string;
  description: string;
  slug: string;
  image: string;
  publishedAt: Date | null;
  updatedAt: Date;
  category: string;
  keywords: string[];
  wordCount: number;
  faqs?: { q: string; a: string }[];
  books?: string[];
}): Json {
  const url = absoluteUrl(`/blog/${p.slug}`);
  const pubIso = formatIstIso(p.publishedAt ?? p.updatedAt);
  const modIso = formatIstIso(p.updatedAt);

  const graph: Json[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: p.headline.slice(0, 110),
      description: p.description,
      image: {
        "@type": "ImageObject",
        url: p.image,
        width: 1200,
        height: 630,
      },
      datePublished: pubIso,
      dateModified: modIso,
      author: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: SITE.name,
        url: absoluteUrl("/about"),
        jobTitle: SITE.jobTitle,
        worksFor: { "@type": "Organization", name: SITE.company.name, url: SITE.company.url },
        sameAs: Object.values(SITE.socials),
      },
      publisher: { "@id": PERSON_ID },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      keywords: p.keywords.join(", "),
      articleSection: p.category,
      wordCount: p.wordCount,
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: p.displayTitle, item: url },
      ],
    },
  ];

  if (p.faqs && p.faqs.length > 0) {
    graph.push(faqObject(p.faqs));
  }

  if (p.books && p.books.length > 0) {
    graph.push({
      "@type": "ItemList",
      name: p.displayTitle,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: p.books.length,
      itemListElement: p.books.map((name, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Book", name },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function blogSchema(posts: { title: string; slug: string; publishedAt: Date | null }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${absoluteUrl("/blog")}#blog`,
    name: `${SITE.name} | Notes from building Genartml`,
    description: "Honest notes on building an AI company in India: decisions, mistakes, AI strategy and the books behind them.",
    url: absoluteUrl("/blog"),
    inLanguage: "en-IN",
    author: { "@id": PERSON_ID },
    blogPost: posts.slice(0, 20).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(`/blog/${p.slug}`),
      ...(p.publishedAt ? { datePublished: formatIstIso(p.publishedAt) } : {}),
    })),
  };
}

export function genartmlPageSchema(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "Genartml",
        url: "https://genartml.com",
        logo: absoluteUrl("/brands/genartml-square.jpg"),
        areaServed: ["Ahmedabad", "India"],
        founder: { "@type": "Person", "@id": PERSON_ID, name: SITE.name, url: absoluteUrl("/about") },
        sameAs: Object.values(SITE.socials),
      },
      {
        "@type": "ProfessionalService",
        name: "Genartml",
        url: "https://genartml.com",
        description:
          "Genartml is an AI automation company in Ahmedabad building voice AI agents, workflow automation and custom AI systems for Indian businesses.",
        areaServed: ["Ahmedabad", "India"],
        provider: { "@id": ORG_ID },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Genartml AI Consultation & Automation Services",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Free 30-Minute AI Consultation",
              price: "0",
              priceCurrency: "INR",
              url: absoluteUrl("/book?topic=free-ai-consultation"),
              itemOffered: {
                "@type": "Service",
                name: "Free 30-Minute AI Consultation",
                description:
                  "A free 30-minute call with Genartml to understand your business, identify where AI speeds up operations and growth, and tell you plainly where AI is not needed yet.",
              },
            },
          ],
        },
      },
      faqObject(faqs),
    ],
  };
}

export function extuterPageSchema(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Extuter",
        url: SITE.extuterUrl,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web, Android, iOS",
        datePublished: "2026-10-03",
        creator: { "@type": "Organization", name: "Genartml", url: "https://genartml.com" },
        description: "The AI study companion for JEE and NEET aspirants. Live since 3 October 2026.",
      },
      faqObject(faqs),
    ],
  };
}

export function evoluterPageSchema(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Evoluter",
        url: absoluteUrl("/evoluter"),
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        creator: { "@type": "Organization", name: "Genartml", url: "https://genartml.com" },
        description: "AI-powered UPSC preparation platform built around how aspirants actually study.",
      },
      faqObject(faqs),
    ],
  };
}
