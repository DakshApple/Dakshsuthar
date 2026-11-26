import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__respect">
        <span>You made it this far. Respect.</span>
        <a href="#top" className="footer__up">
          ↑ Back to the beginning
        </a>
      </div>

      <div className="footer__huge">
        Let&apos;s
        <br />
        <em>build.</em>
      </div>

      <div className="footer__grid">
        <div className="footer__col">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/signature-light.png" alt="Daksh Suthar" className="footer__sig" />
          <div className="footer__tag">Founder · Builder · Thinker</div>
          <div className="footer__tag" style={{ marginTop: 8 }}>
            {SITE.email}
          </div>
        </div>
        <div className="footer__col">
          <h4>Site</h4>
          <Link href="/products">Products</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/now">Now</Link>
          <Link href="/press">Press kit</Link>
        </div>
        <div className="footer__col">
          <h4>Talk</h4>
          <Link href="/book">Book a meeting</Link>
          <Link href="/ask">Ask a question</Link>
          <Link href="/contact">Speaking / invite</Link>
          <Link href="/contact">Partner with me</Link>
        </div>
        <div className="footer__col">
          <h4>Elsewhere</h4>
          <a href={SITE.socials.linkedin} target="_blank" rel="noopener me">LinkedIn ↗</a>
          <a href={SITE.socials.instagram} target="_blank" rel="noopener me">Instagram ↗</a>
          <a href={SITE.socials.x} target="_blank" rel="noopener me">X ↗</a>
          <a href={SITE.socials.youtube} target="_blank" rel="noopener me">YouTube ↗</a>
        </div>
      </div>

      <div className="footer__base">
        <span>© 2026 Daksh Suthar</span>
        <span>
          Handcrafted in Ahmedabad · Built to evolve · <Link href="/blog/rss.xml">RSS</Link>
        </span>
      </div>
    </footer>
  );
}
