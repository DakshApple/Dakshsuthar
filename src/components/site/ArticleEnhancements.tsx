"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "./Tracker";

export function ReadingProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      setPct(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div className="read-progress" style={{ width: `${pct}%` }} aria-hidden="true" />;
}

/** Attaches copy-to-clipboard buttons onto <pre> blocks inside .article__body. */
export function ArticleCodeCopyEnhancer() {
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLPreElement>(".article__body pre");
    const cleanups: (() => void)[] = [];

    blocks.forEach((pre) => {
      if (pre.querySelector(".article__copy-btn")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "article__copy-btn";
      btn.textContent = "Copy prompt";
      const onClick = async () => {
        const text = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
        try {
          await navigator.clipboard.writeText(text.replace(/Copy prompt|Copied/g, "").trim());
          btn.textContent = "Copied";
          setTimeout(() => {
            btn.textContent = "Copy prompt";
          }, 1800);
        } catch {}
      };
      btn.addEventListener("click", onClick);
      pre.style.position = "relative";
      pre.appendChild(btn);
      cleanups.push(() => {
        btn.removeEventListener("click", onClick);
        btn.remove();
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}

export function ArticleShareAndNewsletter({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      trackEvent("share_copy_link");
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSending(true);
    try {
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email, subject: `Subscribed from: ${title}` }),
      });
      trackEvent("newsletter_subscribe");
      setDone(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="article__share">
        <span style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", textTransform: "uppercase", letterSpacing: ".14em", color: "var(--ink-3)" }}>
          Share this essay
        </span>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button type="button" className="chip" onClick={copyLink}>
            {copied ? "Copied ✓" : "Copy link"}
          </button>
          <a
            className="chip"
            href={`https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("share_x")}
          >
            Share on X ↗
          </a>
          <a
            className="chip"
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("share_linkedin")}
          >
            Share on LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="newsletter-box">
        {done ? (
          <>
            <h3>You&apos;re in.</h3>
            <p style={{ marginBottom: 0 }}>I&apos;ll send you an email only when I publish a new essay. Never noise.</p>
          </>
        ) : (
          <>
            <h3>Read the next one when it drops.</h3>
            <p>Occasional essays on building AI companies, distribution, and shipping early. Zero spam.</p>
            <form className="waitlist__form" style={{ margin: 0 }} onSubmit={subscribe}>
              <input
                type="email"
                placeholder="you@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
              <button type="submit" disabled={sending}>
                {sending ? "Joining…" : "Subscribe"}
              </button>
            </form>
          </>
        )}
      </div>
    </>
  );
}
