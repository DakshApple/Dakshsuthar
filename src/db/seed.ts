import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";

try {
  process.loadEnvFile(".env.local");
} catch {}

const client = createClient({
  url: process.env.DATABASE_URL || "file:./data/local.db",
  authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
});
const db = drizzle(client, { schema });

const FIRST_POST_HTML = `
<p>Since I started Genartml, I've probably heard the same pitch fifty times: <em>&ldquo;We're building our own AI model, fine-tuned on our proprietary data, for [very specific vertical].&rdquo;</em> Every time, the founder says it with the same tone: half pride, half fear that someone else will do it first.</p>

<p>Nine times out of ten, I want to grab them by the shoulders and say: <strong>don't</strong>.</p>

<h2>What people mean when they say &ldquo;build a model&rdquo;</h2>

<p>Usually they mean one of three very different things, and they're using the same word for all of them:</p>

<ol>
  <li>Training a foundation model from scratch. (Extremely expensive. Do not attempt.)</li>
  <li>Fine-tuning an existing open-source model on custom data.</li>
  <li>Doing serious prompt engineering + retrieval on top of GPT / Claude / Gemini.</li>
</ol>

<p>Only the third one is actually a startup-friendly move in 2026. And even calling it &ldquo;building a model&rdquo; is a stretch; it's building a <em>system</em> that uses a model.</p>

<h2>The trap</h2>

<p>Here's what happens to teams that go all-in on option 1 or 2 without needing to:</p>

<p>They spend eight months and a lot of money getting their model to be <em>almost</em> as good as GPT-4 was two years ago. Meanwhile the frontier lab just released a new model that's better than both, for cheaper API pricing than their own compute costs.</p>

<p>The team's competitive advantage evaporated overnight, and now they have a large training bill, a small team of ML engineers who feel demoralized, and no product.</p>

<blockquote>
  The frontier labs are running at a speed that no vertical startup can match. If your moat is &ldquo;our model is slightly better than the general one&rdquo;, you don't have a moat. You have a lease.
</blockquote>

<h2>What actually works</h2>

<p>The AI companies that win, the ones I watch closely, do something less glamorous. They:</p>

<p><strong>1. Own a very specific workflow.</strong> Not &ldquo;AI for lawyers&rdquo;. <em>&ldquo;AI that drafts the specific NDA revision comment your senior partner would write, in your firm's voice, in 90 seconds.&rdquo;</em> That's a workflow. That's defensible.</p>

<p><strong>2. Own the last mile.</strong> Integrations. UI. Trust. Compliance. The unglamorous stuff that GPT can't build for you because it doesn't know your customer.</p>

<p><strong>3. Own the data loop.</strong> Every time a user corrects the output, you learn. Over a year, your prompts + your retrieval + your workflow are 50% better because you've watched 10,000 users work with the tool. The frontier model helped, but the compounding is yours.</p>

<p><strong>4. Own the audience.</strong> If you're the trusted name in your niche, the switching cost isn't the tech; it's the relationship, the workflow, the integration debt.</p>

<h2>What we're doing at Genartml</h2>

<p>Every product we ship uses off-the-shelf frontier models. We don't train anything from scratch. What we do is spend obscene amounts of time on <strong>the workflow around the model</strong>: the retrieval, the prompt strategy, the fallback behavior, the UI, the handoff to humans when the model isn't confident.</p>

<p>That work compounds. The frontier model changes underneath us every six months, and we mostly just get better for free.</p>

<p>Same with Extuter. The AI companion isn't &ldquo;our custom model&rdquo;. It's a very carefully engineered system that uses Claude and GPT for different tasks, with retrieval over the JEE/NEET syllabus, with a mistake-memory layer that's ours, with a UX built for 2 AM study sessions. That's the real product.</p>

<h2>When you actually should build a model</h2>

<p>There are cases. If you're:</p>

<ul>
  <li>Working with data the frontier labs will never see (regulated healthcare, defense, physical robotics)</li>
  <li>Optimizing for latency or cost in a way that requires local inference at extreme scale</li>
  <li>Building for a language or domain the general models are genuinely bad at</li>
</ul>

<p>…then yes. Fine-tune. Sometimes even train.</p>

<p>But if you're building for the general knowledge worker, the general SMB, or the general consumer, you're competing with the labs. And they're better at building models than you are, by a factor no runway can fix.</p>

<h2>The one-line version</h2>

<p><strong>Use their models. Build your moat somewhere else.</strong></p>

<p>Most founders resist this because it feels less impressive. &ldquo;We use GPT with clever prompting&rdquo; doesn't sound like a startup. Fine, don't say it in your pitch deck. But build it that way anyway, and be here to laugh about it in three years.</p>
`.trim();

const DEFAULT_NOW = {
  updatedLabel: "Nov 2026",
  statusLabel: "Building",
  statusNow: "Diwali 2027 goal",
  building: [
    { task: "Be the best AI & software company in Ahmedabad by *Diwali 2027*.", meta: "North Star" },
    { task: "Growing *Extuter* and *Evoluter* right after launch with students daily.", meta: "Live now" },
    { task: "Scaling Genartml with client teams across voice agents and workflows.", meta: "Ongoing" },
    { task: "Writing more long-form pieces for this journal.", meta: "Weekends" },
  ],
  consuming: [
    { task: "Reading *Zero to One* by Peter Thiel", meta: "Re-read" },
    { task: "Watching *How to Start a Startup* by Sam Altman, Stanford CS183B", meta: "One lecture / week" },
    { task: "Listening to *Acquired* with Ben Gilbert & David Rosenthal", meta: "While walking" },
    { task: "Thinking about how distribution engines get built in India", meta: "Notebook" },
  ],
};

const DEFAULT_PRODUCTS = [
  {
    num: "01",
    slug: "genartml",
    name: "Genartml",
    desc: "AI automation company in Ahmedabad. We find what should be automated, build voice AI and workflows, deploy them, and train your team.",
    statusLabel: "Taking clients",
    statusType: "live",
  },
  {
    num: "02",
    slug: "extuter",
    name: "Extuter",
    desc: "AI study companion for JEE and NEET aspirants designed to make studying active and less boring.",
    highlight: "Live since 3 Oct 2026.",
    statusLabel: "Live",
    statusType: "live",
  },
  {
    num: "03",
    slug: "evoluter",
    name: "Evoluter",
    desc: "AI-powered UPSC preparation platform built around active study, evaluation, and steady daily progress.",
    statusLabel: "Live",
    statusType: "live",
  },
];

async function seed() {
  await db
    .insert(schema.posts)
    .values({
      slug: "why-ai-startups-shouldnt-build-models",
      title: "Why most AI startups *shouldn't* build AI models.",
      excerpt:
        "Everyone wants to be OpenAI. Almost nobody should be. Here's the unsexy path to building an AI company that actually survives its second year.",
      content: FIRST_POST_HTML,
      category: "Building",
      tags: ["AI", "Startups", "Product", "Genartml"],
      status: "published",
      featured: true,
      readingMinutes: 6,
      seoTitle: "Why most AI startups shouldn't build AI models",
      seoDescription:
        "Everyone wants to be OpenAI. Almost nobody should be. The unsexy path to building an AI company that actually survives.",
      focusKeyword: "AI startups",
      noindex: false,
      publishedAt: new Date("2026-08-12T09:00:00+05:30"),
      createdAt: new Date("2026-08-12T09:00:00+05:30"),
      updatedAt: new Date("2026-08-12T09:00:00+05:30"),
    })
    .onConflictDoNothing({ target: schema.posts.slug });

  await db
    .insert(schema.settings)
    .values({ key: "now", value: DEFAULT_NOW, updatedAt: new Date() })
    .onConflictDoNothing({ target: schema.settings.key });

  await db
    .insert(schema.settings)
    .values({ key: "products", value: DEFAULT_PRODUCTS, updatedAt: new Date() })
    .onConflictDoNothing({ target: schema.settings.key });

  console.log("Seed complete.");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  });
