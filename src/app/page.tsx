import { FluxApp, type AppMode } from "@/components/flux-app";
import { HomeGuide, faqFor } from "@/components/home-guide";
import { AdSlot } from "@/components/adsense";
import { creator, pageMetadata, repositoryUrl, siteUrl } from "@/lib/site";
import { platforms } from "@/lib/platforms";
import { appMode } from "@/lib/app-mode";

export const metadata = pageMetadata(
  "Free Online Video Downloader",
  "Free online video downloader for TikTok, Instagram, LinkedIn, Pinterest and more. Paste a link, pick the real quality and save videos you may keep.",
  "/",
);

const buildJsonLd = (mode: AppMode) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": new URL("/#website", siteUrl).href,
      url: new URL("/", siteUrl).href,
      name: "Flexdow",
      alternateName: ["Flexdow video downloader", "flexdow.xyz"],
      description:
        "Free online video downloader. Paste a link, check the real source qualities up to 8K and save videos you have permission to download.",
      inLanguage: "en",
      creator: { "@id": `${creator.url}/#person` },
      author: { "@id": `${creator.url}/#person` },
      publisher: { "@id": `${creator.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${creator.url}/#person`,
      name: creator.name,
      url: creator.url,
      sameAs: [creator.url, "https://github.com/Zubair-hussain", repositoryUrl],
    },
    {
      "@type": "WebApplication",
      "@id": new URL("/#app", siteUrl).href,
      author: { "@id": `${creator.url}/#person` },
      name: "Flexdow video downloader",
      alternateName: "Flux video downloader",
      url: new URL("/", siteUrl).href,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Windows, macOS, Linux",
      browserRequirements: "Requires a modern browser",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        "Source-quality downloads from 720p to 8K",
        "Portrait video support",
        `Links from ${platforms.map((p) => p.name).join(", ")}`,
        "Chrome extension",
        "MCP tools for AI agents",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqFor(mode).map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
});

export default function Home() {
  const { mode, apiBase } = appMode();
  return (
    <>
      <FluxApp
        mode={mode}
        apiBase={apiBase}
        turnstileSiteKey={
          process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || undefined
        }
        guide={
          <>
            <AdSlot placement="home" />
            <HomeGuide mode={mode} />
          </>
        }
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd(mode)).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
