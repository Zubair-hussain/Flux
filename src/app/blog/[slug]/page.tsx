import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AdSlot } from "@/components/adsense";
import { ToolLinks } from "@/components/tool-guide";
import { bloggerArticle, languages } from "@/lib/blogger-article";
import { brand, creator, publicReady, siteUrl } from "@/lib/site";

// Read from Blogger on each request so new posts appear without a redeploy.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await bloggerArticle(slug);
  if (!post)
    return {
      title: `Article not found | ${brand}`,
      robots: { index: false, follow: false },
    };
  const path = `/blog/${post.slug}`;
  const image = post.image ?? "/social/blog.png";
  // Every language version links to all the others and to itself.
  const languagesMap =
    post.translations.length > 1
      ? Object.fromEntries([
          ...post.translations.map((t) => [t.lang, `/blog/${t.slug}`]),
          ["x-default", `/blog/${post.translations[0].slug}`],
        ])
      : undefined;
  return {
    title: post.seoTitle,
    description: post.description,
    ...(post.keywords.length ? { keywords: post.keywords } : {}),
    authors: [creator],
    creator: creator.name,
    publisher: creator.name,
    alternates: {
      canonical: path,
      ...(languagesMap ? { languages: languagesMap } : {}),
    },
    robots: {
      index: publicReady,
      follow: publicReady,
      "max-image-preview": "large",
    },
    openGraph: {
      title: post.ogTitle,
      description: post.ogDescription,
      url: path,
      siteName: brand,
      type: "article",
      locale: post.lang,
      authors: [creator.name],
      ...(post.published ? { publishedTime: post.published } : {}),
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      ...(post.tags.length ? { tags: post.tags } : {}),
      images: [{ url: image, alt: post.ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.twitterTitle,
      description: post.twitterDescription,
      images: [image],
    },
  };
}

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await bloggerArticle(slug);
  if (!post) notFound();
  const url = new URL(`/blog/${post.slug}`, siteUrl).href;
  const author = {
    "@type": "Person",
    "@id": `${creator.url}/#person`,
    name: creator.name,
    url: creator.url,
  };
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      inLanguage: post.lang,
      url,
      mainEntityOfPage: url,
      author,
      publisher: author,
      isPartOf: { "@id": new URL("/#website", siteUrl).href },
      ...(post.image ? { image: post.image } : {}),
      ...(post.keywords.length ? { keywords: post.keywords.join(", ") } : {}),
      ...(post.tags.length ? { articleSection: post.tags } : {}),
      ...(post.published ? { datePublished: post.published } : {}),
      ...(post.updated || post.published
        ? { dateModified: post.updated ?? post.published }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: new URL("/", siteUrl).href,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: new URL("/blog", siteUrl).href,
        },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  const others = post.translations.filter((t) => t.slug !== post.slug);
  return (
    <main className="editorial">
      <nav aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> /{" "}
        <span>{post.title}</span>
      </nav>
      <article lang={post.lang} dir={languages[post.lang]?.dir ?? "ltr"}>
        <h1>{post.title}</h1>
        <p className="editorial-lead">
          By{" "}
          <a href={creator.url} rel="author noopener">
            {creator.name}
          </a>
          {post.published ? (
            <>
              {" · "}
              <time dateTime={post.published}>
                {new Date(post.published).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </time>
            </>
          ) : null}
        </p>
        {others.length ? (
          <p className="editorial-lead">
            Also in:{" "}
            {others.map((t, i) => (
              <span key={t.slug}>
                {i ? " · " : ""}
                <Link href={`/blog/${t.slug}`} hrefLang={t.lang} lang={t.lang}>
                  {languages[t.lang]?.name ?? t.lang}
                </Link>
              </span>
            ))}
          </p>
        ) : null}
        <div dangerouslySetInnerHTML={{ __html: post.html }} />
        {post.tags.length ? (
          <p className="editorial-lead">Topics: {post.tags.join(" · ")}</p>
        ) : null}
      </article>
      <ToolLinks title="Free video downloaders" />
      <AdSlot placement="content" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
