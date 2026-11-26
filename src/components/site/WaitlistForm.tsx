"use client";

import { useState } from "react";
import { trackEvent } from "./Tracker";

export function WaitlistForm({ initialCount }: { initialCount: number }) {
  const [email, setEmail] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(initialCount);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubmitting(true);
    try {
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "waitlist",
          email: email.trim(),
          subject: "Extuter access request",
          message: "Requested access via Extuter page",
          botcheck,
        }),
      });
      trackEvent("extuter_access_signup", "/extuter");
      setCount((c) => c + 1);
      setJoined(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (joined) {
    return (
      <div className="waitlist__wrap">
        <h2>You&apos;re in.</h2>
        <p>Check your inbox for your Extuter access link and onboarding notes. No marketing junk, ever.</p>
      </div>
    );
  }

  return (
    <div className="waitlist__wrap">
      <h2>
        Start using <em>Extuter.</em>
      </h2>
      <p>Extuter is live for JEE and NEET aspirants. Drop your email for direct access and release updates with zero spam.</p>
      <form className="waitlist__form" onSubmit={onSubmit}>
        <input type="email" placeholder="you@email.com" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit" disabled={submitting}>
          {submitting ? "Sending…" : "Get access"}
        </button>
        <input type="text" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" value={botcheck} onChange={(e) => setBotcheck(e.target.value)} />
      </form>
      <div className="waitlist__count">
        <strong>{count.toLocaleString()}</strong> aspirants already in
      </div>
    </div>
  );
}
