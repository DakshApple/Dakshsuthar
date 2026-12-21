import Link from "next/link";

export function HeroUnderline() {
  return (
    <svg
      className="hero-underline"
      viewBox="0 0 180 12"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2 8.5C44 2.5 112 1.8 178 6.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PortraitMarks() {
  return (
    <svg
      className="portrait-marks"
      viewBox="0 0 260 320"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M1 18V1H18" stroke="rgba(255,255,255,0.38)" strokeWidth="1" />
      <path d="M242 1H259V18" stroke="rgba(255,255,255,0.38)" strokeWidth="1" />
      <path d="M1 302V319H18" stroke="rgba(255,255,255,0.38)" strokeWidth="1" />
      <path d="M242 319H259V302" stroke="rgba(255,255,255,0.38)" strokeWidth="1" />
    </svg>
  );
}

function getDiwaliProgressPct(): number {
  const start = new Date("2026-11-30T00:00:00+05:30").getTime();
  const end = new Date("2027-10-29T00:00:00+05:30").getTime();
  const rawPct = (Date.now() - start) / (end - start);
  return Math.min(0.96, Math.max(0.1, rawPct));
}

export function DiwaliTimelineGraphic({ progressPct }: { progressPct?: number }) {
  const pct = progressPct ?? getDiwaliProgressPct();

  const x0 = 28;
  const x1 = 732;
  const trackY = 40;
  const markerX = Math.round(x0 + (x1 - x0) * pct);

  const checkpoints = [
    { x: Math.round(x0 + (x1 - x0) * 0.22), label: "FEB '27" },
    { x: Math.round(x0 + (x1 - x0) * 0.49), label: "MAY '27" },
    { x: Math.round(x0 + (x1 - x0) * 0.76), label: "AUG '27" },
  ];

  return (
    <div className="diwali-card">
      <div className="diwali-card__head">
        <span className="m-section__label">Public goal · Ahmedabad</span>
        <Link href="/blog/diwali-2027-goal-genartml" className="m-section__more">
          Read the honest why →
        </Link>
      </div>

      <svg
        className="diwali-card__svg"
        viewBox="0 0 760 92"
        fill="none"
        role="img"
        aria-label="Timeline from November 2026 to Diwali 2027 with quarterly checkpoints"
      >
        <line
          x1={x0}
          y1={trackY}
          x2={x1}
          y2={trackY}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.25"
          strokeDasharray="4 6"
        />
        <line
          x1={x0}
          y1={trackY}
          x2={markerX}
          y2={trackY}
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="1.75"
        />

        {checkpoints.map((cp) => (
          <g key={cp.label}>
            <line
              x1={cp.x}
              y1={trackY - 6}
              x2={cp.x}
              y2={trackY + 6}
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1"
            />
            <text
              x={cp.x}
              y={trackY + 28}
              textAnchor="middle"
              fill="rgba(255,255,255,0.44)"
              fontSize="10"
              fontFamily="var(--mono), monospace"
              letterSpacing="1.4"
            >
              {cp.label}
            </text>
          </g>
        ))}

        <circle cx={x0} cy={trackY} r="4.5" fill="#FAFAFA" />
        <text
          x={x0}
          y={trackY + 28}
          textAnchor="start"
          fill="rgba(255,255,255,0.72)"
          fontSize="10"
          fontFamily="var(--mono), monospace"
          letterSpacing="1.4"
        >
          NOV 2026
        </text>

        <circle cx={markerX} cy={trackY} r="10" stroke="rgba(255,255,255,0.35)" strokeWidth="1" className="diwali-pulse" />
        <circle cx={markerX} cy={trackY} r="4.5" fill="#FAFAFA" />
        <text
          x={markerX}
          y={trackY - 18}
          textAnchor="middle"
          fill="rgba(255,255,255,0.85)"
          fontSize="9.5"
          fontFamily="var(--mono), monospace"
          letterSpacing="1.5"
        >
          NOW
        </text>

        <circle cx={x1} cy={trackY} r="6" fill="#0A0A0A" stroke="#FAFAFA" strokeWidth="1.5" />
        <text
          x={x1}
          y={trackY + 28}
          textAnchor="end"
          fill="rgba(255,255,255,0.9)"
          fontSize="10"
          fontFamily="var(--mono), monospace"
          letterSpacing="1.4"
        >
          DIWALI 2027
        </text>
      </svg>

      <p className="diwali-card__note">
        By Diwali 2027, the company Ahmedabad thinks of first when a business needs software or AI built properly.
      </p>
    </div>
  );
}

export function VentureGraphic({ slug }: { slug: string }) {
  if (slug === "genartml") {
    return (
      <svg
        className="venture-art"
        width="136"
        height="44"
        viewBox="0 0 136 44"
        fill="none"
        aria-hidden="true"
      >
        <line x1="6" y1="22" x2="6" y2="22" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
        <line x1="14" y1="15" x2="14" y2="29" stroke="rgba(255,255,255,0.55)" strokeWidth="2" strokeLinecap="round" />
        <line x1="22" y1="9" x2="22" y2="35" stroke="rgba(255,255,255,0.88)" strokeWidth="2" strokeLinecap="round" />
        <line x1="30" y1="17" x2="30" y2="27" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" />
        <line x1="38" y1="11" x2="38" y2="33" stroke="rgba(255,255,255,0.78)" strokeWidth="2" strokeLinecap="round" />
        <line x1="46" y1="18" x2="46" y2="26" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeLinecap="round" />
        <line x1="54" y1="22" x2="78" y2="22" stroke="rgba(255,255,255,0.32)" strokeWidth="1" strokeDasharray="3 3" />
        <rect x="78" y="12" width="22" height="20" rx="5" stroke="rgba(255,255,255,0.68)" strokeWidth="1.2" />
        <circle cx="89" cy="22" r="2.5" fill="rgba(255,255,255,0.9)" />
        <line x1="100" y1="22" x2="112" y2="22" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
        <rect x="112" y="12" width="20" height="20" rx="5" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
        <path d="M118 22.5L121 25.5L126.5 19" stroke="rgba(255,255,255,0.9)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (slug === "extuter") {
    return (
      <svg
        className="venture-art"
        width="136"
        height="44"
        viewBox="0 0 136 44"
        fill="none"
        aria-hidden="true"
      >
        <path d="M36 16C48 6 66 6 78 15" stroke="rgba(255,255,255,0.34)" strokeWidth="1.1" strokeDasharray="3 3" />
        <path d="M90 28C76 38 56 38 40 29" stroke="rgba(255,255,255,0.34)" strokeWidth="1.1" strokeDasharray="3 3" />
        <circle cx="28" cy="22" r="9" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
        <circle cx="28" cy="22" r="2.2" fill="rgba(255,255,255,0.85)" />
        <circle cx="68" cy="22" r="11" stroke="rgba(255,255,255,0.9)" strokeWidth="1.3" />
        <path d="M68 15.5V28.5M61.5 22H74.5" stroke="rgba(255,255,255,0.82)" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="108" cy="22" r="9" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
        <path d="M104.5 22L107 24.5L112 19.5" stroke="rgba(255,255,255,0.85)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="37" y1="22" x2="57" y2="22" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" />
        <line x1="79" y1="22" x2="99" y2="22" stroke="rgba(255,255,255,0.45)" strokeWidth="1.1" />
      </svg>
    );
  }

  if (slug === "evoluter") {
    return (
      <svg
        className="venture-art"
        width="136"
        height="44"
        viewBox="0 0 136 44"
        fill="none"
        aria-hidden="true"
      >
        <line x1="12" y1="36" x2="124" y2="36" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <rect x="20" y="26" width="10" height="10" rx="2" fill="rgba(255,255,255,0.28)" />
        <rect x="38" y="21" width="10" height="15" rx="2" fill="rgba(255,255,255,0.4)" />
        <rect x="56" y="17" width="10" height="19" rx="2" fill="rgba(255,255,255,0.56)" />
        <rect x="74" y="12" width="10" height="24" rx="2" fill="rgba(255,255,255,0.72)" />
        <rect x="92" y="7" width="10" height="29" rx="2" fill="rgba(255,255,255,0.92)" />
        <line x1="16" y1="10" x2="124" y2="10" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="116" cy="22" r="7" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" />
        <path d="M113 22.3L115.2 24.5L119.2 19.8" stroke="#FAFAFA" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg
      className="venture-art"
      width="136"
      height="44"
      viewBox="0 0 136 44"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="22" r="6" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
      <circle cx="68" cy="22" r="8" stroke="rgba(255,255,255,0.85)" strokeWidth="1.2" />
      <circle cx="104" cy="22" r="6" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
      <line x1="38" y1="22" x2="60" y2="22" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      <line x1="76" y1="22" x2="98" y2="22" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
    </svg>
  );
}

export function ConsultFlowGraphic() {
  return (
    <svg
      className="consult-flow"
      viewBox="0 0 560 58"
      fill="none"
      role="img"
      aria-label="Three-step human consultation flow: your workflow, honest audit, action map"
    >
      <rect x="1" y="9" width="156" height="40" rx="8" fill="#111111" stroke="rgba(255,255,255,0.18)" />
      <circle cx="20" cy="29" r="3" fill="#FAFAFA" />
      <text
        x="32"
        y="33"
        fill="rgba(255,255,255,0.88)"
        fontSize="10"
        fontFamily="var(--mono), monospace"
        letterSpacing="1.1"
      >
        01 YOUR WORKFLOW
      </text>

      <line x1="158" y1="29" x2="196" y2="29" stroke="rgba(255,255,255,0.36)" strokeWidth="1.2" />
      <path d="M190 24.5L196 29L190 33.5" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="198" y="9" width="156" height="40" rx="8" fill="#111111" stroke="rgba(255,255,255,0.28)" />
      <circle cx="217" cy="29" r="3" fill="#FAFAFA" />
      <text
        x="229"
        y="33"
        fill="rgba(255,255,255,0.9)"
        fontSize="10"
        fontFamily="var(--mono), monospace"
        letterSpacing="1.1"
      >
        02 HONEST AUDIT
      </text>

      <line x1="355" y1="29" x2="393" y2="29" stroke="rgba(255,255,255,0.36)" strokeWidth="1.2" />
      <path d="M387 24.5L393 29L387 33.5" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="395" y="9" width="164" height="40" rx="8" fill="#111111" stroke="rgba(255,255,255,0.42)" />
      <circle cx="414" cy="29" r="3" fill="#FAFAFA" />
      <text
        x="426"
        y="33"
        fill="#FAFAFA"
        fontSize="10"
        fontFamily="var(--mono), monospace"
        letterSpacing="1.1"
      >
        03 ACTION MAP
      </text>
    </svg>
  );
}
