// Single source of truth for site-wide constants.
// Edit here once: nav, footer, command palette, SEO and JSON-LD all read from this.

export const SITE = {
  name: "Daksh Suthar",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://dakshsuthar.com").replace(/\/$/, ""),
  extuterUrl: "https://extuter.com",
  title: "Daksh Suthar | Founder, Builder, Thinker",
  tagline: "I build things that shouldn't exist yet.",
  description:
    "Daksh Suthar is the founder of Genartml, an AI automation company in Ahmedabad. Building AI voice agents, workflow automation, Extuter, and Evoluter.",
  email: "daksh@genartml.com",
  location: "Ahmedabad, India",
  locale: "en_IN",
  twitterHandle: "@dakshsuthar",
  jobTitle: "Founder",
  company: { name: "Genartml", url: "https://genartml.com" },
  socials: {
    linkedin: "https://linkedin.com/in/daksh-suthar",
    instagram: "https://instagram.com/daksh.suthar",
    x: "https://x.com/dakshsuthar",
    youtube: "https://youtube.com/@dakshsuthar",
  },
  status: { label: "Building", now: "Diwali 2027 goal" },
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "653ea76b-fbc1-4ebb-a13b-58712e49ccd9",
  calLink: "daksh-suthar-9u1moo/founder-chat",
} as const;

export const NAV = [
  { href: "/products", label: "Products" },
  { href: "/blog", label: "Blog" },
  { href: "/ai-business-ideas-2027", label: "2027 Ideas" },
  { href: "/about", label: "About" },
] as const;

export const CMD_ITEMS = [
  { href: "/", icon: "H", name: "Home", sub: "Top" },
  { href: "/book?topic=free-ai-consultation", icon: "✦", name: "Free 30-min AI consultation", sub: "Genartml" },
  { href: "/products", icon: "P", name: "Products (all ventures)", sub: "01" },
  { href: "/genartml", icon: "G", name: "Genartml (AI automation)", sub: "Live" },
  { href: "/extuter", icon: "E", name: "Extuter (JEE & NEET AI)", sub: "Live" },
  { href: "/evoluter", icon: "V", name: "Evoluter (UPSC prep)", sub: "Live" },
  { href: "/about", icon: "A", name: "About Daksh", sub: "02" },
  { href: "/now", icon: "N", name: "Right now", sub: "Live" },
  { href: "/blog", icon: "B", name: "Blog", sub: "Notes & essays" },
  { href: "/ai-business-ideas-2027", icon: "10", name: "Top 10 AI business ideas (2027)", sub: "Playbook" },
  { href: "/book", icon: "C", name: "Book a meeting", sub: "Calendar" },
  { href: "/ask", icon: "?", name: "Ask Daksh", sub: "Anything" },
  { href: "/contact", icon: "M", name: "Contact / Speaking", sub: "Direct" },
  { href: "mailto:daksh@genartml.com", icon: "@", name: "Email Daksh", sub: "Mail" },
] as const;

export const CATEGORIES = [
  "Founder Notes",
  "AI Industry",
  "Building Extuter",
  "AI for Founders",
  "Reading List",
  "Building",
  "Lessons",
] as const;

export function absoluteUrl(path = "/") {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
