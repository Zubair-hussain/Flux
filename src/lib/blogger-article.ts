// Full blog articles read from Blogger and shown on this website at
// /blog/<slug>. Kept in memory for five minutes, so new posts appear without a
// redeploy.
//
// A Blogger post can carry site-only versions in hidden HTML comments:
//
//   <!-- PORTFOLIO-CONTENT:en
//   TITLE: Visible H1
//   SEO_TITLE: ...        OG_TITLE: ...        TWITTER_TITLE: ...
//   SLUG: url-slug
//   EXCERPT: ...          SEO_DESCRIPTION: ... OG_DESCRIPTION: ...
//   TWITTER_DESCRIPTION: ...
//   SEO_KEYWORDS: a, b    TAGS: A, B           IMAGE: https://...
//   ---
//   <article>...</article>
//   END PORTFOLIO-CONTENT -->
//
// One block per language (en, ur, es, hi, ru, de). Each block becomes its own
// page, and the pages of one post are linked to each other with hreflang.
// A post without blocks is shown as written on Blogger.
export type BloggerArticle = {
  slug: string;
  lang: string;
  title: string;
  seoTitle: string;
  ogTitle: string;
  twitterTitle: string;
  html: string;
  excerpt: string;
  description: string;
  ogDescription: string;
  twitterDescription: string;
  keywords: string[];
  tags: string[];
  published?: string;
  updated?: string;
  image?: string;
  /** Every language version of the same post, this one included. */
  translations: { lang: string; slug: string; title: string }[];
};

export const languages: Record<string, { name: string; dir: "ltr" | "rtl" }> = {
  en: { name: "English", dir: "ltr" },
  ur: { name: "اردو", dir: "rtl" },
  es: { name: "Español", dir: "ltr" },
  hi: { name: "हिन्दी", dir: "ltr" },
  ru: { name: "Русский", dir: "ltr" },
  de: { name: "Deutsch", dir: "ltr" },
};

const keepFor = 300_000;
const state = globalThis as typeof globalThis & {
  fluxBloggerArticles?: { id: string; at: number; items: BloggerArticle[] };
};

export function clearBloggerArticles() {
  state.fluxBloggerArticles = undefined;
}

/** "https://x.blogspot.com/2026/11/my-post.html" becomes "my-post". */
export function postSlug(url: string) {
  try {
    const last = new URL(url).pathname.split("/").filter(Boolean).pop() || "";
    return last.replace(/\.html?$/i, "").toLowerCase();
  } catch {
    return "";
  }
}

/**
 * The article body comes from our own Blogger account, but it is still cleaned
 * before being shown: scripts, frames, embedded objects, style blocks, inline
 * event handlers and javascript: links are removed. Inline SVG, images and
 * inline styling stay.
 */
export function cleanHtml(html: string) {
  return html
    .replace(
      /<(script|iframe|object|embed|style|link|meta|base|form)\b[\s\S]*?(<\/\1\s*>|$)/gi,
      "",
    )
    .replace(/<(script|iframe|object|embed|link|meta|base)\b[^>]*>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(
      /\s(href|src|xlink:href|action|formaction)\s*=\s*("\s*(?:javascript|data):[^"]*"|'\s*(?:javascript|data):[^']*')/gi,
      "",
    );
}

const attribute = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/**
 * Blogger inserts pictures with alt="" and leaves an empty <img> behind when an
 * inline data: picture is cleaned away. Empty images are dropped, and an image
 * without a description gets the article title, so search engines and screen
 * readers know what it belongs to.
 */
export function describeImages(html: string, title: string) {
  return html.replace(/<img\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi, (tag) => {
    if (!/\ssrc\s*=/i.test(tag)) return "";
    if (
      /\salt\s*=\s*("[^"]*[^"\s][^"]*"|'[^']*[^'\s][^']*'|[^\s"'>]+)/i.test(tag)
    )
      return tag;
    return tag
      .replace(/\salt(\s*=\s*("[^"]*"|'[^']*'))?(?=[\s/>])/i, "")
      .replace(/^<img/i, () => `<img alt="${attribute(title)}"`);
  });
}

/** Blogger links a small copy (/s600/); social cards need at least 1200px. */
export function largeImage(url?: string) {
  return url?.replace(
    /^(https:\/\/(?:blogger|lh\d)\.googleusercontent\.com\/.*)\/[swh]\d+[^/]*\/([^/]+)$/,
    "$1/s1200/$2",
  );
}

const plain = (html: string) =>
  html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();

function summarise(html: string, max = 155) {
  const text = plain(html);
  if (text.length <= max) return text;
  return text.slice(0, max - 3).replace(/\s+\S*$/, "") + "...";
}

const date = (value: unknown) =>
  typeof value === "string" && !Number.isNaN(Date.parse(value))
    ? value
    : undefined;

const list = (value?: string) =>
  (value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const httpsUrl = (value?: string) => {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : undefined;
  } catch {
    return undefined;
  }
};

const validSlug = (value?: string) =>
  value && /^[a-z0-9][a-z0-9-]{0,120}$/.test(value) ? value : "";

type Block = { lang: string; fields: Record<string, string>; body: string };

/** Reads the hidden PORTFOLIO-CONTENT blocks of one Blogger post. */
export function contentBlocks(html: string): Block[] {
  const blocks: Block[] = [];
  const pattern =
    /<!--\s*PORTFOLIO-CONTENT:([a-z]{2})\s*\r?\n([\s\S]*?)\r?\n\s*---\s*\r?\n([\s\S]*?)END PORTFOLIO-CONTENT\s*-->/g;
  for (const match of html.matchAll(pattern)) {
    const lang = match[1];
    if (!languages[lang]) continue;
    const fields: Record<string, string> = {};
    for (const line of match[2].split(/\r?\n/)) {
      const field = /^\s*([A-Z_]+)\s*:\s*(.*?)\s*$/.exec(line);
      if (field) fields[field[1]] = field[2];
    }
    blocks.push({ lang, fields, body: match[3].trim() });
  }
  return blocks;
}

type RawPost = {
  title: string;
  url: string;
  content: string;
  published?: string;
  updated?: string;
  labels: string[];
  image?: string;
};

/** Turns one Blogger post into its page(s), applying every field fallback. */
export function articlesFromPost(post: RawPost): BloggerArticle[] {
  const base = postSlug(post.url);
  const blocks = contentBlocks(post.content);
  const sources = blocks.length
    ? blocks
    : [
        {
          lang: "en",
          fields: {} as Record<string, string>,
          body: post.content,
        },
      ];
  const seen = new Set<string>();
  const items = sources.flatMap((block, index): BloggerArticle[] => {
    const f = block.fields;
    const slug =
      validSlug(f.SLUG) ||
      validSlug(index === 0 ? base : `${base}-${block.lang}`);
    if (!slug || seen.has(slug)) return [];
    seen.add(slug);
    // Titles: TITLE → Blogger title; SEO → TITLE; OG → SEO; X → OG.
    const title = f.TITLE || post.title;
    const html = describeImages(cleanHtml(block.body), title);
    const seoTitle = f.SEO_TITLE || title;
    const ogTitle = f.OG_TITLE || seoTitle;
    const twitterTitle = f.TWITTER_TITLE || ogTitle;
    // Descriptions: SEO → opening text; EXCERPT → SEO; OG → SEO; X → OG.
    const description = f.SEO_DESCRIPTION || summarise(html);
    const excerpt = f.EXCERPT || description;
    const ogDescription = f.OG_DESCRIPTION || description;
    const twitterDescription = f.TWITTER_DESCRIPTION || ogDescription;
    const image = largeImage(httpsUrl(f.IMAGE) || post.image);
    return [
      {
        slug,
        lang: block.lang,
        title,
        seoTitle,
        ogTitle,
        twitterTitle,
        html,
        excerpt,
        description,
        ogDescription,
        twitterDescription,
        keywords: list(f.SEO_KEYWORDS),
        tags: f.TAGS ? list(f.TAGS) : post.labels,
        ...(post.published ? { published: post.published } : {}),
        ...(post.updated ? { updated: post.updated } : {}),
        ...(image ? { image } : {}),
        translations: [],
      },
    ];
  });
  const translations = items.map(({ lang, slug, title }) => ({
    lang,
    slug,
    title,
  }));
  return items.map((item) => ({ ...item, translations }));
}

type ApiPost = {
  title?: unknown;
  url?: unknown;
  content?: unknown;
  published?: unknown;
  updated?: unknown;
  labels?: unknown;
  images?: { url?: unknown }[];
};

function rawFromApi(post: ApiPost): RawPost | null {
  if (typeof post.title !== "string" || typeof post.url !== "string")
    return null;
  const first = post.images?.find(
    (image) =>
      typeof image.url === "string" && image.url.startsWith("https://"),
  )?.url;
  return {
    title: post.title,
    url: post.url,
    content: typeof post.content === "string" ? post.content : "",
    published: date(post.published),
    updated: date(post.updated),
    labels: Array.isArray(post.labels)
      ? post.labels.filter((l): l is string => typeof l === "string")
      : [],
    image: typeof first === "string" ? first : undefined,
  };
}

type FeedEntry = {
  title?: { $t?: unknown };
  content?: { $t?: unknown };
  published?: { $t?: unknown };
  updated?: { $t?: unknown };
  category?: { term?: unknown }[];
  link?: { rel?: unknown; href?: unknown }[];
  media$thumbnail?: { url?: unknown };
};

function rawFromFeed(entry: FeedEntry): RawPost | null {
  const url = entry.link?.find((link) => link.rel === "alternate")?.href;
  const title = entry.title?.$t;
  const content = entry.content?.$t;
  if (
    typeof url !== "string" ||
    typeof title !== "string" ||
    typeof content !== "string"
  )
    return null;
  const thumb = entry.media$thumbnail?.url;
  return {
    title,
    url,
    content,
    published: date(entry.published?.$t),
    updated: date(entry.updated?.$t),
    labels: (entry.category || [])
      .map((c) => c.term)
      .filter((t): t is string => typeof t === "string"),
    image:
      typeof thumb === "string" && thumb.startsWith("https://")
        ? thumb
        : undefined,
  };
}

/** Blogger API v3 with full bodies; the public full-content feed if that fails. */
async function loadPosts(id: string): Promise<RawPost[] | null> {
  const key = process.env.BLOGGER_API_KEY;
  if (key) {
    try {
      const url = new URL(
        `https://www.googleapis.com/blogger/v3/blogs/${id}/posts`,
      );
      url.searchParams.set("key", key);
      url.searchParams.set("fetchBodies", "true");
      url.searchParams.set("fetchImages", "true");
      url.searchParams.set("maxResults", "20");
      url.searchParams.set("status", "live");
      const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (response.ok) {
        const data = await response.json();
        return (Array.isArray(data.items) ? data.items : []).flatMap(
          (post: ApiPost) => {
            const raw = rawFromApi(post);
            return raw ? [raw] : [];
          },
        );
      }
    } catch {
      // Fall through to the public feed.
    }
  }
  try {
    const url = new URL(`https://www.blogger.com/feeds/${id}/posts/default`);
    url.searchParams.set("alt", "json");
    url.searchParams.set("max-results", "20");
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return null;
    const data = await response.json();
    const entries = data?.feed?.entry;
    return (Array.isArray(entries) ? entries : []).flatMap(
      (entry: FeedEntry) => {
        const raw = rawFromFeed(entry);
        return raw ? [raw] : [];
      },
    );
  } catch {
    return null;
  }
}

export async function bloggerArticles(): Promise<BloggerArticle[]> {
  const id = process.env.BLOGGER_BLOG_ID;
  if (!id || !/^\d+$/.test(id)) return [];
  const cached = state.fluxBloggerArticles;
  if (cached?.id === id && Date.now() - cached.at < keepFor)
    return cached.items;
  const posts = await loadPosts(id);
  if (!posts) return cached?.id === id ? cached.items : [];
  const seen = new Set<string>();
  const items = posts
    .flatMap(articlesFromPost)
    .filter((item) => !seen.has(item.slug) && seen.add(item.slug));
  state.fluxBloggerArticles = { id, at: Date.now(), items };
  return items;
}

export async function bloggerArticle(slug: string) {
  return (await bloggerArticles()).find((item) => item.slug === slug) ?? null;
}

/**
 * The newest articles for lists, sitemap and llms.txt, as on-site links.
 * Each post is listed once, by its first language version, unless `all`.
 */
export async function articleLinks(base: string, all = false) {
  const items = await bloggerArticles();
  return items
    .filter((item) => all || item.translations[0]?.slug === item.slug)
    .map((item) => ({
      title: item.title,
      url: new URL(`/blog/${item.slug}`, base).href,
      excerpt: item.excerpt,
      lang: item.lang,
      ...(item.published ? { published: item.published } : {}),
      ...(item.updated ? { updated: item.updated } : {}),
    }));
}
