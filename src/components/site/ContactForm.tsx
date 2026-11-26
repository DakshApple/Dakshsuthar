"use client";

import { useState } from "react";
import { trackEvent } from "./Tracker";

const CATEGORIES = ["Genartml build", "Speaking invite", "Media / podcast", "Partnership", "General"];

export function ContactForm() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || !message.trim()) return;
    setSending(true);
    try {
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: name.trim() || undefined,
          email: email.trim(),
          subject: category,
          message: message.trim(),
          botcheck,
        }),
      });
      trackEvent("contact_submit", "/contact");
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="ask__thanks" style={{ maxWidth: 680, margin: "0 auto" }}>
        <h3>Message received.</h3>
        <p>I read every note personally. Typical response time is under 48 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 680, margin: "0 auto" }}>
      <div className="chips" style={{ marginBottom: 24 }}>
        {CATEGORIES.map((c) => (
          <button key={c} type="button" className={`chip${category === c ? " on" : ""}`} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="field-grid">
        <div className="field">
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="c-email">Your email</label>
          <input id="c-email" type="email" required placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-msg">Details</label>
        <textarea id="c-msg" required placeholder="Use case, timeline, event date, or partnership idea…" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      <input type="text" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" value={botcheck} onChange={(e) => setBotcheck(e.target.value)} />
      <div style={{ marginTop: 32 }}>
        <button type="submit" className="btn btn--primary" disabled={sending}>
          {sending ? "Sending…" : "Send message →"}
        </button>
      </div>
    </form>
  );
}
