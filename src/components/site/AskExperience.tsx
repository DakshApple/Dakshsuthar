"use client";

import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "./Tracker";

const EXAMPLES = [
  "How do you find your first client?",
  "Should I drop out?",
  "How much does Genartml charge?",
  "What's your daily routine?",
  "How do you price AI work?",
  "What tools do you actually use?",
];

type AiResult = {
  answer: string;
  sources: { title: string; slug: string }[];
  mode: "ai" | "knowledge";
};

export function AskExperience() {
  const [mode, setMode] = useState<"direct" | "ai">("direct");
  const [question, setQuestion] = useState("");
  const [email, setEmail] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [loading, setLoading] = useState(false);
  const [sentDirect, setSentDirect] = useState(false);
  const [aiResult, setAiResult] = useState<AiResult | null>(null);

  const sendDirect = async () => {
    if (!question.trim()) return;
    setLoading(true);
    try {
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "ask",
          email: email.trim() || undefined,
          subject: "Question via Ask Daksh",
          message: question.trim(),
          botcheck,
        }),
      });
      trackEvent("ask_direct_submit", "/ask");
      setSentDirect(true);
    } finally {
      setLoading(false);
    }
  };

  const askAi = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAiResult(null);
    try {
      const res = await fetch("/api/ai/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim() }),
      });
      const data = await res.json();
      trackEvent("ask_ai_query", "/ask");
      setAiResult(data);
    } finally {
      setLoading(false);
    }
  };

  if (sentDirect) {
    return (
      <div className="ask__wrap">
        <div className="ask__thanks">
          <h3>Got it.</h3>
          <p>
            I read every question. If yours makes the cut, you&apos;ll see it answered here or on Instagram, usually within the week.
            {email.trim() ? (
              <>
                {" "}
                If it needs a private reply, I&apos;ll email you back at <strong style={{ color: "var(--ink)" }}>{email.trim()}</strong>.
              </>
            ) : null}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="ask__wrap">
      <div className="ask__tabs">
        <button type="button" className={`chip${mode === "direct" ? " on" : ""}`} onClick={() => setMode("direct")}>
          Send directly to Daksh
        </button>
        <button type="button" className={`chip${mode === "ai" ? " on" : ""}`} onClick={() => setMode("ai")}>
          ✦ Instant answer (Daksh AI)
        </button>
      </div>

      <h2 className="ask__q">What do you want to know?</h2>
      <p className="ask__sub">
        {mode === "direct"
          ? "Building. Business. AI. Shipping products from Ahmedabad. Ask what you actually want to know: vague questions get vague answers."
          : "Answers grounded in my published blog posts, beliefs, and products. Need a personal reply? Send it directly after."}
      </p>

      <div className="ask__form">
        <textarea
          placeholder="Type your question…"
          rows={3}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button
          type="button"
          className="ask__send"
          disabled={loading || !question.trim()}
          onClick={mode === "direct" ? sendDirect : askAi}
        >
          {loading ? (mode === "direct" ? "Sending…" : "Thinking…") : mode === "direct" ? "Send →" : "Ask AI →"}
        </button>
      </div>

      {mode === "direct" && (
        <input
          type="email"
          placeholder="Your email (optional, for a private reply)"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            marginTop: 16,
            padding: "14px 20px",
            border: "1px solid var(--line-2)",
            borderRadius: 999,
            fontSize: "var(--s-2)",
            color: "var(--ink)",
            background: "transparent",
            width: "100%",
            maxWidth: 420,
            display: "block",
          }}
        />
      )}

      <input type="text" name="ask_botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" value={botcheck} onChange={(e) => setBotcheck(e.target.value)} />

      <div className="ask__examples">
        {EXAMPLES.map((ex) => (
          <button key={ex} type="button" className="ask__ex" onClick={() => setQuestion(ex)}>
            {ex}
          </button>
        ))}
      </div>

      {aiResult && (
        <div className="ask__answer">
          <div className="ask__answer-head">
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--live)" }} />
            <span>{aiResult.mode === "ai" ? "Grounded in Daksh's writing & notes" : "Matched from Daksh's writing"}</span>
          </div>
          <div className="ask__answer-body">{aiResult.answer}</div>
          {aiResult.sources.length > 0 && (
            <div className="ask__sources">
              {aiResult.sources.map((s) => (
                <Link key={s.slug} href={`/blog/${s.slug}`} className="chip" style={{ padding: "6px 12px", fontSize: 12 }}>
                  Read: {s.title} →
                </Link>
              ))}
            </div>
          )}
          <div style={{ marginTop: 20 }}>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                setMode("direct");
              }}
            >
              Want a personal reply? Send to Daksh directly →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
