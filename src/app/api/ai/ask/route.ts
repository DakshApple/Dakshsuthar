import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { z } from "zod";
import { stripHtml } from "@/lib/content";
import { getPublishedPostsWithBody, plainTitle } from "@/lib/posts";

const schema = z.object({ question: z.string().min(2).max(600) });

const FOUNDER_FACTS = `
Name: Daksh Suthar, based in Ahmedabad, India.
Role: Founder of Genartml (https://genartml.com), an AI automation company in Ahmedabad with a team of 9 building voice AI agents, workflow automation, custom AI systems and websites for Indian businesses (solar, real estate, healthcare, hospitality, export, coaching, agritech).
Free Consultation: Genartml offers a free 30-minute AI consultation call (bookable at /book?topic=free-ai-consultation) to understand a business, map where AI speeds up operations and growth, and tell founders honestly where AI is not needed yet.
Main Goal: By Diwali 2027, Genartml is the company Ahmedabad thinks of first when a business needs software or AI built properly.
Products funded by Genartml's client work:
- Extuter (https://extuter.com): AI study companion for JEE and NEET aspirants, launched publicly on 3 October 2026 to make exam prep less boring and more active.
- Evoluter: AI-powered UPSC preparation platform, built by the same Genartml team, live for aspirants.
Story & Philosophy:
- Started randomly by tinkering and building software out of curiosity, discovered AI, and dropped out of college in 2025 to build full-time. (Never mention age.)
- Operating principles: Building beats talking. Speed matters. Distribution matters. Solve real operational problems cleanly. Use AI as a thinking partner to argue against your plans, not as a vending machine for answers.
- Contact: daksh@genartml.com or book a meeting at /book.
`.trim();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please enter a question." }, { status: 400 });
    }
    const question = parsed.data.question.trim();
    const posts = await getPublishedPostsWithBody();

    const words = question.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
    const rankedPosts = posts
      .map((p) => {
        const text = `${plainTitle(p.title)} ${p.excerpt} ${stripHtml(p.content)}`.toLowerCase();
        const hits = words.reduce((acc, w) => acc + (text.includes(w) ? 1 : 0), 0);
        return { p, hits };
      })
      .sort((a, b) => b.hits - a.hits);

    const topSources = rankedPosts
      .filter((r) => r.hits > 0)
      .slice(0, 3)
      .map((r) => ({ title: plainTitle(r.p.title), slug: r.p.slug }));

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const postContext = rankedPosts
          .slice(0, 5)
          .map(({ p }) => `### ${plainTitle(p.title)} (/blog/${p.slug})\n${p.excerpt}\n${stripHtml(p.content).slice(0, 1500)}`)
          .join("\n\n");

        const prompt = `You are answering on behalf of Daksh Suthar on his personal website. Be concise, direct, founder-to-founder, and honest with zero fluff, emojis, hype words, or corporate jargon. Never mention Daksh's age or any specific revenue figures. Never use em-dashes; use plain periods, commas, or colons. Ground your answer strictly in the facts and posts below. If something isn't covered (like exact private pricing), say so plainly and suggest booking a call (/book) or sending the question directly.\n\nFOUNDER CONTEXT:\n${FOUNDER_FACTS}\n\nBLOG POSTS:\n${postContext}\n\nVISITOR QUESTION:\n${question}`;

        const res = await ai.models.generateContent({ model: "gemini-3.5-flash-lite", contents: prompt });
        const answer = res.text?.trim();
        if (answer) {
          return NextResponse.json({ answer, sources: topSources, mode: "ai" });
        }
      } catch {
        // fall through to grounded knowledge response
      }
    }

    const ql = question.toLowerCase();
    let answer = "";
    if (ql.includes("client") || ql.includes("genartml") || ql.includes("price") || ql.includes("charge") || ql.includes("consult") || ql.includes("free")) {
      answer =
        "At Genartml, we offer a free 30-minute AI consultation call to understand how your business operates, show where AI can speed up your work and growth, and tell you plainly where AI does not make sense yet. Beyond that, our nine-person team in Ahmedabad builds voice AI agents, workflows, and custom AI systems end to end. Book your 30-minute slot at /book?topic=free-ai-consultation.";
    } else if (ql.includes("drop out") || ql.includes("college") || ql.includes("routine")) {
      answer =
        "I dropped out of college in 2025 because I had already started building seriously and needed all my hours back. It's not a badge, just a practical trade so I could work full-time on Genartml, Extuter, and Evoluter.";
    } else if (ql.includes("extuter") || ql.includes("evoluter") || ql.includes("jee") || ql.includes("upsc")) {
      answer =
        "Both Extuter and Evoluter are live. Extuter (https://extuter.com, launched 3 Oct 2026) is an AI study companion built to make JEE and NEET prep less boring and more active. Evoluter applies that active-study approach to UPSC preparation. Client work at Genartml funds both.";
    } else if (topSources.length > 0) {
      const lead = rankedPosts[0].p;
      answer = `${lead.excerpt}\n\nI wrote about this in "${plainTitle(lead.title)}". Check the linked post below, or send this question directly to me for a personal reply.`;
    } else {
      answer =
        "I run Genartml in Ahmedabad alongside Extuter and Evoluter, with a clear public goal for Diwali 2027. Switch to 'Send directly to Daksh' and I'll reply personally.";
    }

    return NextResponse.json({ answer, sources: topSources, mode: "knowledge" });
  } catch {
    return NextResponse.json({ error: "Unable to answer right now." }, { status: 500 });
  }
}
