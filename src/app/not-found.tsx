import Link from "next/link";
import { SITE } from "@/lib/site";

export default function NotFound() {
  return (
    <>
      <div className="grain" aria-hidden="true"></div>
      <nav className="nav" id="nav">
        <Link href="/" className="nav__logo" aria-label="Daksh Suthar Home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/signature-light.png" alt="Daksh Suthar" className="nav__sig" />
        </Link>
        <div className="nav__links">
          <Link href="/products">Products</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/now">Now</Link>
        </div>
        <div className="nav__right">
          <Link href="/book" className="nav__book">
            <span>Book a call</span>
            <span className="arrow">→</span>
          </Link>
        </div>
      </nav>

      <div className="notfound">
        <div className="notfound__wrap">
          <div className="notfound__n">
            4<em>0</em>4
          </div>
          <div className="notfound__t">This page doesn&apos;t exist yet.</div>
          <p className="notfound__s">
            Maybe I haven&apos;t built it. Maybe you typed something wrong. Maybe it existed once and I killed it. That happens.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn--primary">
              Go home <span className="arrow">→</span>
            </Link>
            <a href={`mailto:${SITE.email}?subject=Broken%20link`} className="btn btn--ghost">
              Tell me it&apos;s broken <span className="arrow">↗</span>
            </a>
          </div>
        </div>
      </div>

      <Link href="/" className="status">
        <span className="dot"></span>
        <span>Lost? Click here.</span>
      </Link>
    </>
  );
}
