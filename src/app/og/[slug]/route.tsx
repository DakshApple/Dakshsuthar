import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPostBySlug, plainTitle } from "@/lib/posts";

export const dynamic = "force-dynamic";

async function loadSignatureUri() {
  try {
    const buf = await readFile(join(process.cwd(), "public", "brand", "signature-light.png"));
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(_req: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const [post, sigUri] = await Promise.all([
    getPostBySlug(slug).catch(() => null),
    loadSignatureUri(),
  ]);

  const title = post ? plainTitle(post.title) : "Inside my head | Daksh Suthar";
  const excerpt = post?.excerpt || "Notes on building, business, AI, and startups.";
  const category = post?.category || "Journal";
  const readTime = post ? `${post.readingMinutes} min read` : "Essay";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0A0A0A",
          color: "#FAFAFA",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 82px",
          border: "1px solid #1F1F1F",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span
              style={{
                padding: "8px 18px",
                border: "1px solid #2A2A2A",
                borderRadius: 999,
                fontSize: 18,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "#FAFAFA",
              }}
            >
              {category}
            </span>
            <span style={{ fontSize: 18, letterSpacing: 2, textTransform: "uppercase", color: "#6E6E6E" }}>
              {readTime}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#7FE7A4" }} />
            <span style={{ fontSize: 18, letterSpacing: 3, textTransform: "uppercase", color: "#B8B8B8" }}>
              JOURNAL
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: title.length > 65 ? 54 : 66,
              lineHeight: 1.06,
              letterSpacing: -1.5,
              color: "#FAFAFA",
              maxWidth: 1020,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 25, color: "#B8B8B8", lineHeight: 1.45, maxWidth: 940 }}>
            {excerpt.length > 150 ? `${excerpt.slice(0, 150)}…` : excerpt}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1F1F1F",
            paddingTop: 22,
            fontSize: 20,
            color: "#6E6E6E",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {sigUri ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={sigUri} width={85} height={46} alt="" />
            ) : null}
            <span style={{ color: "#FAFAFA" }}>Daksh Suthar</span>
          </div>
          <span>dakshsuthar.com/blog</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
