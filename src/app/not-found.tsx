import type { Metadata } from "next";
import Link from "next/link";
import { ToolLinks } from "@/components/tool-guide";

// No canonical here: a missing page must not claim to be the homepage.
export const metadata: Metadata = {
  title: "Page not found | Flexdow",
  description: "This page does not exist on Flexdow.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="editorial">
      <h1>Page not found</h1>
      <p className="editorial-lead">
        This address does not exist or the page has moved. Try the{" "}
        <Link href="/">free online video downloader</Link> or the{" "}
        <Link href="/blog">blog</Link>.
      </p>
      <ToolLinks />
    </main>
  );
}
