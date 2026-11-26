import type { NextConfig } from "next";

// Permanent 301 redirects from legacy HTML & previous /journal + /work routes
const legacy: Record<string, string> = {
  "/index.html": "/",
  "/about.html": "/about",
  "/now.html": "/now",
  "/book.html": "/book",
  "/ask.html": "/ask",
  "/contact.html": "/contact",
  "/work": "/products",
  "/work/index.html": "/products",
  "/work/extuter": "/extuter",
  "/work/extuter.html": "/extuter",
  "/work/genartml": "/genartml",
  "/work/genartml.html": "/genartml",
  "/work/evoluter": "/evoluter",
  "/work/evoluter.html": "/evoluter",
  "/journal": "/blog",
  "/journal/index.html": "/blog",
  "/rss.xml": "/blog/rss.xml",
};

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "**.public.blob.vercel-storage.com" },
    ],
  },
  async redirects() {
    return [
      ...Object.entries(legacy).map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/journal/:slug.html", destination: "/blog/:slug", permanent: true },
      { source: "/journal/:slug", destination: "/blog/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
