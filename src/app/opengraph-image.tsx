import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Daksh Suthar | Founder, Builder, Thinker";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadSignatureUri() {
  try {
    const buf = await readFile(join(process.cwd(), "public", "brand", "signature-light.png"));
    return `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function Image() {
  const sigUri = await loadSignatureUri();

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
          padding: "72px 84px",
          border: "1px solid #1F1F1F",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#7FE7A4" }} />
            <span style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#B8B8B8" }}>
              DAKSH SUTHAR
            </span>
          </div>
          <span style={{ fontSize: 20, letterSpacing: 3, textTransform: "uppercase", color: "#6E6E6E" }}>
            dakshsuthar.com
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 78, lineHeight: 1.02, letterSpacing: -2, fontWeight: 400, color: "#FAFAFA" }}>
            I build things that shouldn&apos;t exist yet.
          </div>
          <div style={{ fontSize: 28, color: "#B8B8B8", maxWidth: 880, lineHeight: 1.4 }}>
            Founder of Genartml. Shipping Extuter &amp; Evoluter from Ahmedabad, India.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1F1F1F",
            paddingTop: 24,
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
            <span>Founder · Builder · Thinker</span>
          </div>
          <span>Ahmedabad · India</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
