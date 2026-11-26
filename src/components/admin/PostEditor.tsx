"use client";

import ImageExt from "@tiptap/extension-image";
import LinkExt from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { calcReadingMinutes, countWords, markdownToHtml, scoreSeo, slugify } from "@/lib/content";
import { CATEGORIES, SITE } from "@/lib/site";

export type PostEditorInitial = {
  id?: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  status: "draft" | "scheduled" | "published";
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  canonicalUrl: string;
  noindex: boolean;
  publishedAt: string;
};

const EMPTY_INITIAL: PostEditorInitial = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  category: "Building",
  tags: [],
  coverImage: "",
  status: "draft",
  featured: false,
  seoTitle: "",
  seoDescription: "",
  focusKeyword: "",
  canonicalUrl: "",
  noindex: false,
  publishedAt: "",
};

function toLocalDatetimeInput(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off * 60_000);
  return local.toISOString().slice(0, 16);
}

type SavedLocalDraft = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  tagsText: string;
  coverImage: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  savedAt: number;
};

export function PostEditor({ initial }: { initial?: Partial<PostEditorInitial> }) {
  const router = useRouter();
  const seed: PostEditorInitial = { ...EMPTY_INITIAL, ...initial };
  const draftKey = `daksh_post_draft_${seed.id ?? "new"}`;

  const [postId, setPostId] = useState<number | undefined>(seed.id);
  const [title, setTitle] = useState(seed.title);
  const [slug, setSlug] = useState(seed.slug);
  const [slugTouched, setSlugTouched] = useState(Boolean(seed.slug));
  const [excerpt, setExcerpt] = useState(seed.excerpt);
  const [content, setContent] = useState(seed.content);
  const [htmlMode, setHtmlMode] = useState(false);
  const [category, setCategory] = useState(seed.category);
  const [tagsText, setTagsText] = useState(seed.tags.join(", "));
  const [coverImage, setCoverImage] = useState(seed.coverImage);
  const [status, setStatus] = useState<"draft" | "scheduled" | "published">(seed.status);
  const [featured, setFeatured] = useState(seed.featured);
  const [seoTitle, setSeoTitle] = useState(seed.seoTitle);
  const [seoDescription, setSeoDescription] = useState(seed.seoDescription);
  const [focusKeyword, setFocusKeyword] = useState(seed.focusKeyword);
  const [canonicalUrl, setCanonicalUrl] = useState(seed.canonicalUrl);
  const [noindex, setNoindex] = useState(seed.noindex);
  const [publishedAt, setPublishedAt] = useState(toLocalDatetimeInput(seed.publishedAt));

  const [dirty, setDirty] = useState(false);
  const [recoverable, setRecoverable] = useState<SavedLocalDraft | null>(null);
  const [coverDragOver, setCoverDragOver] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [socialDrafts, setSocialDrafts] = useState<{ linkedinPost?: string; xThread?: string } | null>(null);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const inlineFileRef = useRef<HTMLInputElement>(null);
  const coverFileRef = useRef<HTMLInputElement>(null);
  const mdFileRef = useRef<HTMLInputElement>(null);
  const saveRef = useRef<(overrideStatus?: "draft" | "scheduled" | "published") => Promise<void>>(async () => {});

  const uploadFile = useCallback(async (file: File): Promise<string | null> => {
    setUploading(true);
    setNotice(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setNotice({ type: "err", text: data.error || "Image upload failed" });
        return null;
      }
      return data.url as string;
    } catch {
      setNotice({ type: "err", text: "Network error while uploading image." });
      return null;
    } finally {
      setUploading(false);
    }
  }, []);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      LinkExt.configure({ openOnClick: false }),
      ImageExt.configure({ HTMLAttributes: { loading: "lazy" } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Start writing something honest… (drop or paste images anytime)" }),
    ],
    content: seed.content,
    onUpdate({ editor: ed }) {
      setContent(ed.getHTML());
      setDirty(true);
    },
    editorProps: {
      handleDrop(view, event) {
        const files = Array.from(event.dataTransfer?.files || []).filter((f) => f.type.startsWith("image/"));
        if (!files.length) return false;
        event.preventDefault();
        files.forEach(async (file) => {
          const url = await uploadFile(file);
          if (!url) return;
          const coords = view.posAtCoords({ left: event.clientX, top: event.clientY });
          const node = view.state.schema.nodes.image.create({ src: url, alt: file.name.replace(/\.[^.]+$/, "") });
          const tr = view.state.tr.insert(coords?.pos ?? view.state.selection.from, node);
          view.dispatch(tr);
        });
        return true;
      },
      handlePaste(view, event) {
        const files = Array.from(event.clipboardData?.files || []).filter((f) => f.type.startsWith("image/"));
        if (!files.length) return false;
        event.preventDefault();
        files.forEach(async (file) => {
          const url = await uploadFile(file);
          if (!url) return;
          const node = view.state.schema.nodes.image.create({ src: url, alt: "Pasted image" });
          const tr = view.state.tr.replaceSelectionWith(node);
          view.dispatch(tr);
        });
        return true;
      },
    },
  });

  // Check for recoverable local backup on mount
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const raw = localStorage.getItem(draftKey);
        if (!raw) return;
        const parsed = JSON.parse(raw) as SavedLocalDraft;
        if (parsed.title !== seed.title || parsed.content !== seed.content) {
          setRecoverable(parsed);
        }
      } catch {}
    }, 0);
    return () => clearTimeout(id);
  }, [draftKey, seed.title, seed.content]);

  // Persist unsaved edits locally every 1.2s
  useEffect(() => {
    if (!dirty) return;
    const t = setTimeout(() => {
      try {
        const snap: SavedLocalDraft = {
          title,
          slug,
          excerpt,
          content,
          category,
          tagsText,
          coverImage,
          seoTitle,
          seoDescription,
          focusKeyword,
          savedAt: Date.now(),
        };
        localStorage.setItem(draftKey, JSON.stringify(snap));
      } catch {}
    }, 1200);
    return () => clearTimeout(t);
  }, [dirty, draftKey, title, slug, excerpt, content, category, tagsText, coverImage, seoTitle, seoDescription, focusKeyword]);

  // Warn before closing tab with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const tags = useMemo(
    () =>
      Array.from(
        new Set(
          tagsText
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        ),
      ),
    [tagsText],
  );

  const seo = useMemo(
    () =>
      scoreSeo({
        title,
        slug: slug || slugify(title),
        excerpt,
        content,
        seoTitle,
        seoDescription,
        focusKeyword,
        coverImage,
        tags,
      }),
    [title, slug, excerpt, content, seoTitle, seoDescription, focusKeyword, coverImage, tags],
  );

  const words = useMemo(() => countWords(content), [content]);
  const readMins = useMemo(() => calcReadingMinutes(content), [content]);

  const onTitleChange = (val: string) => {
    setTitle(val);
    setDirty(true);
    if (!slugTouched) setSlug(slugify(val));
  };

  const handleInlineImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await uploadFile(file);
    if (url && editor) {
      const defaultAlt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      const alt = window.prompt("SEO image alt text:", defaultAlt) ?? defaultAlt;
      editor.chain().focus().setImage({ src: url, alt: alt.trim() || "Article image" }).run();
      setDirty(true);
    }
    e.target.value = "";
  };

  const handleCoverUpload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setNotice({ type: "err", text: "Please upload an image file (JPG, PNG, WebP, GIF, AVIF)." });
      return;
    }
    const url = await uploadFile(file);
    if (url) {
      setCoverImage(url);
      setDirty(true);
    }
  };

  const handleImportMarkdown = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const { meta, html } = markdownToHtml(text);
    if (meta.title) {
      setTitle(meta.title);
      if (!slugTouched) setSlug(meta.slug ? slugify(meta.slug) : slugify(meta.title));
    }
    if (meta.slug) {
      setSlug(slugify(meta.slug));
      setSlugTouched(true);
    }
    if (meta.excerpt) setExcerpt(meta.excerpt);
    if (meta.category && (CATEGORIES as readonly string[]).includes(meta.category)) setCategory(meta.category);
    if (meta.tags?.length) setTagsText(meta.tags.join(", "));
    if (meta.seoTitle) setSeoTitle(meta.seoTitle);
    if (meta.seoDescription) setSeoDescription(meta.seoDescription);
    if (meta.focusKeyword) setFocusKeyword(meta.focusKeyword);

    setContent(html);
    editor?.commands.setContent(html);
    setDirty(true);
    setNotice({ type: "ok", text: `Imported "${file.name}" into editor.` });
    e.target.value = "";
  };

  const save = async (overrideStatus?: "draft" | "scheduled" | "published") => {
    if (!title.trim()) {
      setNotice({ type: "err", text: "Title is required." });
      return;
    }
    const nextStatus = overrideStatus ?? status;
    if (nextStatus === "scheduled" && !publishedAt) {
      setNotice({ type: "err", text: "Pick a publish date & time before scheduling." });
      return;
    }

    setSaving(true);
    setNotice(null);
    try {
      const payload = {
        title: title.trim(),
        slug: (slug || slugify(title)).trim(),
        excerpt: excerpt.trim(),
        content,
        category,
        tags,
        coverImage: coverImage.trim() || null,
        status: nextStatus,
        featured,
        seoTitle: seoTitle.trim() || null,
        seoDescription: seoDescription.trim() || null,
        focusKeyword: focusKeyword.trim() || null,
        canonicalUrl: canonicalUrl.trim() || null,
        noindex,
        publishedAt: publishedAt ? new Date(publishedAt).toISOString() : null,
      };

      const url = postId ? `/api/admin/posts/${postId}` : "/api/admin/posts";
      const method = postId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice({ type: "err", text: data.error || "Failed to save post" });
        return;
      }

      const saved = data.post;
      setStatus(saved.status);
      setSlug(saved.slug);
      setSlugTouched(true);
      if (saved.publishedAt) setPublishedAt(toLocalDatetimeInput(saved.publishedAt));
      setDirty(false);
      setRecoverable(null);
      try {
        localStorage.removeItem(draftKey);
      } catch {}

      setNotice({
        type: "ok",
        text: saved.status === "published" ? `Published live at /blog/${saved.slug} (sitemap & RSS updated)` : "Saved successfully.",
      });

      if (!postId && saved.id) {
        setPostId(saved.id);
        router.replace(`/admin/posts/${saved.id}`);
      } else {
        router.refresh();
      }
    } catch {
      setNotice({ type: "err", text: "Network error while saving post." });
    } finally {
      setSaving(false);
    }
  };
  useEffect(() => {
    saveRef.current = save;
  });

  // ⌘S / Ctrl+S shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        saveRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const runAiAssist = async () => {
    if (!title.trim()) {
      setNotice({ type: "err", text: "Enter a title first so AI Assist can analyze the post." });
      return;
    }
    setAiLoading(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, category }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice({ type: "err", text: data.error || "AI assist failed" });
        return;
      }
      if (data.seoTitle) setSeoTitle(data.seoTitle);
      if (data.seoDescription) setSeoDescription(data.seoDescription);
      if (data.focusKeyword) setFocusKeyword(data.focusKeyword);
      if (data.excerpt && !excerpt.trim()) setExcerpt(data.excerpt);
      if (Array.isArray(data.tags) && data.tags.length && !tagsText.trim()) {
        setTagsText(data.tags.join(", "));
      }
      setDirty(true);
      setSocialDrafts({ linkedinPost: data.linkedinPost, xThread: data.xThread });
      setNotice({
        type: "ok",
        text: data.fallback
          ? "SEO fields & social drafts generated locally (add GEMINI_API_KEY in .env.local for Gemini)."
          : "AI SEO & social drafts generated with Gemini.",
      });
    } finally {
      setAiLoading(false);
    }
  };

  const restoreLocalDraft = () => {
    if (!recoverable) return;
    setTitle(recoverable.title);
    setSlug(recoverable.slug);
    setExcerpt(recoverable.excerpt);
    setContent(recoverable.content);
    editor?.commands.setContent(recoverable.content);
    setCategory(recoverable.category);
    setTagsText(recoverable.tagsText);
    setCoverImage(recoverable.coverImage);
    setSeoTitle(recoverable.seoTitle);
    setSeoDescription(recoverable.seoDescription);
    setFocusKeyword(recoverable.focusKeyword);
    setDirty(true);
    setRecoverable(null);
  };

  const effectiveTitle = (seoTitle || title || "Untitled essay").replace(/\*/g, "");
  const effectiveDesc = seoDescription || excerpt || "Read on dakshsuthar.com/blog";
  const effectiveSlug = slug || slugify(title) || "your-post-slug";

  return (
    <>
      <div className="adm-head">
        <div>
          <h1 className="adm-title">{postId ? "Edit Post" : "New Post"}</h1>
          <div className="adm-sub">
            {words} words · {readMins} min read · {status} {dirty ? "· unsaved changes" : "· saved"}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button type="button" className="adm-btn" onClick={() => mdFileRef.current?.click()}>
            Import .md
          </button>
          <input ref={mdFileRef} type="file" accept=".md,.markdown,.txt" style={{ display: "none" }} onChange={handleImportMarkdown} />
          <button type="button" className="adm-btn" onClick={runAiAssist} disabled={aiLoading}>
            {aiLoading ? "Generating…" : "✦ AI SEO & Social"}
          </button>
          {postId && status !== "published" && (
            <Link href={`/blog/${effectiveSlug}?preview=1`} target="_blank" className="adm-btn">
              Preview draft ↗
            </Link>
          )}
          {postId && status === "published" && (
            <Link href={`/blog/${effectiveSlug}`} target="_blank" className="adm-btn">
              View live ↗
            </Link>
          )}
          <button type="button" className="adm-btn" disabled={saving} onClick={() => save("draft")}>
            Save draft
          </button>
          <button type="button" className="adm-btn live" disabled={saving} onClick={() => save("published")}>
            {saving ? "Saving…" : status === "published" ? "Update live" : "Publish now →"}
          </button>
        </div>
      </div>

      {recoverable && (
        <div className="adm-card" style={{ marginBottom: 16, borderColor: "rgba(255, 209, 102, .45)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: 13, color: "#ffd166" }}>
            Unsaved local backup found from {new Date(recoverable.savedAt).toLocaleTimeString()}.
          </span>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className="adm-btn" style={{ padding: "6px 12px", fontSize: 12 }} onClick={restoreLocalDraft}>
              Restore backup
            </button>
            <button
              type="button"
              className="adm-btn"
              style={{ padding: "6px 12px", fontSize: 12 }}
              onClick={() => {
                setRecoverable(null);
                try {
                  localStorage.removeItem(draftKey);
                } catch {}
              }}
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {notice && (
        <div
          className="adm-card"
          style={{
            marginBottom: 20,
            borderColor: notice.type === "ok" ? "rgba(127, 231, 164, .45)" : "rgba(255, 123, 123, .45)",
            color: notice.type === "ok" ? "var(--live)" : "#ff7b7b",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <span>{notice.text}</span>
          {notice.type === "ok" && status === "published" && (
            <Link href={`/blog/${effectiveSlug}`} target="_blank" style={{ textDecoration: "underline", fontSize: 13 }}>
              Open /blog/{effectiveSlug} ↗
            </Link>
          )}
        </div>
      )}

      <div className="adm-editor-layout">
        {/* LEFT COLUMN: WRITING CANVAS */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label className="adm-label">
                Title <span style={{ color: "var(--ink-4)", textTransform: "none" }}>(wrap words in *asterisks* for italic serif)</span>
              </label>
              <input
                className="adm-input"
                style={{ fontFamily: "var(--serif)", fontSize: 28, padding: "12px 14px" }}
                placeholder="Why most AI startups *shouldn't* build AI models."
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
              />
            </div>

            <div className="adm-row-slug">
              <div>
                <label className="adm-label">URL Slug</label>
                <input
                  className="adm-input"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setDirty(true);
                    setSlug(slugify(e.target.value));
                  }}
                  placeholder="why-ai-startups-shouldnt-build-models"
                />
              </div>
              <div>
                <label className="adm-label">Category</label>
                <select
                  className="adm-select"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setDirty(true);
                  }}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="adm-label">Excerpt / Lede</label>
              <textarea
                className="adm-textarea"
                rows={2}
                placeholder="One or two crisp sentences shown under the title and on social previews."
                value={excerpt}
                onChange={(e) => {
                  setExcerpt(e.target.value);
                  setDirty(true);
                }}
              />
            </div>

            <div>
              <label className="adm-label">Tags (comma separated)</label>
              <input
                className="adm-input"
                placeholder="AI, Startups, Distribution, Genartml"
                value={tagsText}
                onChange={(e) => {
                  setTagsText(e.target.value);
                  setDirty(true);
                }}
              />
            </div>
          </div>

          {/* RICH EDITOR */}
          <div>
            <div className="tiptap-toolbar">
              <button type="button" className={editor?.isActive("heading", { level: 2 }) ? "is-active" : undefined} onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>
                H2
              </button>
              <button type="button" className={editor?.isActive("heading", { level: 3 }) ? "is-active" : undefined} onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}>
                H3
              </button>
              <button type="button" className={editor?.isActive("bold") ? "is-active" : undefined} onClick={() => editor?.chain().focus().toggleBold().run()}>
                Bold
              </button>
              <button type="button" className={editor?.isActive("italic") ? "is-active" : undefined} onClick={() => editor?.chain().focus().toggleItalic().run()}>
                Italic
              </button>
              <button type="button" className={editor?.isActive("blockquote") ? "is-active" : undefined} onClick={() => editor?.chain().focus().toggleBlockquote().run()}>
                Quote
              </button>
              <button type="button" className={editor?.isActive("bulletList") ? "is-active" : undefined} onClick={() => editor?.chain().focus().toggleBulletList().run()}>
                Bullets
              </button>
              <button type="button" className={editor?.isActive("orderedList") ? "is-active" : undefined} onClick={() => editor?.chain().focus().toggleOrderedList().run()}>
                Numbered
              </button>
              <button type="button" className={editor?.isActive("codeBlock") ? "is-active" : undefined} onClick={() => editor?.chain().focus().toggleCodeBlock().run()}>
                Code
              </button>
              <button type="button" onClick={() => editor?.chain().focus().setHorizontalRule().run()}>
                Line
              </button>

              <span className="tiptap-sep" />

              <button type="button" className={editor?.isActive({ textAlign: "left" }) ? "is-active" : undefined} onClick={() => editor?.chain().focus().setTextAlign("left").run()} title="Align left">
                L
              </button>
              <button type="button" className={editor?.isActive({ textAlign: "center" }) ? "is-active" : undefined} onClick={() => editor?.chain().focus().setTextAlign("center").run()} title="Align center">
                C
              </button>
              <button type="button" className={editor?.isActive({ textAlign: "right" }) ? "is-active" : undefined} onClick={() => editor?.chain().focus().setTextAlign("right").run()} title="Align right">
                R
              </button>

              <span className="tiptap-sep" />

              <button
                type="button"
                className={editor?.isActive("link") ? "is-active" : undefined}
                onClick={() => {
                  if (!editor) return;
                  if (editor.isActive("link")) {
                    editor.chain().focus().unsetLink().run();
                    return;
                  }
                  const url = window.prompt("Link URL (https://... or /blog/...):");
                  if (url) editor.chain().focus().setLink({ href: url }).run();
                }}
              >
                Link
              </button>
              <button type="button" onClick={() => inlineFileRef.current?.click()} disabled={uploading}>
                {uploading ? "Uploading…" : "+ Image"}
              </button>
              <button type="button" onClick={() => editor?.chain().focus().undo().run()} disabled={!editor?.can().undo()}>
                ↶
              </button>
              <button type="button" onClick={() => editor?.chain().focus().redo().run()} disabled={!editor?.can().redo()}>
                ↷
              </button>

              <button
                type="button"
                style={{ marginLeft: "auto" }}
                className={htmlMode ? "is-active" : undefined}
                onClick={() => {
                  if (htmlMode && editor) editor.commands.setContent(content);
                  setHtmlMode((v) => !v);
                }}
              >
                {htmlMode ? "Visual" : "HTML"}
              </button>
            </div>
            <input ref={inlineFileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleInlineImage} />

            {htmlMode ? (
              <textarea
                className="adm-textarea"
                style={{ borderRadius: "0 0 10px 10px", minHeight: 460, fontFamily: "var(--mono)", fontSize: 13 }}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  setDirty(true);
                }}
              />
            ) : (
              <div className="tiptap-surface">
                <EditorContent editor={editor} />
              </div>
            )}
          </div>

          {socialDrafts && (
            <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="adm-kpi-l" style={{ color: "var(--live)" }}>
                Generated Social Drafts (review &amp; copy)
              </div>
              {socialDrafts.linkedinPost && (
                <div>
                  <label className="adm-label">LinkedIn Draft</label>
                  <textarea className="adm-textarea" rows={5} value={socialDrafts.linkedinPost} readOnly />
                </div>
              )}
              {socialDrafts.xThread && (
                <div>
                  <label className="adm-label">X Thread Draft</label>
                  <textarea className="adm-textarea" rows={5} value={socialDrafts.xThread} readOnly />
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: PUBLISHING + DYNAMIC SEO INSPECTOR */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {/* PUBLISHING */}
          <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="adm-kpi-l">Publishing</div>
            <div>
              <label className="adm-label">Status</label>
              <select
                className="adm-select"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value as "draft" | "scheduled" | "published");
                  setDirty(true);
                }}
              >
                <option value="draft">Draft (hidden)</option>
                <option value="scheduled">Scheduled</option>
                <option value="published">Published (live)</option>
              </select>
            </div>
            <div>
              <label className="adm-label">Publish Date / Time {status === "scheduled" ? "(required)" : ""}</label>
              <input
                className="adm-input"
                type="datetime-local"
                value={publishedAt}
                onChange={(e) => {
                  setPublishedAt(e.target.value);
                  setDirty(true);
                }}
              />
            </div>
            <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "var(--ink-2)", cursor: "pointer" }}>
              <input
                type="checkbox"
                style={{ width: "auto" }}
                checked={featured}
                onChange={(e) => {
                  setFeatured(e.target.checked);
                  setDirty(true);
                }}
              />
              Featured post
            </label>
            {status === "scheduled" && (
              <button type="button" className="adm-btn primary" disabled={saving} onClick={() => save("scheduled")} style={{ justifyContent: "center" }}>
                {saving ? "Scheduling…" : "Confirm schedule →"}
              </button>
            )}
          </div>

          {/* COVER IMAGE */}
          <div
            className={`adm-card adm-dropzone${coverDragOver ? " over" : ""}`}
            style={{ display: "flex", flexDirection: "column", gap: 12 }}
            onDragOver={(e) => {
              e.preventDefault();
              setCoverDragOver(true);
            }}
            onDragLeave={() => setCoverDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setCoverDragOver(false);
              const f = e.dataTransfer.files?.[0];
              if (f) handleCoverUpload(f);
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="adm-kpi-l">Cover Image</span>
              <div style={{ display: "flex", gap: 6 }}>
                {coverImage && (
                  <button
                    type="button"
                    className="adm-btn danger"
                    style={{ padding: "5px 10px", fontSize: 11 }}
                    onClick={() => {
                      setCoverImage("");
                      setDirty(true);
                    }}
                  >
                    Clear
                  </button>
                )}
                <button type="button" className="adm-btn" style={{ padding: "5px 10px", fontSize: 11 }} onClick={() => coverFileRef.current?.click()} disabled={uploading}>
                  {uploading ? "…" : "Upload / Drop"}
                </button>
              </div>
              <input
                ref={coverFileRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleCoverUpload(f);
                  e.target.value = "";
                }}
              />
            </div>
            <input
              className="adm-input"
              placeholder="/uploads/... or https://... (auto OG card if blank)"
              value={coverImage}
              onChange={(e) => {
                setCoverImage(e.target.value);
                setDirty(true);
              }}
            />
            {coverImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={coverImage} alt="Cover preview" style={{ borderRadius: 8, border: "1px solid var(--line-2)", maxHeight: 160, objectFit: "cover" }} />
            ) : (
              <div style={{ fontSize: 12, color: "var(--ink-3)" }}>
                Drop an image here or leave empty to auto-generate a branded 1200×630 OG card.
              </div>
            )}
          </div>

          {/* SEO SCORE & FIELDS */}
          <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="adm-kpi-l">Dynamic SEO</span>
              <span style={{ fontFamily: "var(--mono)", fontSize: 14, color: seo.score >= 75 ? "var(--live)" : "var(--ink)" }}>
                {seo.score}/100
              </span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${seo.score}%` }} />
            </div>

            <div>
              <label className="adm-label">Focus Keyword</label>
              <input
                className="adm-input"
                placeholder="e.g. AI startups"
                value={focusKeyword}
                onChange={(e) => {
                  setFocusKeyword(e.target.value);
                  setDirty(true);
                }}
              />
            </div>

            <div>
              <label className="adm-label">SEO Title ({effectiveTitle.length}/65)</label>
              <input
                className="adm-input"
                placeholder="Defaults to article title"
                value={seoTitle}
                onChange={(e) => {
                  setSeoTitle(e.target.value);
                  setDirty(true);
                }}
              />
            </div>

            <div>
              <label className="adm-label">Meta Description ({effectiveDesc.length}/160)</label>
              <textarea
                className="adm-textarea"
                rows={3}
                placeholder="Defaults to excerpt"
                value={seoDescription}
                onChange={(e) => {
                  setSeoDescription(e.target.value);
                  setDirty(true);
                }}
              />
            </div>

            <div>
              <label className="adm-label">Canonical URL (optional)</label>
              <input
                className="adm-input"
                placeholder={`${SITE.url}/blog/${effectiveSlug}`}
                value={canonicalUrl}
                onChange={(e) => {
                  setCanonicalUrl(e.target.value);
                  setDirty(true);
                }}
              />
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "var(--ink-2)", cursor: "pointer" }}>
              <input
                type="checkbox"
                style={{ width: "auto" }}
                checked={noindex}
                onChange={(e) => {
                  setNoindex(e.target.checked);
                  setDirty(true);
                }}
              />
              Hide from search engines (noindex)
            </label>

            <div style={{ borderTop: "1px solid var(--line)", paddingTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
              {seo.checks.map((c) => (
                <div key={c.label} title={c.hint} style={{ display: "flex", gap: 8, fontSize: 12, color: c.pass ? "var(--ink-2)" : "var(--ink-3)" }}>
                  <span style={{ color: c.pass ? "var(--live)" : "#ffd166" }}>{c.pass ? "✓" : "○"}</span>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* LIVE GOOGLE & OG PREVIEWS */}
          <div className="adm-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="adm-kpi-l">Google Search Preview</div>
            <div className="serp-preview">
              <div className="serp-url">
                {SITE.url}/blog/{effectiveSlug}
              </div>
              <div className="serp-title">{effectiveTitle}</div>
              <div className="serp-desc">{effectiveDesc.slice(0, 160)}</div>
            </div>

            <div className="adm-kpi-l" style={{ marginTop: 6 }}>
              Social / LinkedIn Card Preview
            </div>
            {coverImage || (postId && status === "published") ? (
              <div style={{ borderRadius: 10, overflow: "hidden", border: "1px solid var(--line-2)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverImage || `/og/${effectiveSlug}`}
                  alt="OG social card"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            ) : (
              <div className="og-preview">
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--mono)", fontSize: 10, color: "var(--ink-3)", textTransform: "uppercase" }}>
                  <span>{category}</span>
                  <span>{readMins} min read</span>
                </div>
                <div style={{ fontFamily: "var(--serif)", fontSize: 22, lineHeight: 1.1 }}>{effectiveTitle}</div>
                <div style={{ fontSize: 12, color: "var(--ink-3)" }}>{effectiveDesc.slice(0, 110)}</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--ink-4)", borderTop: "1px solid var(--line)", paddingTop: 8 }}>
                  dakshsuthar.com/blog/{effectiveSlug}
                </div>
              </div>
            )}

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", paddingTop: 6 }}>
              <button
                type="button"
                className="adm-btn"
                style={{ padding: "5px 10px", fontSize: 11 }}
                onClick={async () => {
                  await navigator.clipboard.writeText(`${SITE.url}/blog/${effectiveSlug}`);
                  setCopiedUrl(true);
                  setTimeout(() => setCopiedUrl(false), 1800);
                }}
              >
                {copiedUrl ? "Copied URL ✓" : "Copy post URL"}
              </button>
              <Link href="/sitemap.xml" target="_blank" className="adm-btn" style={{ padding: "5px 10px", fontSize: 11 }}>
                Sitemap XML ↗
              </Link>
              <Link href="/blog/rss.xml" target="_blank" className="adm-btn" style={{ padding: "5px 10px", fontSize: 11 }}>
                RSS Feed ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
