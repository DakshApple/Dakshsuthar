"use client";

import { useMemo, useState } from "react";
import {
  CATEGORY_OPTIONS,
  RISK_OPTIONS,
  type BusinessIdea,
  type IdeaCategory,
  type RiskLevel,
} from "@/lib/aiIdeas2027";
import { IdeaGraphic } from "./IdeaGraphic";

const PAGE_URL = "https://www.dakshsuthar.com/ai-business-ideas-2027";
const SHARE_TEXT = "Top 10 AI Business Ideas to Work On for 2027 (with honest risk appetites and blueprints) by Daksh Suthar";

function RiskMeter({ risk }: { risk: RiskLevel }) {
  const level = risk === "Low" ? 1 : risk === "Medium" ? 2 : 3;
  return (
    <span className="risk-meter" aria-label={`${risk} risk appetite`}>
      <span className="risk-bars" aria-hidden="true">
        <span className={`risk-bar${level >= 1 ? " risk-bar--on" : ""}`} />
        <span className={`risk-bar${level >= 2 ? " risk-bar--on" : ""}`} />
        <span className={`risk-bar${level >= 3 ? " risk-bar--on" : ""}`} />
      </span>
      <span className="risk-label">{risk} risk</span>
    </span>
  );
}

export function IdeasPlaybook({ ideas }: { ideas: BusinessIdea[] }) {
  const [riskFilter, setRiskFilter] = useState<"All" | RiskLevel>("All");
  const [categoryFilter, setCategoryFilter] = useState<"All" | IdeaCategory>("All");
  const [copied, setCopied] = useState(false);

  const riskCounts = useMemo(() => {
    const map = new Map<string, number>();
    map.set("All", ideas.length);
    for (const item of ideas) {
      map.set(item.risk, (map.get(item.risk) ?? 0) + 1);
    }
    return map;
  }, [ideas]);

  const filtered = useMemo(() => {
    return ideas.filter((item) => {
      const riskOk = riskFilter === "All" || item.risk === riskFilter;
      const catOk = categoryFilter === "All" || item.category === categoryFilter;
      return riskOk && catOk;
    });
  }, [ideas, riskFilter, categoryFilter]);

  const copyLink = async () => {
    try {
      const url = typeof window !== "undefined" ? window.location.href : PAGE_URL;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div className="ideas-playbook">
      {/* Share + Filter Toolbar */}
      <div className="ideas-controls">
        <div className="ideas-controls__top">
          <div className="ideas-filter-group">
            <span className="ideas-filter-label">Risk appetite</span>
            <div className="blog-chips" role="tablist" aria-label="Filter ideas by risk appetite">
              {RISK_OPTIONS.map((opt) => {
                const active = riskFilter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`blog-chip${active ? " on" : ""}`}
                    onClick={() => setRiskFilter(opt)}
                  >
                    <span>{opt === "All" ? "All risks" : opt}</span>
                    <span className="blog-chip__count">{riskCounts.get(opt) ?? 0}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ideas-share">
            <button type="button" className="ideas-share__btn" onClick={copyLink}>
              {copied ? "Copied ✓" : "Copy link"}
            </button>
            <a
              className="ideas-share__btn"
              href={`https://x.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(PAGE_URL)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              X ↗
            </a>
            <a
              className="ideas-share__btn"
              href={`https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${PAGE_URL}`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>

        <div className="ideas-filter-group">
          <span className="ideas-filter-label">Category</span>
          <div className="blog-chips" role="tablist" aria-label="Filter ideas by category">
            {CATEGORY_OPTIONS.map((opt) => {
              const active = categoryFilter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`blog-chip${active ? " on" : ""}`}
                  onClick={() => setCategoryFilter(opt)}
                >
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Jump Index */}
        {filtered.length > 0 ? (
          <nav className="ideas-jump" aria-label="Jump to idea">
            <span className="ideas-filter-label">Jump</span>
            <div className="ideas-jump__rail">
              {filtered.map((item) => (
                <a key={item.id} href={`#idea-${item.id}`} className="ideas-jump__pill">
                  {item.num}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </div>

      {/* Dossier Cards */}
      {filtered.length === 0 ? (
        <div className="blog-empty">
          <p>No ideas match that exact filter combination.</p>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              setRiskFilter("All");
              setCategoryFilter("All");
            }}
          >
            Show all 10 ideas
          </button>
        </div>
      ) : (
        <div className="ideas-list">
          {filtered.map((item) => (
            <article key={item.id} id={`idea-${item.id}`} className="idea-card">
              <header className="idea-card__head">
                <div className="idea-card__idrow">
                  <span className="idea-card__num">{item.num}</span>
                  <div className="idea-card__emblem">
                    <IdeaGraphic id={item.id} />
                  </div>
                </div>
                <div className="idea-card__badges">
                  <span className="journal__cat">{item.category}</span>
                  <span className="idea-pill">{item.market}</span>
                  <RiskMeter risk={item.risk} />
                </div>
              </header>

              <h2 className="idea-card__title">{item.title}</h2>
              <p className="idea-card__tagline">{item.tagline}</p>

              <div className="idea-specs">
                <div className="idea-spec">
                  <span className="idea-spec__k">Risk appetite</span>
                  <span className="idea-spec__v">{item.risk}</span>
                </div>
                <div className="idea-spec">
                  <span className="idea-spec__k">Capital needed</span>
                  <span className="idea-spec__v">{item.capital}</span>
                </div>
                <div className="idea-spec">
                  <span className="idea-spec__k">First revenue</span>
                  <span className="idea-spec__v">{item.timeToRevenue}</span>
                </div>
                <div className="idea-spec">
                  <span className="idea-spec__k">Best fit</span>
                  <span className="idea-spec__v">{item.teamFit}</span>
                </div>
              </div>

              <div className="idea-grid">
                <div className="idea-block">
                  <h3>01 · What to build</h3>
                  <p>{item.whatToBuild}</p>
                </div>
                <div className="idea-block">
                  <h3>02 · Why I am suggesting this</h3>
                  <p>{item.whySuggesting}</p>
                </div>
                <div className="idea-block">
                  <h3>03 · Why it can work</h3>
                  <p>{item.whyItWorks}</p>
                </div>
                <div className="idea-block idea-block--risk">
                  <h3>04 · Risk appetite &amp; honest risks</h3>
                  <p className="idea-risk-note">{item.riskAppetiteNote}</p>
                  <ul className="idea-risk-list">
                    {item.risks.map((risk) => (
                      <li key={risk}>{risk}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="idea-derisk">
                <span className="idea-derisk__label">First 30-day move</span>
                <p>{item.first30Days}</p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Side-by-side Comparison Matrix */}
      <section className="ideas-matrix-sec" id="comparison">
        <div className="m-section__head">
          <span className="m-section__label">Quick comparison matrix</span>
          <span className="ideas-matrix-hint">Swipe horizontally on mobile</span>
        </div>

        <div className="ideas-matrix-wrap">
          <table className="ideas-matrix">
            <thead>
              <tr>
                <th>#</th>
                <th>Business idea</th>
                <th>Risk</th>
                <th>Capital</th>
                <th>First revenue</th>
                <th>Core moat</th>
              </tr>
            </thead>
            <tbody>
              {ideas.map((item) => (
                <tr key={item.id}>
                  <td className="ideas-matrix__num">{item.num}</td>
                  <td>
                    <a href={`#idea-${item.id}`} className="ideas-matrix__link">
                      {item.title}
                    </a>
                  </td>
                  <td>
                    <RiskMeter risk={item.risk} />
                  </td>
                  <td>{item.capital}</td>
                  <td>{item.timeToRevenue}</td>
                  <td className="ideas-matrix__moat">{item.moat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
