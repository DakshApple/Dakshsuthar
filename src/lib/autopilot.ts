import "server-only";
import { GoogleGenAI } from "@google/genai";
import { revalidatePath } from "next/cache";
import { calcReadingMinutes, countWords, slugify, stripHtml } from "@/lib/content";
import { getAllPostsAdmin, getPublishedPosts, plainTitle } from "@/lib/posts";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import { supabaseAdmin } from "@/lib/supabase";

export type AutopilotTopic = {
  id: string;
  title: string;
  keyword: string;
  category: string;
  angle: string;
  usedAt?: string | null;
  postSlug?: string | null;
};

export type AutopilotRunEntry = {
  at: string;
  status: "published" | "draft" | "skipped" | "error";
  message: string;
  slug?: string;
  title?: string;
};

export type AutopilotSettings = {
  enabled: boolean;
  mode: "published" | "draft";
  cadenceHours: number;
  model: string;
  topics: AutopilotTopic[];
  runs: AutopilotRunEntry[];
};

const SEED_TOPICS: AutopilotTopic[] = [
  {
    id: "whatsapp-automation-indian-smbs",
    title: "Why Most WhatsApp Automation Breaks for Indian Businesses",
    keyword: "WhatsApp automation for Indian businesses",
    category: "AI Industry",
    angle: "Show how robotic menu trees kill buyer trust and what natural WhatsApp follow-up flows do better for SMBs.",
  },
  {
    id: "missed-call-revenue-leak",
    title: "The Hidden Cost of Missed After-Hours Calls in Service Businesses",
    keyword: "AI answering service India",
    category: "AI Industry",
    angle: "Focus on real estate, solar, and clinics losing warm enquiries after 7 pm and how fast response beats ad spend.",
  },
  {
    id: "ai-automation-real-estate-india",
    title: "How Real Estate Teams in India Should Actually Use AI",
    keyword: "AI automation for real estate India",
    category: "AI Industry",
    angle: "Practical guide to lead qualification, site-visit scheduling, and WhatsApp follow-ups without replacing human brokers.",
  },
  {
    id: "ai-automation-solar-installers",
    title: "Where AI Helps Solar Companies Close Faster (And Where It Doesn't)",
    keyword: "AI for solar companies India",
    category: "AI Industry",
    angle: "From inbound enquiry sorting to site-survey reminders, plus why final pricing negotiations stay human.",
  },
  {
    id: "ai-for-healthcare-clinics-india",
    title: "Practical AI Workflows for Indian Healthcare Clinics",
    keyword: "AI automation for clinics India",
    category: "AI Industry",
    angle: "Appointment confirmations, reschedule calls, and post-visit follow-ups while keeping medical advice strictly human.",
  },
  {
    id: "fixed-scope-vs-retainer-ai",
    title: "Why We Refuse Open-Ended AI Retainers at Genartml",
    keyword: "fixed scope AI development",
    category: "Founder Notes",
    angle: "Explain why fixed scope, fixed handover dates, and team training outperform vague monthly consulting retainers.",
  },
  {
    id: "when-not-to-use-ai",
    title: "Five Signs Your Business Does Not Need AI Yet",
    keyword: "when not to use AI in business",
    category: "AI for Founders",
    angle: "Straightforward checklist of messy spreadsheets, unclear ownership, and tiny volume where plain process fixes beat AI.",
  },
  {
    id: "building-software-ahmedabad",
    title: "What Building an AI Company in Ahmedabad Teaches You",
    keyword: "AI company in Ahmedabad",
    category: "Founder Notes",
    angle: "Lessons from sitting directly across from local owners who care about results and trust over flashy slides.",
  },
  {
    id: "ai-handover-training-teams",
    title: "Why Half of AI Projects Die Two Weeks After Handover",
    keyword: "AI implementation for business teams",
    category: "AI Industry",
    angle: "Real reasons staff revert to spreadsheets after launch and how plain training and ownership stop the drop-off.",
  },
  {
    id: "gujarati-hindi-english-voice-design",
    title: "Designing Voice Prompts for Hinglish and Gujarati Callers",
    keyword: "Hinglish voice AI agent",
    category: "AI Industry",
    angle: "Concrete engineering habits: short replies, confirming numbers, graceful interruptions, and instant WhatsApp summaries.",
  },
  {
    id: "ai-for-coaching-institutes",
    title: "How Coaching Institutes Lose Good Enquiries Before Counseling",
    keyword: "AI for coaching institutes India",
    category: "AI Industry",
    angle: "How fast enquiry response and honest counseling scheduling help coaching teams without spamming parents.",
  },
  {
    id: "active-study-vs-passive-videos",
    title: "Why Watching Five Hours of Study Videos Still Fails Students",
    keyword: "active study app JEE NEET",
    category: "Building Extuter",
    angle: "Explain the active-recall lesson behind Extuter and why reducing boredom matters more than piling up content.",
  },
  {
    id: "shipping-before-ready-rules",
    title: "How to Tell When a Rough Product Is Ready for Real Users",
    keyword: "when to launch an MVP",
    category: "Founder Notes",
    angle: "A simple three-point bar for shipping early without putting out broken junk that confuses first-time users.",
  },
  {
    id: "ai-automation-export-businesses",
    title: "Where AI Saves Hours Inside Indian Export and Manufacturing Teams",
    keyword: "AI automation for manufacturing India",
    category: "AI Industry",
    angle: "Document sorting, RFQ drafting, dealer updates, and shipment status summaries without touching core factory control.",
  },
  {
    id: "ai-for-hospitality-bookings",
    title: "Why Hotels and Hospitality Teams Miss Direct Bookings Every Night",
    keyword: "AI booking assistant hospitality India",
    category: "AI Industry",
    angle: "Handling late-night calls, room availability questions, and clean booking handoffs back to the front desk.",
  },
  {
    id: "evaluating-ai-roi-honestly",
    title: "How to Measure Whether an AI Automation Actually Paid Off",
    keyword: "AI automation ROI for business",
    category: "AI for Founders",
    angle: "Track hours recovered, response time drop, and recovered missed enquiries instead of vanity prompt counts.",
  },
  {
    id: "founder-sales-discipline",
    title: "What Running Sales Without a System Quietly Costs a Small Team",
    keyword: "B2B sales system for founders",
    category: "Founder Notes",
    angle: "Honest look at relying only on referrals and busy-month feast-or-famine swings versus daily follow-up discipline.",
  },
  {
    id: "thursday-team-presentations",
    title: "The Free Weekly Meeting That Makes Our Nine-Person Team Sharper",
    keyword: "engineering team learning habits",
    category: "Founder Notes",
    angle: "Break down Genartml's Thursday research presentations: two people, one topic, live questions, zero slides fluff.",
  },
  {
    id: "internal-ai-tools-vs-saas",
    title: "When to Build a Small Custom AI Tool Instead of Buying SaaS",
    keyword: "custom AI software vs SaaS",
    category: "AI for Founders",
    angle: "How to decide when paying for another rigid dashboard creates more manual work than wiring a focused custom tool.",
  },
  {
    id: "how-to-prepare-for-ai-audit",
    title: "How to Prepare for a 30-Minute AI Consultation Call",
    keyword: "AI consultation checklist for business",
    category: "AI for Founders",
    angle: "Walk business owners through picking one painful weekly workflow and bringing real numbers before getting on a call.",
  },
  {
    id: "ai-for-crm-hygiene",
    title: "Why Your CRM Is Empty (And How Lightweight AI Fixes It)",
    keyword: "AI CRM automation India",
    category: "AI Industry",
    angle: "Sales reps hate manual logging; capturing call summaries automatically keeps pipelines honest without policing staff.",
  },
  {
    id: "choosing-what-not-to-build",
    title: "How a Small Team Decides What Not to Build Next Quarter",
    keyword: "product prioritization small team",
    category: "Founder Notes",
    angle: "Balancing client delivery at Genartml with product sprints on Extuter and Evoluter without burning the team out.",
  },
  {
    id: "prompt-reviews-like-code-reviews",
    title: "Why Production AI Prompts Need Real Reviews, Not Quick Tweaks",
    keyword: "production AI prompt engineering",
    category: "AI Industry",
    angle: "Treating prompt and workflow changes carefully with real test call transcripts before deploying to customers.",
  },
  {
    id: "upsc-consistency-with-ai",
    title: "Making Long-Term Exam Prep Consistent Instead of Overwhelming",
    keyword: "AI UPSC study consistency",
    category: "Building Extuter",
    angle: "The product thinking behind Evoluter: keeping long-horizon self-study structured and active rather than endless reading.",
  },
];

export const DEFAULT_GEMINI_MODEL = "gemini-3.5-flash-lite";

export const DEFAULT_AUTOPILOT_SETTINGS: AutopilotSettings = {
  enabled: true,
  mode: "published",
  cadenceHours: 44,
  model: DEFAULT_GEMINI_MODEL,
  topics: SEED_TOPICS,
  runs: [],
};

const BANNED_PHRASES = [
  "game-changer",
  "revolutionize",
  "unlock",
  "leverage",
  "in today's fast-paced world",
  "dive in",
  "delve",
  "landscape",
  "harness",
  "supercharge",
  "journey",
  "in conclusion",
  "let's explore",
  "24 lakh",
  "₹24",
  "teen founder",
  "teenage founder",
  "young founder",
  "at 17",
  "at 18",
  "17-year-old",
  "18-year-old",
  "—",
  "&mdash;",
];

function stripEmojis(text: string): string {
  return text.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "");
}

function cleanDashes(text: string): string {
  return text.replace(/\s*—\s*/g, ", ").replace(/&mdash;/gi, ", ").replace(/\s+--\s+/g, ", ");
}

function revalidateBlogPaths(slug?: string) {
  try {
    revalidatePath("/");
    revalidatePath("/blog");
    if (slug) {
      revalidatePath(`/blog/${slug}`);
      revalidatePath(`/og/${slug}`);
    }
    revalidatePath("/sitemap.xml");
    revalidatePath("/blog/rss.xml");
  } catch {
    // Safe outside Next request context
  }
}

export async function getAutopilotSettings(): Promise<AutopilotSettings> {
  try {
    const { data, error } = await supabaseAdmin.from("settings").select("value").eq("key", "autopilot").maybeSingle();
    if (error || !data?.value || typeof data.value !== "object") return DEFAULT_AUTOPILOT_SETTINGS;
    const raw = data.value as Partial<AutopilotSettings>;
    const savedModel = typeof raw.model === "string" ? raw.model.trim() : "";
    const model =
      !savedModel || savedModel === "gemini-2.5-flash" ? DEFAULT_GEMINI_MODEL : savedModel;
    return {
      enabled: raw.enabled ?? DEFAULT_AUTOPILOT_SETTINGS.enabled,
      mode: raw.mode === "draft" ? "draft" : "published",
      cadenceHours: Math.max(12, Number(raw.cadenceHours ?? 44)),
      model,
      topics: Array.isArray(raw.topics) && raw.topics.length > 0 ? raw.topics : SEED_TOPICS,
      runs: Array.isArray(raw.runs) ? raw.runs.slice(0, 30) : [],
    };
  } catch {
    return DEFAULT_AUTOPILOT_SETTINGS;
  }
}

export async function saveAutopilotSettings(next: AutopilotSettings): Promise<AutopilotSettings> {
  const trimmed: AutopilotSettings = {
    ...next,
    runs: next.runs.slice(0, 30),
  };
  const { error } = await supabaseAdmin
    .from("settings")
    .upsert({ key: "autopilot", value: trimmed, updated_at: new Date().toISOString() }, { onConflict: "key" });
  if (error) throw error;
  return trimmed;
}

export async function getHoursSinceLastPost(): Promise<number | null> {
  try {
    const posts = await getPublishedPosts();
    if (!posts.length) return null;
    const newest = posts[0].publishedAt ?? posts[0].createdAt;
    if (!newest) return null;
    return (Date.now() - new Date(newest).getTime()) / (1000 * 60 * 60);
  } catch {
    return null;
  }
}

function validateGeneratedPost(p: {
  title: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  content: string;
}): string[] {
  const issues: string[] = [];
  const combined = `${p.title} ${p.excerpt} ${p.seoTitle} ${p.seoDescription} ${stripHtml(p.content)}`.toLowerCase();
  for (const w of BANNED_PHRASES) {
    if (combined.includes(w)) issues.push(`Contains banned phrase "${w}"`);
  }
  const words = countWords(p.content);
  if (words < 750) issues.push(`Word count too short (${words})`);
  const h2Count = (p.content.match(/<h2[\s>]/gi) || []).length;
  if (h2Count < 3) issues.push(`Too few H2 sections (${h2Count})`);
  if (p.seoTitle.length > 65) issues.push(`SEO title too long (${p.seoTitle.length})`);
  if (p.seoDescription.length > 160) issues.push(`SEO description too long (${p.seoDescription.length})`);
  return issues;
}

async function uniqueSlug(baseInput: string): Promise<string> {
  const base = slugify(baseInput) || `post-${Date.now()}`;
  let candidate = base;
  let i = 2;
  while (true) {
    const { data, error } = await supabaseAdmin.from("posts").select("id").eq("slug", candidate).limit(1).maybeSingle();
    if (error) throw error;
    if (!data) return candidate;
    candidate = `${base}-${i++}`;
  }
}

async function pickOrCreateTopic(
  ai: GoogleGenAI,
  settings: AutopilotSettings,
  existingSlugs: Set<string>,
  existingTitles: Set<string>,
): Promise<{ topic: AutopilotTopic; createdTopic: boolean }> {
  const unused = settings.topics.find((t) => {
    if (t.usedAt) return false;
    if (existingTitles.has(t.title.toLowerCase())) return false;
    if (t.postSlug && existingSlugs.has(t.postSlug)) return false;
    return true;
  });
  if (unused) return { topic: unused, createdTopic: false };

  const existingList = Array.from(existingTitles).slice(0, 25).join("; ");
  const prompt = `Propose 1 fresh, specific, high-intent SEO blog topic for Daksh Suthar (founder of Genartml in Ahmedabad, India, team of 9, building voice AI agents, WhatsApp/CRM workflow automation, custom AI systems, plus Extuter for JEE/NEET and Evoluter for UPSC).
Do NOT repeat any existing topic: ${existingList}
Return ONLY valid JSON:
{"title":"...","keyword":"2-5 word search keyword","category":"AI Industry|Founder Notes|AI for Founders|Building Extuter","angle":"1-2 sentences describing the sharp contrarian founder take"}`;

  const res = await ai.models.generateContent({ model: settings.model, contents: prompt });
  const raw = (res.text || "").replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
  const parsed = JSON.parse(raw) as { title: string; keyword: string; category: string; angle: string };
  const topic: AutopilotTopic = {
    id: `auto-${Date.now()}`,
    title: cleanDashes(stripEmojis(parsed.title || "AI Workflow Lessons From Real Builds")),
    keyword: cleanDashes(stripEmojis(parsed.keyword || "AI automation India")),
    category: parsed.category || "AI Industry",
    angle: cleanDashes(stripEmojis(parsed.angle || "Honest operational take from real builds.")),
  };
  return { topic, createdTopic: true };
}

type DraftJson = {
  title: string;
  slug: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  tags: string[];
  content: string;
};

async function generatePostJson(
  ai: GoogleGenAI,
  model: string,
  topic: AutopilotTopic,
  internalLinks: { title: string; url: string }[],
  fixNotes?: string,
): Promise<DraftJson> {
  const linkHints = internalLinks.map((l) => `- ${l.url} ("${l.title}")`).join("\n");
  const prompt = `You write blog posts in the exact voice of Daksh Suthar, founder of Genartml (https://genartml.com), a 9-person AI automation company in Ahmedabad, India. Client work funds Extuter (https://extuter.com, JEE/NEET AI study companion launched 3 Oct 2026) and Evoluter (live UPSC prep platform). Public goal: by Diwali 2027, Genartml is the company Ahmedabad thinks of first when a business needs software or AI built properly. Genartml offers a free 30-minute AI consultation at /book?topic=free-ai-consultation.

STRICT RULES (never violate):
1. First person, founder to founder. Plain, clear English. Short paragraphs (1 to 3 sentences). Honest, opinionated, practical.
2. NEVER mention Daksh's age, "teen founder", "young founder", "at 17", "at 18", or "dropped out at ...".
3. NEVER mention any "24 lakh" revenue or server spend story.
4. NEVER invent fake statistics, fake client names, fake prices, or fake quotes.
5. NEVER use em-dashes (— or &mdash;) anywhere. Use commas, full stops, or colons.
6. NEVER use emojis or hype words: game-changer, revolutionize, unlock, leverage, in today's fast-paced world, dive in, delve, landscape, harness, supercharge, journey, in conclusion, let's explore.
7. Write 950 to 1,250 words of clean semantic HTML (no <h1> tag; start with <p> intro, then <h2> and <h3> sections).
8. Include a visible <h2>FAQ</h2> section with 3 to 4 <h3>Question</h3><p>Direct 40-65 word answer</p> items.
9. Naturally include 2 internal links from this list:
${linkHints}
10. End with ONE clear CTA paragraph linking to /book?topic=free-ai-consultation (or /extuter for Extuter posts). No stacked CTAs.

TOPIC TO WRITE:
Title idea: ${topic.title}
Primary SEO keyword: ${topic.keyword}
Category: ${topic.category}
Angle: ${topic.angle}
${fixNotes ? `\nCRITICAL FIXES NEEDED FROM PREVIOUS ATTEMPT:\n${fixNotes}` : ""}

Return ONLY raw valid JSON (no markdown fences) with keys:
- "title": string (may wrap 1 short emphasis phrase in *asterisks*)
- "slug": lowercase hyphenated URL slug (max 60 chars)
- "excerpt": 1-2 sentences (max 190 chars)
- "seoTitle": 40-60 chars
- "seoDescription": 125-155 chars
- "focusKeyword": string
- "tags": array of 4-5 concise tags
- "content": HTML string`;

  const res = await ai.models.generateContent({ model, contents: prompt });
  const raw = (res.text || "").replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```$/i, "").trim();
  const parsed = JSON.parse(raw) as DraftJson;

  return {
    title: cleanDashes(stripEmojis(parsed.title || topic.title)),
    slug: slugify(parsed.slug || topic.title).slice(0, 60),
    excerpt: cleanDashes(stripEmojis(parsed.excerpt || "")),
    seoTitle: cleanDashes(stripEmojis(parsed.seoTitle || topic.title)).slice(0, 62),
    seoDescription: cleanDashes(stripEmojis(parsed.seoDescription || parsed.excerpt || "")).slice(0, 158),
    focusKeyword: cleanDashes(stripEmojis(parsed.focusKeyword || topic.keyword)),
    tags: Array.isArray(parsed.tags) ? parsed.tags.slice(0, 5).map((t) => cleanDashes(stripEmojis(String(t)))) : [topic.category],
    content: sanitizeArticleHtml(cleanDashes(stripEmojis(parsed.content || ""))),
  };
}

export async function runAutopilotCycle(opts: {
  force?: boolean;
  modeOverride?: "published" | "draft";
} = {}): Promise<{
  ok: boolean;
  skipped?: boolean;
  reason?: string;
  post?: { id: number; slug: string; title: string; status: string; words: number };
  error?: string;
}> {
  const settings = await getAutopilotSettings();
  const nowIso = new Date().toISOString();

  const recordRun = async (entry: AutopilotRunEntry, nextTopics?: AutopilotTopic[]) => {
    await saveAutopilotSettings({
      ...settings,
      topics: nextTopics ?? settings.topics,
      runs: [entry, ...settings.runs].slice(0, 30),
    });
  };

  if (!opts.force && !settings.enabled) {
    return { ok: true, skipped: true, reason: "Autopilot is paused." };
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const error = "GEMINI_API_KEY is not configured in environment variables.";
    await recordRun({ at: nowIso, status: "error", message: error });
    return { ok: false, error };
  }

  if (!opts.force) {
    const hours = await getHoursSinceLastPost();
    if (hours !== null && hours < settings.cadenceHours) {
      const reason = `Last post went live ${hours.toFixed(1)}h ago (waiting until ${settings.cadenceHours}h gap for alternate-day cadence).`;
      await recordRun({ at: nowIso, status: "skipped", message: reason });
      return { ok: true, skipped: true, reason };
    }
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const allPosts = await getAllPostsAdmin();
    const existingSlugs = new Set(allPosts.map((p) => p.slug));
    const existingTitles = new Set(allPosts.map((p) => plainTitle(p.title).toLowerCase()));

    const liveLinks = allPosts
      .filter((p) => p.status === "published" && !p.noindex)
      .slice(0, 6)
      .map((p) => ({ title: plainTitle(p.title), url: `/blog/${p.slug}` }));
    liveLinks.push({ title: "Genartml AI automation", url: "/genartml" });

    const { topic, createdTopic } = await pickOrCreateTopic(ai, settings, existingSlugs, existingTitles);

    let draft = await generatePostJson(ai, settings.model, topic, liveLinks);
    let issues = validateGeneratedPost(draft);
    if (issues.length > 0) {
      draft = await generatePostJson(ai, settings.model, topic, liveLinks, issues.join("; "));
      issues = validateGeneratedPost(draft);
    }

    const finalSlug = await uniqueSlug(draft.slug || topic.title);
    const targetStatus: "published" | "draft" = opts.modeOverride ?? settings.mode;
    const finalStatus: "published" | "draft" = issues.length > 0 && targetStatus === "published" ? "draft" : targetStatus;
    const words = countWords(draft.content);
    const readingMinutes = calcReadingMinutes(draft.content);

    const { data, error } = await supabaseAdmin
      .from("posts")
      .insert({
        slug: finalSlug,
        title: draft.title,
        excerpt: draft.excerpt,
        content: draft.content,
        category: topic.category,
        tags: draft.tags,
        cover_image: `/og/${finalSlug}`,
        status: finalStatus,
        featured: false,
        reading_minutes: readingMinutes,
        seo_title: draft.seoTitle,
        seo_description: draft.seoDescription,
        focus_keyword: draft.focusKeyword,
        canonical_url: null,
        noindex: false,
        published_at: nowIso,
        created_at: nowIso,
        updated_at: nowIso,
      })
      .select("id")
      .single();

    if (error) throw error;

    const updatedTopics = createdTopic
      ? [{ ...topic, usedAt: nowIso, postSlug: finalSlug }, ...settings.topics]
      : settings.topics.map((t) => (t.id === topic.id ? { ...t, usedAt: nowIso, postSlug: finalSlug } : t));

    const note =
      issues.length > 0
        ? `Saved as draft for review (${issues.join("; ")})`
        : finalStatus === "published"
          ? `Published live (${words} words) at /blog/${finalSlug}`
          : `Saved draft (${words} words) at /blog/${finalSlug}`;

    await recordRun(
      {
        at: nowIso,
        status: finalStatus,
        message: note,
        slug: finalSlug,
        title: plainTitle(draft.title),
      },
      updatedTopics,
    );

    if (finalStatus === "published") revalidateBlogPaths(finalSlug);

    return {
      ok: true,
      post: { id: Number(data.id), slug: finalSlug, title: plainTitle(draft.title), status: finalStatus, words },
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Autopilot generation failed";
    await recordRun({ at: nowIso, status: "error", message: msg });
    return { ok: false, error: msg };
  }
}
