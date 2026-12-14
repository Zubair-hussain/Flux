import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  bloggerArticle,
  clearBloggerArticles,
  articlesFromPost,
  cleanHtml,
  postSlug,
} from "../src/lib/blogger-article";

beforeEach(() => clearBloggerArticles());
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("turns a Blogger address into a short slug", () => {
  expect(
    postSlug("https://x.blogspot.com/2026/11/Why-4K-isnt-always-4k.html"),
  ).toBe("why-4k-isnt-always-4k");
  expect(postSlug("not a url")).toBe("");
});

it("removes scripts, frames, event handlers and javascript links", () => {
  const dirty =
    '<p onclick="x()">Hi</p><script>alert(1)</script><iframe src="https://e.test"></iframe>' +
    '<a href="javascript:alert(1)">bad</a><img src=x onerror=alert(1)>' +
    '<svg role="img"><title>ok</title></svg><h2 style="color:red">Keep</h2>';
  const clean = cleanHtml(dirty);
  expect(clean).not.toMatch(/script|iframe|onclick|onerror|javascript:/i);
  expect(clean).toContain("<svg");
  expect(clean).toContain('<h2 style="color:red">Keep</h2>');
});

it("reads one article with its text summary and cover image", async () => {
  vi.stubEnv("BLOGGER_BLOG_ID", "123");
  vi.stubEnv("BLOGGER_API_KEY", "key");
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        items: [
          {
            title: "Why 4K",
            url: "https://z.blogspot.com/2026/11/why-4k.html",
            content: "<p>Hello <b>world</b></p><script>x</script>",
            published: "2026-11-22T09:30:00.000+05:00",
            labels: ["video quality"],
            images: [{ url: "https://img.test/a.png" }],
          },
        ],
      }),
    }),
  );
  const post = await bloggerArticle("why-4k");
  expect(post).toMatchObject({
    slug: "why-4k",
    title: "Why 4K",
    description: "Hello world",
    tags: ["video quality"],
    image: "https://img.test/a.png",
  });
  expect(post?.html).not.toContain("script");
  expect(await bloggerArticle("missing")).toBeNull();
});

it("turns hidden language blocks into separate pages with field fallbacks", () => {
  const content = `<article><h2>Blogger only</h2></article>
<!-- PORTFOLIO-CONTENT:en
TITLE: Site title
SEO_TITLE: Search title
SLUG: site-post
SEO_DESCRIPTION: Search description
OG_DESCRIPTION: Social description
SEO_KEYWORDS: video, downloader
TAGS: Guides
IMAGE: https://img.test/cover.png
---
<article><p>English body</p><script>x()</script></article>
END PORTFOLIO-CONTENT -->
<!-- PORTFOLIO-CONTENT:ur
TITLE: اردو عنوان
SLUG: site-post-ur
---
<article><p>اردو متن</p></article>
END PORTFOLIO-CONTENT -->`;
  const [en, ur] = articlesFromPost({
    title: "Blogger title",
    url: "https://z.blogspot.com/2026/12/post.html",
    content,
    labels: ["blogger label"],
  });
  expect(en).toMatchObject({
    slug: "site-post",
    lang: "en",
    title: "Site title",
    seoTitle: "Search title",
    ogTitle: "Search title",
    twitterTitle: "Search title",
    description: "Search description",
    excerpt: "Search description",
    ogDescription: "Social description",
    twitterDescription: "Social description",
    keywords: ["video", "downloader"],
    tags: ["Guides"],
    image: "https://img.test/cover.png",
  });
  expect(en.html).toContain("English body");
  expect(en.html).not.toContain("Blogger only");
  expect(en.html).not.toContain("script");
  expect(ur).toMatchObject({
    slug: "site-post-ur",
    lang: "ur",
    seoTitle: "اردو عنوان",
    description: "اردو متن",
    tags: ["blogger label"],
  });
  expect(en.translations.map((t) => t.lang)).toEqual(["en", "ur"]);
  expect(ur.translations).toEqual(en.translations);
});

it("shows a post without blocks as written on Blogger", () => {
  const [only] = articlesFromPost({
    title: "Plain",
    url: "https://z.blogspot.com/2026/12/plain-post.html",
    content: "<p>Visible text</p>",
    labels: [],
  });
  expect(only).toMatchObject({
    slug: "plain-post",
    lang: "en",
    title: "Plain",
    seoTitle: "Plain",
    description: "Visible text",
  });
  expect(only.translations).toHaveLength(1);
});
