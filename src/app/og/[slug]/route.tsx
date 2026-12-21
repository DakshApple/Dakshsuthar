import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getPostBySlugForPreview, plainTitle } from "@/lib/posts";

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
    getPostBySlugForPreview(slug).catch(() => null),
    loadSignatureUri(),
  ]);

  const title = post ? plainTitle(post.title) : "Notes from building Genartml";
  const excerpt = post?.excerpt || "Honest notes on building an AI company in India.";
  const category = (post?.category || "Founder Notes").toUpperCase();
  const readTime = post ? `${post.readingMinutes} MIN READ` : "BLOG POST";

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
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: 16,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#8A8A8A",
          }}
        >
          <span>{category}</span>
          <span style={{ margin: "0 14px", color: "#4A4A4A" }}>·</span>
          <span>{readTime}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: title.length > 68 ? 50 : title.length > 48 ? 58 : 66,
              lineHeight: 1.08,
              letterSpacing: -1.4,
              color: "#FAFAFA",
              maxWidth: 1020,
              fontFamily: "serif",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontFamily: "sans-serif",
              color: "#A8A8A8",
              lineHeight: 1.45,
              maxWidth: 920,
            }}
          >
            {excerpt.length > 145 ? `${excerpt.slice(0, 145)}…` : excerpt}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #222222",
            paddingTop: 22,
            fontFamily: "monospace",
            fontSize: 16,
            color: "#767676",
            letterSpacing: 2.5,
            textTransform: "uppercase",
          }}
        >
          <span>dakshsuthar.com/blog</span>
          {sigUri ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={sigUri} width={104} height={44} alt="" style={{ objectFit: "contain" }} />
          ) : (
            <span style={{ color: "#FAFAFA" }}>DAKSH SUTHAR</span>
          )}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
