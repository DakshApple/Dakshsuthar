"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { trackEvent } from "./Tracker";

const TOPICS = [
  "Free 30-min AI consultation (Genartml)",
  "Business & startups",
  "AI & technology",
  "Product development",
  "Genartml services",
  "Extuter",
  "Evoluter",
  "Partnership",
  "Investment",
  "Speaking / event",
  "Mentorship / advice",
  "Something else",
];

declare global {
  interface Window {
    Cal?: ((...args: unknown[]) => void) & {
      loaded?: boolean;
      q?: unknown[];
      ns?: Record<string, ((...args: unknown[]) => void) & { q?: unknown[] }>;
    };
  }
}

export function BookingFlow() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [topic, setTopic] = useState<string>("");
  const [context, setContext] = useState<string>("");
  const [tzHint, setTzHint] = useState("your local timezone");
  const [calLoading, setCalLoading] = useState(true);
  const calWrapRef = useRef<HTMLDivElement>(null);
  const calLoadedRef = useRef(false);

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (tz) setTzHint(tz.replace(/_/g, " "));
      } catch {}
      const params = new URLSearchParams(window.location.search);
      if (params.get("step") === "3" || params.get("quick") === "1") {
        setTopic("Founder chat");
        setContext("Booked directly, happy to fill in why on the call.");
        setStep(3);
      } else if (params.get("topic") === "free-ai-consultation") {
        setTopic("Free 30-min AI consultation (Genartml)");
        setStep(2);
      }
    }, 0);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (step !== 3 || calLoadedRef.current) return;
    calLoadedRef.current = true;

    const notes = `TOPIC: ${topic || "N/A"}\n\nCONTEXT:\n${context || "N/A"}`;
    const namespace = "founder-chat";

    if (!window.Cal) {
      const calFn = function (...args: unknown[]) {
        const cal = window.Cal!;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const script = document.createElement("script");
          script.src = "https://app.cal.com/embed/embed.js";
          document.head.appendChild(script);
          cal.loaded = true;
        }
        if (args[0] === "init") {
          const nsName = args[1];
          const api = function (...a: unknown[]) {
            api.q.push(a);
          } as ((...a: unknown[]) => void) & { q: unknown[] };
          api.q = [];
          if (typeof nsName === "string") {
            cal.ns = cal.ns || {};
            cal.ns[nsName] = cal.ns[nsName] || api;
            cal.ns[nsName].q = cal.ns[nsName].q || [];
            cal.ns[nsName].q!.push(args);
            cal.q!.push(["initNamespace", nsName]);
          } else {
            cal.q!.push(args);
          }
          return;
        }
        cal.q = cal.q || [];
        cal.q.push(args);
      } as NonNullable<Window["Cal"]>;
      window.Cal = calFn;
    }

    window.Cal("init", namespace, { origin: "https://cal.com" });
    window.Cal.ns?.[namespace]?.("inline", {
      elementOrSelector: "#cal-inline",
      config: { layout: "month_view", notes },
      calLink: SITE.calLink,
    });
    window.Cal.ns?.[namespace]?.("ui", {
      theme: "dark",
      cssVarsPerTheme: {
        dark: {
          "cal-brand": "#FAFAFA",
          "cal-text": "#FAFAFA",
          "cal-text-emphasis": "#FAFAFA",
          "cal-border": "#2A2A2A",
          "cal-border-subtle": "#1F1F1F",
          "cal-border-booker": "#2A2A2A",
          "cal-bg": "#0A0A0A",
          "cal-bg-emphasis": "#161616",
          "cal-bg-muted": "#101010",
          "cal-bg-subtle": "#161616",
        },
      },
      hideEventTypeDetails: false,
      layout: "month_view",
    });

    let checks = 0;
    const iv = setInterval(() => {
      checks++;
      if (calWrapRef.current?.querySelector("iframe") || checks > 40) {
        setCalLoading(false);
        clearInterval(iv);
      }
    }, 250);
    return () => clearInterval(iv);
  }, [step, topic, context]);

  const unlockCalendar = () => {
    if (!context.trim()) return;
    fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "booking",
        subject: topic || "Founder chat",
        message: context.trim(),
      }),
    }).catch(() => {});
    trackEvent("booking_unlocked", "/book");
    setStep(3);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="section book" id="book">
      <div className="book__wrap">
        <div className="steps">
          <span className={step === 1 ? "on" : "done"}>
            <span className="num">1</span>Topic
          </span>
          <span className={step === 2 ? "on" : step > 2 ? "done" : undefined}>
            <span className="num">2</span>Context
          </span>
          <span className={step === 3 ? "on" : undefined}>
            <span className="num">3</span>Time
          </span>
        </div>

        {step === 1 && (
          <div className="step-panel on">
            <div className="step-q">What do you want to talk about?</div>
            <div className="chips">
              {TOPICS.map((t) => (
                <button key={t} type="button" className={`chip${topic === t ? " on" : ""}`} onClick={() => setTopic(t)}>
                  {t}
                </button>
              ))}
            </div>
            <div className="step-actions">
              <span />
              <button
                type="button"
                className="btn btn--primary"
                disabled={!topic}
                onClick={() => {
                  setStep(2);
                  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                Continue <span className="arrow">→</span>
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="step-panel on">
            <div className="step-q">Tell me more.</div>
            <div className="field">
              <label htmlFor="contextInput">What would you like to discuss?</label>
              <textarea
                id="contextInput"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Tell me what you're building, what you need help with, or why you think we should talk. Be specific: vague requests get vague answers."
              />
            </div>
            <p style={{ color: "var(--ink-4)", fontFamily: "var(--mono)", fontSize: "var(--s-1)", textTransform: "uppercase", letterSpacing: ".12em", marginTop: 16 }}>
              This gets sent to me with your booking. Required.
            </p>
            <div className="step-actions">
              <button type="button" className="back" onClick={() => setStep(1)}>
                ← Back
              </button>
              <button type="button" className="btn btn--primary" disabled={!context.trim()} onClick={unlockCalendar}>
                See available times <span className="arrow">→</span>
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="step-panel on">
            <div className="step-q">Pick a time that works.</div>
            <p style={{ color: "var(--ink-2)", marginBottom: 32, fontSize: "var(--s-2)", lineHeight: 1.6 }}>
              Times are shown in <strong style={{ color: "var(--ink)" }}>{tzHint}</strong>, and Cal.com auto-detects it (you can change it inside the calendar). I take calls 30, 45, or 60 minutes long, so pick whichever fits.
            </p>

            <div className="cal-embed-wrap" ref={calWrapRef}>
              {calLoading && (
                <div className="cal-embed-loading">
                  <div className="l" />
                  <span>Loading availability from Google Calendar…</span>
                </div>
              )}
              <div id="cal-inline" style={{ width: "100%", height: "100%", minHeight: 640 }} />
            </div>

            <div className="step-actions">
              <button type="button" className="back" onClick={() => setStep(2)}>
                ← Change topic or context
              </button>
              <span style={{ fontFamily: "var(--mono)", fontSize: "var(--s-1)", color: "var(--ink-4)", textTransform: "uppercase", letterSpacing: ".12em" }}>
                Powered by cal.com · Google Calendar synced
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
