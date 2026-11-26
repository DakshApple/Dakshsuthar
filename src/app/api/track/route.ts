import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { z } from "zod";
import { SITE } from "@/lib/site";
import { supabaseAdmin } from "@/lib/supabase";

const schema = z.object({
  type: z.enum(["pageview", "read", "click"]),
  path: z.string().max(400),
  referrer: z.string().max(1000).optional(),
  utmSource: z.string().max(120).optional(),
  value: z.number().int().min(0).max(100).optional(),
  label: z.string().max(120).optional(),
});

function parseUa(ua: string) {
  const lower = ua.toLowerCase();
  const device = /ipad|tablet/.test(lower) ? "tablet" : /mobile|iphone|android/.test(lower) ? "mobile" : "desktop";
  const browser = /edg\//.test(lower)
    ? "Edge"
    : /chrome\//.test(lower) && !/edg\//.test(lower)
      ? "Chrome"
      : /safari\//.test(lower) && !/chrome\//.test(lower)
        ? "Safari"
        : /firefox\//.test(lower)
          ? "Firefox"
          : "Other";
  const os = /mac os|macintosh/.test(lower)
    ? "macOS"
    : /iphone|ipad|ios/.test(lower)
      ? "iOS"
      : /android/.test(lower)
        ? "Android"
        : /windows/.test(lower)
          ? "Windows"
          : /linux/.test(lower)
            ? "Linux"
            : "Other";
  return { device, browser, os };
}

function cleanRefHost(ref?: string): string | null {
  if (!ref) return null;
  try {
    const u = new URL(ref);
    const host = u.hostname.replace(/^www\./, "");
    const siteHost = new URL(SITE.url).hostname.replace(/^www\./, "");
    if (host === siteHost || host === "localhost" || host === "127.0.0.1") return null;
    return host;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const raw = await req.json();
    const parsed = schema.safeParse(raw);
    if (!parsed.success) return new Response(null, { status: 400 });

    const data = parsed.data;
    if (data.path.startsWith("/admin")) return new Response(null, { status: 204 });

    const h = await headers();
    const ua = h.get("user-agent") || "";
    if (/bot|crawler|spider|preview|headless/i.test(ua)) {
      return new Response(null, { status: 204 });
    }

    const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "127.0.0.1";
    const day = new Date().toISOString().slice(0, 10);
    const salt = process.env.ANALYTICS_SALT || "daksh-analytics-salt-local";
    const visitorId = createHash("sha256").update(`${ip}|${ua}|${day}|${salt}`).digest("hex").slice(0, 16);

    const { device, browser, os } = parseUa(ua);
    const country = h.get("x-vercel-ip-country") || h.get("cf-ipcountry") || "Local";
    const city = h.get("x-vercel-ip-city") ? decodeURIComponent(h.get("x-vercel-ip-city")!) : null;
    const refHost = cleanRefHost(data.referrer);

    await supabaseAdmin.from("events").insert({
      type: data.type,
      path: data.path,
      visitor_id: visitorId,
      referrer: data.referrer ?? null,
      ref_host: refHost,
      utm_source: data.utmSource ?? null,
      country,
      city,
      device,
      browser,
      os,
      value: data.value ?? null,
      label: data.label ?? null,
    });

    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 204 });
  }
}
