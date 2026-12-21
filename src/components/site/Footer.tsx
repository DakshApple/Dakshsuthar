import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer footer--minimal">
      <div className="home-shell">
        <div className="footer__grid--minimal">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/signature-light.png" alt="Daksh Suthar" className="footer__sig" />
            <div className="footer__tag">Founder of Genartml · Ahmedabad, India</div>
            <a href={`mailto:${SITE.email}`} className="footer__mail">
              {SITE.email}
            </a>
          </div>
          <div className="footer__col">
            <h4>Site</h4>
            <Link href="/products">Products</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/ai-business-ideas-2027">2027 AI ideas</Link>
            <Link href="/about">About</Link>
            <Link href="/now">Now</Link>
            <Link href="/press">Press kit</Link>
          </div>
          <div className="footer__col">
            <h4>Connect</h4>
            <Link href="/book?topic=free-ai-consultation">Have a chat on AI (free 30 min)</Link>
            <Link href="/ask">Ask Daksh</Link>
            <Link href="/contact">Contact</Link>
            <a href={SITE.socials.linkedin} target="_blank" rel="noopener me">LinkedIn ↗</a>
            <a href={SITE.socials.instagram} target="_blank" rel="noopener me">Instagram ↗</a>
            <a href={SITE.socials.x} target="_blank" rel="noopener me">X ↗</a>
          </div>
        </div>

        <div className="footer__base">
          <span>© {new Date().getFullYear()} Daksh Suthar</span>
          <span>
            Ahmedabad · <Link href="/blog/rss.xml">RSS</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
