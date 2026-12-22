import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { stripHtml } from "@/lib/content";
import { plainTitle } from "@/lib/posts";

const schema = z.object({
  title: z.string().min(1).max(240),
  content: z.string().optional().default(""),
  category: z.string().optional().default("Building"),
});

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Title is required for AI assist." }, { status: 400 });
    }

    const cleanTitle = plainTitle(parsed.data.title).trim();
    const bodyText = stripHtml(parsed.data.content).slice(0, 6000);
    const category = parsed.data.category;

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are an SEO & founder-brand editor for Daksh Suthar (founder of Genartml, Extuter, Evoluter in Ahmedabad).
Never mention Daksh's age. Never use hype words or emojis. Never use em-dashes in any generated text; write naturally with periods, commas, or colons.
Given this blog article, return ONLY valid JSON (no markdown fences) with keys:
- "seoTitle": punchy 45-62 char title for Google
- "seoDescription": compelling 125-155 char meta description
- "focusKeyword": 2-4 word search phrase
- "excerpt": 1-2 sentence editorial lede (max 220 chars)
- "tags": array of 4-5 concise topic tags
- "linkedinPost": crisp founder LinkedIn post (short paragraphs, no cringe hashtags)
- "xThread": 3-tweet X thread separated by "\n---\n"

Category: ${category}
Title: ${cleanTitle}
Body:
${bodyText}`;

        const res = await ai.models.generateContent({ model: "gemini-3.5-flash-lite", contents: prompt });
        const raw = (res.text || "").replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
        const json = JSON.parse(raw);
        return NextResponse.json({ ...json, fallback: false });
      } catch {
        // fall through to deterministic generator
      }
    }

    const sentences = bodyText.split(/(?<=[.!?])\s+/).filter(Boolean);
    const excerpt =
      sentences.slice(0, 2).join(" ").slice(0, 200) || `${cleanTitle}. Notes from building ${category.toLowerCase()} systems.`;
    const seoTitle = cleanTitle.length <= 62 ? cleanTitle : cleanTitle.slice(0, 59).trim() + "…";
    const seoDescription = excerpt.slice(0, 155);
    const stop = new Set(["the", "and", "for", "that", "with", "this", "from", "most", "why", "how", "what", "when", "your", "shouldnt"]);
    const kwWords = cleanTitle
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !stop.has(w));
    const focusKeyword = kwWords.slice(0, 2).join(" ") || category.toLowerCase();
    const tags = Array.from(new Set([category, ...kwWords.slice(0, 3).map((w) => w[0].toUpperCase() + w.slice(1)), "Founders"])).slice(0, 5);

    const linkedinPost = `${cleanTitle}\n\n${excerpt}\n\nWrote down the full breakdown on my blog. Curious where you agree or disagree.`;
    const xThread = `1/ ${cleanTitle}\n\n${excerpt}\n---\n2/ Most people overcomplicate this instead of focusing on workflow, distribution, and speed.\n---\n3/ Full post up on dakshsuthar.com/blog`;

    return NextResponse.json({
      seoTitle,
      seoDescription,
      focusKeyword,
      excerpt,
      tags,
      linkedinPost,
      xThread,
      fallback: true,
    });
  } catch {
    return NextResponse.json({ error: "AI assist failed" }, { status: 500 });
  }
}
