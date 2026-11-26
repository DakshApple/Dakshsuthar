"use client";

import { useEffect, useState } from "react";

const QUOTES = [
  <>Building <span className="gt">&gt;</span> talking.</>,
  <>Speed is a <em>competitive advantage.</em></>,
  <>Ideas are cheap.<br />Distribution isn&apos;t.</>,
  <>Technology should <em>remove</em> friction.</>,
  <>The best products solve boring problems <em>extremely</em> well.</>,
  <>Don&apos;t build for attention.<br />Build for <em>usefulness.</em></>,
];

export function Manifesto() {
  const [idx, setIdx] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const iv = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setIdx((i) => (i + 1) % QUOTES.length);
        setFading(false);
      }, 400);
    }, 4200);
    return () => clearInterval(iv);
  }, []);

  return (
    <section className="manifesto" id="manifesto">
      <div className="manifesto__stage">
        <div className="manifesto__label">
          <span className="idx">{String(idx + 1).padStart(2, "0")}</span>
          <span>/ 06</span>
          <span style={{ marginLeft: 16 }}>What I believe</span>
        </div>
        <div
          className="manifesto__quote"
          style={{
            opacity: fading ? 0 : 1,
            transform: fading ? "translateY(20px)" : "translateY(0)",
          }}
        >
          {QUOTES[idx]}
        </div>
        <div className="manifesto__dots">
          {QUOTES.map((_, i) => (
            <span key={i} className={i === idx ? "on" : undefined} onClick={() => setIdx(i)} style={{ cursor: "pointer" }} />
          ))}
        </div>
      </div>
    </section>
  );
}
