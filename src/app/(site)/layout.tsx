import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CommandPalette, type CmdItem } from "@/components/site/CommandPalette";
import { SiteRuntime } from "@/components/site/SiteRuntime";
import { Tracker } from "@/components/site/Tracker";
import { JsonLd, personSchema, websiteSchema, organizationSchema } from "@/lib/seo";
import { getPublishedPosts, plainTitle } from "@/lib/posts";
import { getNowSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

async function latestPostItems(): Promise<CmdItem[]> {
  const list = await getPublishedPosts().catch(() => []);
  return list.slice(0, 5).map((p) => ({ href: `/blog/${p.slug}`, icon: "✎", name: plainTitle(p.title), sub: p.category }));
}

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [extra, now] = await Promise.all([latestPostItems(), getNowSettings()]);
  return (
    <>
      <JsonLd data={[personSchema(), websiteSchema(), organizationSchema()]} />
      <div className="grain" aria-hidden="true"></div>
      <Nav />
      <main id="main">{children}</main>
      <Footer />
      <CommandPalette extra={extra} statusLabel={now.statusLabel} statusNow={now.statusNow} />
      <SiteRuntime />
      <Tracker />
    </>
  );
}
