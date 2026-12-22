import { existsSync } from "node:fs";
import { expect, it, vi } from "vitest";
import { metadata as home } from "../src/app/page";
import { metadata as layout } from "../src/app/layout";
import { metadata as missing } from "../src/app/not-found";
import {
  articlesFromPost,
  describeImages,
  largeImage,
} from "../src/lib/blogger-article";
import { pages } from "../src/lib/editorial";
import { toolPages } from "../src/lib/tool-pages";

// The font loader only exists inside a Next.js build.
vi.mock("next/font/local", () => ({ default: () => ({ variable: "" }) }));

it("keeps the homepage address out of the shared layout and the 404 page", () => {
  expect(home.alternates?.canonical).toBe("/");
  expect(layout.alternates).toBeUndefined();
  expect(layout.robots).toBeUndefined();
  expect(missing.alternates).toBeUndefined();
  expect(missing.robots).toMatchObject({ index: false });
});

it("has a link-preview card for every page", () => {
  for (const name of [
    "home",
    "blog",
    ...Object.keys(pages),
    ...Object.keys(toolPages),
  ])
    expect(existsSync(`public/social/${name}.png`), name).toBe(true);
});

it("uses the Flexdow name, search-sized descriptions and no setup notes on policy pages", () => {
  for (const [slug, page] of Object.entries(pages)) {
    expect(page.title + page.seoTitle + page.description).not.toMatch(
      /\bFlux\b/,
    );
    expect(page.description.length, slug).toBeGreaterThanOrEqual(100);
    expect(page.description.length, slug).toBeLessThanOrEqual(160);
    expect(JSON.stringify(page.sections)).not.toMatch(
      /public launch|operator must|this preview/i,
    );
  }
});

it("describes undescribed article images and drops empty ones", () => {
  const title = 'Why "4K" & more';
  const alt = 'alt="Why &quot;4K&quot; &amp; more"';
  expect(describeImages('<img alt="" src="a.png"/>', title)).toBe(
    `<img ${alt} src="a.png"/>`,
  );
  expect(describeImages('<img src="a.png">', title)).toBe(
    `<img ${alt} src="a.png">`,
  );
  expect(describeImages('<img alt src="a.png">', title)).toBe(
    `<img ${alt} src="a.png">`,
  );
  const good = '<img src="a.png" alt="A chart"/>';
  expect(describeImages(good, title)).toBe(good);
  expect(describeImages("<p>a<img>b</p>", title)).toBe("<p>ab</p>");
  const [post] = articlesFromPost({
    title: "Post",
    url: "https://z.blogspot.com/2026/12/post.html",
    content: '<p>Hi</p><img src="data:image/png;base64,AA"><img src="b.png">',
    labels: [],
  });
  expect(post.html).toBe('<p>Hi</p><img alt="Post" src="b.png">');
});

it("asks Blogger for a full-size social image and leaves other hosts alone", () => {
  const host = "https://blogger.googleusercontent.com/img/b/x/y";
  expect(largeImage(`${host}/s600/a%20b.png`)).toBe(`${host}/s1200/a%20b.png`);
  expect(largeImage(`${host}/w640-h336/a.png`)).toBe(`${host}/s1200/a.png`);
  expect(largeImage("https://img.test/s600/a.png")).toBe(
    "https://img.test/s600/a.png",
  );
  expect(largeImage(undefined)).toBeUndefined();
});
