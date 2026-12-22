// Draws the 1200x630 link-preview card of every page into public/social/.
// The file name is the page's address: /tiktok-video-downloader uses
// tiktok-video-downloader.png. Add a line here when a page is added.
// Run: node scripts/make-social-images.mjs   (needs: npx playwright install chromium)
import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public/social");
const font = await readFile(
  path.join(
    root,
    "node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  ),
  "base64",
);

const cards = {
  home: [
    "Free online video downloader",
    "Paste a link. Pick the real quality. Keep it.",
  ],
  "instagram-reels-downloader": [
    "Instagram Reels downloader",
    "Save public Reels in their original quality, with sound.",
  ],
  "tiktok-video-downloader": [
    "TikTok video downloader",
    "Save public TikTok videos in HD, with sound.",
  ],
  "linkedin-video-downloader": [
    "LinkedIn video downloader",
    "Save the video from a public LinkedIn post.",
  ],
  "pinterest-video-downloader": [
    "Pinterest video downloader",
    "Save video pins as MP4, up to 1080p.",
  ],
  "twitch-clip-downloader": [
    "Twitch clip downloader",
    "Save Twitch clips in HD, with sound.",
  ],
  "streamable-downloader": [
    "Streamable downloader",
    "Save Streamable videos as MP4, with sound.",
  ],
  "youtube-video-downloader": [
    "YouTube video downloader",
    "Up to 4K and 8K, with a free command on your own computer.",
  ],
  blog: [
    "Video download guides",
    "Source quality, file formats and platform changes explained.",
  ],
  about: ["About Flexdow", "What it does, what it supports and who runs it."],
  privacy: ["Privacy policy", "How Flexdow handles your data."],
  cookies: ["Cookie policy", "Browser storage and ads on Flexdow."],
  terms: ["Terms of use", "The rules for using Flexdow."],
  copyright: [
    "Copyright and removal requests",
    "How to report a concern to Flexdow.",
  ],
  "content-policy": [
    "Content and editorial policy",
    "What Flexdow blocks and how its guides are written.",
  ],
};

const html = ([title, sub]) => `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: "DM Sans"; src: url(data:font/woff2;base64,${font}); font-weight: 100 1000; }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; padding: 70px; position: relative; color: #f3f2fa;
    font-family: "DM Sans", sans-serif; background:
      radial-gradient(1000px 620px at 95% -10%, #46307d 0%, transparent 62%), #14121d; }
  .brand { display: flex; align-items: center; gap: 22px; font-size: 48px; font-weight: 800; letter-spacing: -1.5px; }
  .brand svg { width: 76px; height: 76px; }
  .brand i { color: #ad91ff; font-style: normal; }
  h1 { position: absolute; left: 70px; right: 70px; bottom: 218px; font-size: 80px; line-height: 1.04;
    letter-spacing: -3px; font-weight: 800; color: #d6c4ff; text-wrap: balance; }
  p { position: absolute; left: 70px; right: 70px; top: 436px; font-size: 34px; line-height: 1.3; color: #cdc8dc; }
  footer { position: absolute; left: 70px; bottom: 56px; font-size: 26px; font-weight: 600; color: #a39db5; }
</style>
<div class="brand"><svg viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="18" fill="#9b78f5"/>
  <g stroke="#fff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="m32 13 21 11-21 11-21-11 21-11Z"/><path d="m11 33 21 11 21-11M11 42l21 11 21-11"/></g></svg>
  <span>flexdow<i>.</i></span></div>
<h1>${title}</h1><p>${sub}</p><footer>flexdow.xyz</footer>`;

const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
  });
  await Promise.all(
    Object.entries(cards).map(async ([name, card]) => {
      const page = await context.newPage();
      await page.setContent(html(card));
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(out, `${name}.png`) });
      await page.close();
    }),
  );
  console.log(`Wrote ${Object.keys(cards).length} cards to public/social/`);
} finally {
  await browser.close();
}
