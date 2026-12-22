import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Link from "next/link";
import { brand, creator, siteUrl } from "@/lib/site";
import { pages } from "@/lib/editorial";
import { AdSense } from "@/components/adsense";
const dmSans = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--font-dm-sans",
  display: "swap",
  weight: "100 1000",
});
const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});
// Only site-wide values belong here. Titles, canonicals and robots rules are set
// per page: anything here is inherited by pages that forget to set their own,
// including the 404 page.
export const metadata: Metadata = {
  title: brand,
  metadataBase: new URL(siteUrl),
  applicationName: brand,
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <head>
        <link rel="describedby" href="/llms.txt" type="text/plain" />
        <AdSense />
      </head>
      <body>
        {children}
        <nav className="public-links" aria-label="Resources and policies">
          <Link href="/blog">Blog</Link>
          {Object.entries(pages).map(([slug, page]) => (
            <Link key={slug} href={`/${slug}`}>
              {page.title}
            </Link>
          ))}
          <a href={creator.url} rel="author noopener">
            Made by zubairhussain.xyz
          </a>
        </nav>
      </body>
    </html>
  );
}
