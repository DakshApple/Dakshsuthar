"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import "../admin.css";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("daksh@genartml.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        return;
      }
      router.push("/admin");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrap">
      <div className="login-box">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/signature-light.png" alt="Daksh" style={{ height: 34, width: "auto" }} />
          <span className="adm-badge">Admin</span>
        </div>
        <p style={{ color: "var(--ink-3)", fontSize: 13, marginBottom: 28 }}>
          Sign in to publish essays, inspect SEO, and view analytics.
        </p>

        <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <label className="adm-label" htmlFor="adm-email">
              Email
            </label>
            <input
              id="adm-email"
              className="adm-input"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="adm-label" htmlFor="adm-pass">
              Password
            </label>
            <input
              id="adm-pass"
              className="adm-input"
              type="password"
              required
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error ? <div style={{ color: "#ff7b7b", fontSize: 13 }}>{error}</div> : null}

          <button type="submit" className="adm-btn primary" disabled={loading} style={{ justifyContent: "center", marginTop: 6 }}>
            {loading ? "Signing in…" : "Sign in →"}
          </button>
        </form>

        <div style={{ marginTop: 24, paddingTop: 18, borderTop: "1px solid var(--line)", display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--ink-3)" }}>
          <Link href="/">← Back to site</Link>
          {process.env.NODE_ENV !== "production" ? <span>Local pass: daksh-admin-2026</span> : null}
        </div>
      </div>
    </div>
  );
}
