"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const open = openAtPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOn = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <nav className={`nav${scrolled ? " scrolled" : ""}`} id="nav">
        <div className="nav__inner">
          <Link href="/" className="nav__logo" aria-label="Daksh Suthar Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/signature-light.png" alt="Daksh Suthar" className="nav__sig" />
          </Link>
          <div className="nav__links">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={isOn(n.href) ? "on" : undefined}>
                {n.label}
              </Link>
            ))}
          </div>
          <div className="nav__right">
            <Link href="/book?topic=free-ai-consultation" className="nav__book">
              <span className="nav__book-full">Have a chat on AI</span>
              <span className="nav__book-short">Chat</span>
              <span className="arrow">→</span>
            </Link>
            <button
              className="nav__menu"
              onClick={() => setOpenAtPath((p) => (p === pathname ? null : pathname))}
              aria-label={open ? "Close menu" : "Menu"}
              aria-expanded={open}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${open ? " open" : ""}`} id="mobileMenu">
        {[
          ...NAV,
          { href: "/now", label: "Now" },
          { href: "/book?topic=free-ai-consultation", label: "Have a chat on AI" },
        ].map((n, i) => (
          <Link key={n.href} href={n.href} onClick={() => setOpenAtPath(null)}>
            {n.label} <em>{String(i + 1).padStart(2, "0")}</em>
          </Link>
        ))}
      </div>
    </>
  );
}
