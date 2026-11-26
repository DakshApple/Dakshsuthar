import sanitizeHtml from "sanitize-html";

const ALIGN_STYLE = {
  "text-align": [/^left$/, /^right$/, /^center$/, /^justify$/],
};

/** Sanitize rich-text HTML from the blog editor while keeping editorial formatting, safe text-align & images. */
export function sanitizeArticleHtml(dirty: string): string {
  return sanitizeHtml(dirty || "", {
    allowedTags: [
      "h2",
      "h3",
      "h4",
      "p",
      "br",
      "strong",
      "b",
      "em",
      "i",
      "u",
      "s",
      "code",
      "pre",
      "blockquote",
      "ul",
      "ol",
      "li",
      "a",
      "img",
      "hr",
      "figure",
      "figcaption",
      "span",
      "div",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel", "title"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      h2: ["id", "style"],
      h3: ["id", "style"],
      h4: ["id", "style"],
      p: ["style"],
      blockquote: ["style"],
      figcaption: ["style"],
      div: ["style"],
      code: ["class"],
      pre: ["class"],
      span: ["class"],
      th: ["colspan", "rowspan", "style"],
      td: ["colspan", "rowspan", "style"],
    },
    allowedStyles: {
      p: ALIGN_STYLE,
      h2: ALIGN_STYLE,
      h3: ALIGN_STYLE,
      h4: ALIGN_STYLE,
      blockquote: ALIGN_STYLE,
      figcaption: ALIGN_STYLE,
      div: ALIGN_STYLE,
      th: ALIGN_STYLE,
      td: ALIGN_STYLE,
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesByTag: {
      img: ["http", "https"],
    },
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href || "";
        const external = href.startsWith("http://") || href.startsWith("https://");
        return {
          tagName,
          attribs: {
            ...attribs,
            ...(external ? { rel: "noopener" } : {}),
          },
        };
      },
      img: (tagName, attribs) => ({
        tagName,
        attribs: {
          loading: "lazy",
          ...attribs,
        },
      }),
    },
  });
}
