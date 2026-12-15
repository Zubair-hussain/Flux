import { notFound } from "next/navigation";
import { pages } from "@/lib/editorial";
import { toolPages } from "@/lib/tool-pages";
import { pageMetadata, siteUrl, creator, brand } from "@/lib/site";
import { appMode } from "@/lib/app-mode";
import { ContentPage } from "@/components/content-page";
import { FluxApp } from "@/components/flux-app";
import { ToolGuide } from "@/components/tool-guide";
import { AdSlot } from "@/components/adsense";

// Policy pages and one downloader page per platform share this route.
export function generateStaticParams() {
  return [...Object.keys(pages), ...Object.keys(toolPages)].map((slug) => ({
    slug,
  }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = toolPages[slug];
  if (tool)
    return {
      ...pageMetadata(
        tool.seoTitle,
        tool.description,
        `/${slug}`,
        "/social/home.png",
      ),
      keywords: tool.keywords,
    };
  const page = pages[slug as keyof typeof pages];
  return page ? pageMetadata(page.seoTitle, page.description, `/${slug}`) : {};
}

function ToolPage({ slug }: { slug: string }) {
  const tool = toolPages[slug];
  const { mode, apiBase } = appMode();
  const url = new URL(`/${slug}`, siteUrl).href;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: `${brand} ${tool.kicker}`,
        url,
        description: tool.description,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any (web browser)",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        author: { "@id": `${creator.url}/#person` },
        isPartOf: { "@id": new URL("/#website", siteUrl).href },
      },
      {
        "@type": "HowTo",
        name: `How to download ${tool.name} videos`,
        step: tool.steps.map(([name, text], i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name,
          text,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: tool.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: new URL("/", siteUrl).href,
          },
          { "@type": "ListItem", position: 2, name: tool.kicker, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <FluxApp
        mode={mode}
        apiBase={apiBase}
        turnstileSiteKey={
          process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || undefined
        }
        hero={tool}
        guide={
          <>
            <AdSlot placement="home" />
            <ToolGuide slug={slug} page={tool} />
          </>
        }
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (toolPages[slug]) return <ToolPage slug={slug} />;
  const page = pages[slug as keyof typeof pages];
  if (!page) notFound();
  return (
    <ContentPage
      title={page.title}
      description={page.description}
      path={`/${slug}`}
    >
      {page.sections.map(([heading, text]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{text}</p>
        </section>
      ))}
    </ContentPage>
  );
}
