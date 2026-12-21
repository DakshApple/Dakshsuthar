import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCodeCopyEnhancer, ArticleShareAndNewsletter, ReadingProgress } from "@/components/site/ArticleEnhancements";
import { RichTitle } from "@/components/site/RichTitle";
import { COVER_ALTS, countWords, extractBookItemsFromHtml, extractFaqsFromHtml, processArticleHtml } from "@/lib/content";
import { getAdminSession } from "@/lib/auth";
import {
  formatLongDate,
  formatMonthYear,
  getAdjacentPosts,
  getPostBySlug,
  getPostBySlugForPreview,
  getRelatedPosts,
  plainTitle,
} from "@/lib/posts";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import { JsonLd, articleGraphSchema } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
};

async function resolvePost(slug: string, preview?: string) {
  if (preview === "1") {
    const session = await getAdminSession();
    if (session) {
      const p = await getPostBySlugForPreview(slug);
      if (p) return { post: p, isPreview: true };
    }
  }
  const post = await getPostBySlug(slug);
  return { post, isPreview: false };
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const { post, isPreview } = await resolvePost(slug, sp.preview);
  if (!post) {
    return { title: "Not found", robots: { index: false, follow: false } };
  }

  const cleanTitle = plainTitle(post.title);
  const metaTitle = post.seoTitle?.trim() || cleanTitle;
  const description = post.seoDescription?.trim() || post.excerpt || SITE.description;
  const canonical = post.canonicalUrl?.trim() || `/blog/${post.slug}`;
  const ogImage = post.coverImage?.trim() || `/og/${post.slug}`;
  const ogAlt = COVER_ALTS[post.slug] || cleanTitle;
  const publishedTime = (post.publishedAt ?? post.createdAt).toISOString();
  const modifiedTime = post.updatedAt.toISOString();

  return {
    title: { absolute: metaTitle },
    description,
    keywords: post.tags.length ? post.tags : undefined,
    alternates: { canonical },
    ...(post.noindex || isPreview ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: metaTitle,
      description,
      siteName: SITE.name,
      locale: SITE.locale,
      publishedTime,
      modifiedTime,
      authors: [SITE.name],
      section: post.category,
      tags: post.tags,
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description,
      creator: SITE.twitterHandle,
      images: [{ url: ogImage, alt: ogAlt }],
    },
  };
}

export default async function BlogArticlePage({ params, searchParams }: Props) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const { post, isPreview } = await resolvePost(slug, sp.preview);
  if (!post) notFound();

  const cleanHtml = sanitizeArticleHtml(post.content);
  const { html, toc } = processArticleHtml(cleanHtml);
  const h2Toc = toc.filter((t) => t.level === 2);
  const wordCount = countWords(cleanHtml);
  const cleanPostTitle = plainTitle(post.title);
  const seoDesc = post.seoDescription?.trim() || post.excerpt || cleanPostTitle;
  const ogAbs = post.coverImage?.trim()
    ? post.coverImage.startsWith("http")
      ? post.coverImage
      : absoluteUrl(post.coverImage)
    : absoluteUrl(`/og/${post.slug}`);
  const coverAlt = COVER_ALTS[post.slug] || cleanPostTitle;

  const faqs = extractFaqsFromHtml(cleanHtml);
  const books = post.slug === "books-for-founders" ? extractBookItemsFromHtml(cleanHtml) : [];
  const keywords = [post.focusKeyword, ...post.tags].filter((v): v is string => Boolean(v && v.trim()));

  const pubDate = post.publishedAt ?? post.createdAt;
  const showUpdated = post.updatedAt.getTime() - pubDate.getTime() > 24 * 60 * 60 * 1000;

  const [{ prev, next }, related] = await Promise.all([getAdjacentPosts(post.slug), getRelatedPosts(post, 3)]);

  const webpCover =
    post.coverImage && post.coverImage.startsWith("/images/blog/") && post.coverImage.endsWith(".png")
      ? post.coverImage.replace(/\.png$/, ".webp")
      : null;

  return (
    <>
      <ReadingProgress />
      <ArticleCodeCopyEnhancer />
      <JsonLd
        data={articleGraphSchema({
          headline: cleanPostTitle,
          displayTitle: cleanPostTitle,
          description: seoDesc,
          slug: post.slug,
          image: ogAbs,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          category: post.category,
          keywords,
          wordCount,
          faqs,
          books,
        })}
      />

      <article className="article" id="top">
        {isPreview && (
          <div className="preview-banner">
            {post.status.toUpperCase()} PREVIEW (VISIBLE ONLY TO ADMIN) ·{" "}
            <Link href={`/admin/posts/${post.id}`} style={{ textDecoration: "underline" }}>
              Back to editor
            </Link>
          </div>
        )}

        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">›</span>
          <Link href="/blog">Blog</Link>
          <span aria-hidden="true">›</span>
          <span className="breadcrumbs__current" aria-current="page">
            {cleanPostTitle}
          </span>
        </nav>

        <div className="article__kicker">
          <span className="article__cat">{post.category}</span>
          <span>{post.readingMinutes} min read</span>
          {showUpdated ? <span>Updated {formatLongDate(post.updatedAt)}</span> : null}
        </div>

        <h1 className="article__title">
          <RichTitle text={post.title} />
        </h1>

        {post.excerpt ? <p className="article__lede">{post.excerpt}</p> : null}

        <div className="article__byline">
          <Link href="/about" className="article__author">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/daksh-headshot.jpg"
              alt={SITE.name}
              width={36}
              height={36}
              className="article__author-avatar"
              style={{ objectPosition: "center 20%" }}
            />
            <span className="article__author-text">
              <strong>{SITE.name}</strong>
              <span>Founder, Genartml · Ahmedabad</span>
            </span>
          </Link>
          <div className="article__dates">
            <span>Published {formatLongDate(pubDate)}</span>
            {showUpdated ? <span>Updated {formatLongDate(post.updatedAt)}</span> : null}
          </div>
        </div>

        {post.coverImage ? (
          <div className="article__cover">
            <picture>
              {webpCover ? <source srcSet={webpCover} type="image/webp" /> : null}
              <img src={post.coverImage} alt={coverAlt} width={1200} height={630} fetchPriority="high" />
            </picture>
          </div>
        ) : null}

        {h2Toc.length >= 2 && (
          <nav className="article__toc" aria-label="Table of contents">
            <div className="article__toc-label">In this post</div>
            <div className="article__toc-grid">
              {toc.map((item, idx) => {
                const h2Index =
                  item.level === 2
                    ? toc.slice(0, idx + 1).filter((t) => t.level === 2).length
                    : null;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={item.level === 3 ? "sub" : "top"}
                  >
                    {h2Index !== null ? (
                      <span className="article__toc-num">{String(h2Index).padStart(2, "0")}</span>
                    ) : null}
                    <span>{item.text}</span>
                  </a>
                );
              })}
            </div>
          </nav>
        )}

        <div className="article__body" dangerouslySetInnerHTML={{ __html: html }} />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/signature-light.png" alt="Daksh Suthar signature" width={140} height={54} loading="lazy" className="article__sig" />

        {post.tags.length > 0 && (
          <div className="article__tags">
            {post.tags.map((tag) => (
              <span key={tag} className="article__tag">
                #{tag}
              </span>
            ))}
          </div>
        )}

        <ArticleShareAndNewsletter title={cleanPostTitle} url={absoluteUrl(`/blog/${post.slug}`)} />

        {(prev || next) && (
          <nav className="article__adj" aria-label="Post navigation">
            {prev ? (
              <Link href={`/blog/${prev.slug}`} className="article__adj-card">
                <span className="article__adj-label">← Previous post</span>
                <span className="article__adj-title">{plainTitle(prev.title)}</span>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link href={`/blog/${next.slug}`} className="article__adj-card article__adj-card--next">
                <span className="article__adj-label">Next post →</span>
                <span className="article__adj-title">{plainTitle(next.title)}</span>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        )}

        <div className="article__end">
          <span>
            Written in Ahmedabad · {formatMonthYear(pubDate)}
          </span>
          <Link href="/blog" style={{ color: "var(--ink-3)" }}>
            ← All posts
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <section className="article-related">
          <div className="home-shell">
            <div className="m-section__head">
              <span className="m-section__label">Related posts</span>
              <Link href="/blog" className="m-section__more">
                All posts →
              </Link>
            </div>
            <div className="blog-grid blog-grid--related">
              {related.map((r) => {
                const rCover = r.coverImage || `/og/${r.slug}`;
                const rAlt = COVER_ALTS[r.slug] || plainTitle(r.title);
                return (
                  <Link key={r.id} href={`/blog/${r.slug}`} className="blog-card">
                    <div className="blog-card__thumb">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={rCover} alt={rAlt} width={1200} height={630} loading="lazy" />
                    </div>
                    <div className="blog-card__body">
                      <div className="blog-card__meta">
                        <span className="journal__cat">{r.category}</span>
                        <span>{formatLongDate(r.publishedAt ?? r.createdAt)}</span>
                        <span>{r.readingMinutes} min</span>
                      </div>
                      <h3 className="blog-card__title">
                        <RichTitle text={r.title} />
                      </h3>
                      {r.excerpt ? <p className="blog-card__excerpt">{r.excerpt}</p> : null}
                      <span className="blog-card__read">
                        Read note <span className="arrow">→</span>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
