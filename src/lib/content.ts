export function slugify(text: string): string {
  return (text || "")
    .replace(/\*/g, "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function stripHtml(html: string): string {
  return (html || "")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&ldquo;|&rdquo;|&quot;/gi, '"')
    .replace(/&lsquo;|&rsquo;|&#39;/gi, "'")
    .replace(/&mdash;/gi, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

export function countWords(html: string): number {
  const text = stripHtml(html);
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

export function calcReadingMinutes(html: string): number {
  const words = countWords(html);
  return Math.max(1, Math.round(words / 220));
}

export type TocItem = { id: string; text: string; level: 2 | 3 };

/** Injects unique slugified id="..." onto <h2> and <h3> tags and extracts a Table of Contents. */
export function processArticleHtml(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Map<string, number>();

  const out = (html || "").replace(/<(h2|h3)([^>]*)>([\s\S]*?)<\/\1>/gi, (_match, tag: string, attrs: string, inner: string) => {
    const level = tag.toLowerCase() === "h2" ? 2 : 3;
    const text = stripHtml(inner);
    let base = slugify(text) || `section-${toc.length + 1}`;
    const count = used.get(base) || 0;
    used.set(base, count + 1);
    if (count > 0) base = `${base}-${count + 1}`;
    toc.push({ id: base, text, level });
    const cleanAttrs = attrs.replace(/\sid=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    return `<${tag.toLowerCase()}${cleanAttrs} id="${base}">${inner}</${tag.toLowerCase()}>`;
  });

  return { html: out, toc };
}

export type SeoCheck = { label: string; pass: boolean; hint: string };

export function scoreSeo(input: {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  focusKeyword?: string | null;
  coverImage?: string | null;
  tags?: string[];
}): { score: number; checks: SeoCheck[] } {
  const cleanTitle = (input.seoTitle || input.title || "").replace(/\*/g, "").trim();
  const cleanDesc = (input.seoDescription || input.excerpt || "").trim();
  const body = stripHtml(input.content);
  const words = countWords(input.content);
  const h2Count = (input.content.match(/<h2[\s>]/gi) || []).length;
  const linkCount = (input.content.match(/<a\s/gi) || []).length;
  const imgs = input.content.match(/<img\s[^>]*>/gi) || [];
  const missingAlt = imgs.some((tag) => !/alt=["'][^"']+["']/i.test(tag));
  const kw = (input.focusKeyword || "").trim().toLowerCase();

  const checks: SeoCheck[] = [
    {
      label: `SEO Title length (${cleanTitle.length}/65 chars)`,
      pass: cleanTitle.length >= 25 && cleanTitle.length <= 65,
      hint: "Aim for 25–65 characters so Google doesn't truncate the title.",
    },
    {
      label: `Meta Description (${cleanDesc.length}/160 chars)`,
      pass: cleanDesc.length >= 90 && cleanDesc.length <= 165,
      hint: "Aim for 90–160 characters summarizing the value of the essay.",
    },
    {
      label: `Article depth (${words} words)`,
      pass: words >= 300,
      hint: "Long-form posts (300+ words) rank noticeably better.",
    },
    {
      label: `Subheadings (${h2Count} H2s)`,
      pass: h2Count >= 2,
      hint: "Use at least 2 H2 headings to structure the article and generate a TOC.",
    },
    {
      label: kw ? `Focus keyword "${kw}" used` : "Focus keyword set",
      pass: kw
        ? cleanTitle.toLowerCase().includes(kw) || input.slug.toLowerCase().includes(slugify(kw)) || body.toLowerCase().includes(kw)
        : false,
      hint: "Set a focus keyword and include it in the title, slug, or opening paragraphs.",
    },
    {
      label: `Tags (${input.tags?.length || 0})`,
      pass: (input.tags?.length || 0) >= 2,
      hint: "Add at least 2 topic tags for internal linking & structured data.",
    },
    {
      label: imgs.length > 0 ? "Image alt text & links" : "Internal or external links",
      pass: imgs.length > 0 ? !missingAlt : linkCount >= 1,
      hint: imgs.length > 0 ? "Ensure every image has descriptive alt text." : "Add at least 1 internal or reference link.",
    },
  ];

  const passed = checks.filter((c) => c.pass).length;
  const score = Math.round((passed / checks.length) * 100);
  return { score, checks };
}

export type ImportedMarkdown = {
  meta: {
    title?: string;
    excerpt?: string;
    category?: string;
    tags?: string[];
    slug?: string;
    seoTitle?: string;
    seoDescription?: string;
    focusKeyword?: string;
  };
  html: string;
};

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function inlineMd(s: string): string {
  return escapeHtml(s)
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

/** Lightweight Markdown + YAML frontmatter parser for importing .md posts into the editor. */
export function markdownToHtml(md: string): ImportedMarkdown {
  const meta: ImportedMarkdown["meta"] = {};
  let body = (md || "").replace(/\r\n/g, "\n").trim();

  if (body.startsWith("---\n")) {
    const end = body.indexOf("\n---\n", 4);
    if (end !== -1) {
      const fm = body.slice(4, end);
      body = body.slice(end + 5).trim();
      for (const line of fm.split("\n")) {
        const idx = line.indexOf(":");
        if (idx === -1) continue;
        const k = line.slice(0, idx).trim();
        let v = line.slice(idx + 1).trim();
        if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
          v = v.slice(1, -1);
        }
        if (k === "title") meta.title = v;
        else if (k === "excerpt" || k === "description") meta.excerpt = meta.excerpt || v;
        else if (k === "category") meta.category = v;
        else if (k === "slug") meta.slug = v;
        else if (k === "seoTitle" || k === "seo_title") meta.seoTitle = v;
        else if (k === "seoDescription" || k === "seo_description") meta.seoDescription = v;
        else if (k === "focusKeyword" || k === "focus_keyword") meta.focusKeyword = v;
        else if (k === "tags") {
          meta.tags = v
            .replace(/^\[|\]$/g, "")
            .split(",")
            .map((t) => t.trim().replace(/^["']|["']$/g, ""))
            .filter(Boolean);
        }
      }
    }
  }

  const lines = body.split("\n");
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith("```")) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(escapeHtml(lines[i]));
        i++;
      }
      i++;
      out.push(`<pre><code>${codeLines.join("\n")}</code></pre>`);
      continue;
    }
    if (/^---+$/.test(line.trim())) {
      out.push("<hr />");
      i++;
      continue;
    }
    if (line.startsWith("# ") && !meta.title) {
      meta.title = line.slice(2).trim();
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      out.push(`<h3>${inlineMd(line.slice(4).trim())}</h3>`);
      i++;
      continue;
    }
    if (line.startsWith("## ") || line.startsWith("# ")) {
      out.push(`<h2>${inlineMd(line.replace(/^#{1,2}\s+/, "").trim())}</h2>`);
      i++;
      continue;
    }
    if (line.startsWith("> ")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        q.push(inlineMd(lines[i].slice(2).trim()));
        i++;
      }
      out.push(`<blockquote><p>${q.join(" ")}</p></blockquote>`);
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(`<li>${inlineMd(lines[i].replace(/^[-*]\s+/, "").trim())}</li>`);
        i++;
      }
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(`<li>${inlineMd(lines[i].replace(/^\d+\.\s+/, "").trim())}</li>`);
        i++;
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("#") &&
      !lines[i].startsWith("> ") &&
      !lines[i].startsWith("```") &&
      !/^[-*]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i]) &&
      !/^---+$/.test(lines[i].trim())
    ) {
      para.push(inlineMd(lines[i].trim()));
      i++;
    }
    if (para.length) out.push(`<p>${para.join(" ")}</p>`);
  }

  return { meta, html: out.join("\n") };
}

export const COVER_ALTS: Record<string, string> = {
  "diwali-2027-goal-genartml":
    "Black cover with the title 'I set a goal for Diwali 2027. Here's the honest reason why.' and a white timeline from November 2026 to Diwali 2027, signed Daksh.",
  "voice-ai-india-why-it-breaks":
    "Dark cover with a white audio waveform that breaks into faint dots marked 'call dropped', and the title 'Why voice AI breaks in India.'",
  "why-im-building-extuter-ai-study-app":
    "Light cover with the title 'Why I'm building an AI app for students (and the mistake I almost made)', the words 'wait till it's perfect' crossed out and 'ship it on 3 Oct'.",
  "ask-ai-to-argue-with-you":
    "Black cover with the title 'Don't ask AI what to do. Ask it to argue with you.', comparing 'What should I do?' crossed out with 'Give me the best case against my plan.'",
  "books-for-founders":
    "Dark cover with a row of book spines in black, white and grey, and the title 'The books that actually changed how I think as a founder.'",
  "free-30-minute-ai-consultation-genartml":
    "Black editorial cover titled 'Free 30-minute AI consultations at Genartml' showing where AI helps a business and where it does not, signed Daksh.",
};

/** Format a Date or ISO string in IST (+05:30) W3C format for XML sitemaps and JSON-LD. */
export function formatIstIso(input: Date | string): string {
  const dt = typeof input === "string" ? new Date(input) : input;
  const istMs = dt.getTime() + 5.5 * 60 * 60 * 1000;
  const d = new Date(istMs);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}+05:30`;
}

/** Extract visible FAQ questions & answers starting from <h2>FAQ...</h2> for FAQPage JSON-LD. */
export function extractFaqsFromHtml(html: string): { q: string; a: string }[] {
  const m = /<h2[^>]*>\s*FAQ\b[^<]*<\/h2>([\s\S]*?)(?=<h2[^>]*>|$)/i.exec(html || "");
  if (!m) return [];
  const section = m[1];
  const faqs: { q: string; a: string }[] = [];
  const re = /<h3[^>]*>([\s\S]*?)<\/h3>\s*([\s\S]*?)(?=<h3[^>]*>|$)/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(section)) !== null) {
    const q = stripHtml(match[1]);
    const a = stripHtml(match[2]);
    if (q && a) faqs.push({ q, a });
  }
  return faqs;
}

/** Extract book titles from Post 5 H2 headings for ItemList JSON-LD. */
export function extractBookItemsFromHtml(html: string): string[] {
  const items: string[] = [];
  const re = /<h2[^>]*>([\s\S]*?)<\/h2>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html || "")) !== null) {
    const t = stripHtml(m[1]);
    if (!t || /^how i picked/i.test(t) || /^how i read/i.test(t) || /^faq/i.test(t)) continue;
    items.push(t);
  }
  return items;
}
