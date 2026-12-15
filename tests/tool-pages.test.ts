import { expect, it } from "vitest";
import { toolPages } from "../src/lib/tool-pages";
import { platforms } from "../src/lib/platforms";
import { pages } from "../src/lib/editorial";
import { pageMetadata } from "../src/lib/site";

it("gives every platform page a unique, search-sized title and description", () => {
  const titles = new Set<string>();
  const ids = platforms.map((p) => p.id as string);
  for (const [slug, page] of Object.entries(toolPages)) {
    expect(slug).toMatch(/^[a-z0-9-]+$/);
    expect(slug in pages).toBe(false);
    expect(ids).toContain(page.platform);
    const title = String(
      pageMetadata(page.seoTitle, page.description, `/${slug}`).title,
    );
    expect(title.length).toBeLessThanOrEqual(62);
    expect(page.description.length).toBeLessThanOrEqual(160);
    expect(page.seoTitle.toLowerCase()).toContain(
      page.keywords[0].split(" ")[0],
    );
    expect(titles.has(title)).toBe(false);
    titles.add(title);
    expect(page.steps.length).toBeGreaterThanOrEqual(3);
    expect(page.faq.length).toBeGreaterThanOrEqual(4);
  }
});
