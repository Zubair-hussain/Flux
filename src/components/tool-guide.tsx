import Link from "next/link";
import { toolPages, type ToolPage } from "@/lib/tool-pages";

/** Steps, answers and links shown under the downloader on a platform page. */
export function ToolGuide({ slug, page }: { slug: string; page: ToolPage }) {
  const others = Object.entries(toolPages).filter(([other]) => other !== slug);
  return (
    <section className="home-guide" aria-labelledby="how-it-works">
      <div className="guide-block">
        <h2 id="how-it-works">
          How to {page.web ? "download" : "save"} {page.name} videos
        </h2>
        <ol className="guide-steps">
          {page.steps.map(([title, text], i) => (
            <li key={title}>
              <span className="step-number">{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="guide-block">
        <h2 id="faq">{page.name} downloader questions</h2>
        <div className="faq-list">
          {page.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <ToolLinks
          title="More free downloaders"
          items={others.map(([href, other]) => [href, other.kicker])}
        />
        <p className="guide-more">
          Back to the <Link href="/">free online video downloader</Link>, or
          read the <Link href="/blog">blog</Link>.
        </p>
      </div>
    </section>
  );
}

/** A plain list of links to the platform pages (also used on the homepage). */
export function ToolLinks({
  title = "Downloaders by platform",
  items = Object.entries(toolPages).map(([href, page]) => [href, page.kicker]),
}: {
  title?: string;
  items?: [string, string][];
}) {
  return (
    <nav className="guide-more" aria-label={title}>
      <strong>{title}:</strong>{" "}
      {items.map(([href, label], i) => (
        <span key={href}>
          {i ? " · " : ""}
          <Link href={`/${href}`}>{label}</Link>
        </span>
      ))}
    </nav>
  );
}
