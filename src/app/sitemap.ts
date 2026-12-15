import type { MetadataRoute } from "next";
import { articleLinks } from "@/lib/blogger-article";
import { publicReady, siteUrl } from "@/lib/site";
import { pages } from "@/lib/editorial";
import { toolPages } from "@/lib/tool-pages";
// Blog posts are read from Blogger, so the sitemap is built on request.
// Every language version of a post is listed, each at its own address.
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!publicReady) return [];
  const posts = await articleLinks(siteUrl, true);
  return [
    ...[
      "/",
      "/blog",
      ...Object.keys(toolPages).map((slug) => `/${slug}`),
      ...Object.keys(pages).map((slug) => `/${slug}`),
    ].map((path) => ({ url: new URL(path, siteUrl).href })),
    ...posts.map((post) => ({
      url: post.url,
      ...(post.updated || post.published
        ? { lastModified: post.updated ?? post.published }
        : {}),
    })),
  ];
}
