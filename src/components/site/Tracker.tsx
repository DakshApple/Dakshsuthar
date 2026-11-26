"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

function sendTrack(payload: Record<string, unknown>) {
  try {
    const body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/track", blob);
    } else {
      fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
    }
  } catch {}
}

export function trackEvent(label: string, path?: string) {
  if (typeof window === "undefined") return;
  sendTrack({ type: "click", path: path || window.location.pathname, label });
}

export function Tracker() {
  const pathname = usePathname();
  const maxScrollRef = useRef(0);
  const readSentRef = useRef(false);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source") || undefined;

    sendTrack({
      type: "pageview",
      path: pathname,
      referrer: document.referrer || undefined,
      utmSource,
    });

    const isArticle = pathname.startsWith("/blog/") && pathname !== "/blog" && pathname !== "/blog/rss.xml";
    if (!isArticle) return;

    maxScrollRef.current = 0;
    readSentRef.current = false;

    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100)));
      if (pct > maxScrollRef.current) maxScrollRef.current = pct;
    };

    const flushRead = () => {
      if (readSentRef.current || maxScrollRef.current < 5) return;
      readSentRef.current = true;
      sendTrack({ type: "read", path: pathname, value: maxScrollRef.current });
    };

    const onVisibility = () => {
      if (document.visibilityState === "hidden") flushRead();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      flushRead();
    };
  }, [pathname]);

  return null;
}
