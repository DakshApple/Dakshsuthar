"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/autopilot", label: "AI Autopilot" },
  { href: "/admin/posts", label: "Blog Posts" },
  { href: "/admin/posts/new", label: "+ New Post" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/inbox", label: "Inbox" },
  { href: "/admin/settings", label: "Now & Products" },
];

export function AdminSidebar({ email, unreadCount }: { email: string; unreadCount: number }) {
  const pathname = usePathname();
  const router = useRouter();

  const signOut = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className="adm-side">
      <div>
        <Link href="/admin" className="adm-brand" aria-label="Daksh Admin">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/signature-light.png" alt="Daksh" style={{ height: 30, width: "auto" }} />
          <span className="adm-badge">Admin</span>
        </Link>

        <nav className="adm-nav">
          {LINKS.map((l) => {
            const active = l.exact ? pathname === l.href : pathname === l.href || (l.href !== "/admin/posts" ? pathname.startsWith(l.href) : pathname === "/admin/posts");
            return (
              <Link key={l.href} href={l.href} className={active ? "on" : undefined}>
                <span>{l.label}</span>
                {l.href === "/admin/inbox" && unreadCount > 0 ? (
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: active ? "var(--bg)" : "var(--live)" }}>{unreadCount}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="adm-side-foot">
        <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ink-3)", overflow: "hidden", textOverflow: "ellipsis" }}>
          {email}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link href="/" target="_blank" className="adm-btn" style={{ padding: "7px 12px", fontSize: 12 }}>
            Live Site ↗
          </Link>
          <button type="button" onClick={signOut} className="adm-btn" style={{ padding: "7px 12px", fontSize: 12 }}>
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
