import { BookingFlow } from "@/components/site/BookingFlow";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a meeting or Free 30-min AI consultation",
  description:
    "Book a meeting with Daksh or claim a free 30-minute AI consultation with Genartml to map where AI fits your business and where it does not.",
  path: "/book",
  image: "/opengraph-image",
});

export default function BookPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Book a meeting", path: "/book" }])} />

      <section className="page-hero" id="top">
        <div className="page-hero__label">
          <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "var(--live)" }}></span>
          05 · Book a call
        </div>
        <h1 className="page-hero__title">
          Get on my calendar.
          <br />
          <em>Once I know why.</em>
        </h1>
        <p className="page-hero__sub">
          Want a free 30-minute AI consultation for your business with Genartml, or a founder conversation? Tell me briefly what you&apos;re working on and pick a time. On Genartml consultation calls, we look at how your business runs, show where AI speeds up work and growth, and tell you plainly where AI isn&apos;t needed.
        </p>
        <div className="author-pill">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/daksh-headshot.jpg" alt="Daksh Suthar" className="author-avatar" style={{ width: 42, height: 42, objectPosition: "center 20%" }} />
          <span>Daksh Suthar · Reads every submission personally</span>
        </div>
      </section>

      <BookingFlow />
    </>
  );
}
