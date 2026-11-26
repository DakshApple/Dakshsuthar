import { BookingFlow } from "@/components/site/BookingFlow";
import { JsonLd, breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a meeting",
  description: "Get on Daksh's calendar. Tell me what we're here to talk about; I read every submission.",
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
          Tell me what you want to talk about. If there&apos;s a clear reason to meet, I&apos;ll see you there. I read every submission personally, usually within a few hours. Calendar syncs live with my Google Calendar, so what you see is what&apos;s actually free.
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
