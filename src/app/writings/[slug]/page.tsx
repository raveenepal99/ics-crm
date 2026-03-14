import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSortedWritings, getWritingBySlug } from "@/data/writings";
import { estimateReadingTime, formatDate, getRelatedWritings } from "@/lib/utils";

const typeLabels = {
  "thought-fragment": "Thought Fragment",
  argument: "Argument",
  revision: "Revision"
} as const;

export async function generateStaticParams() {
  return getSortedWritings().map((writing) => ({ slug: writing.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const writing = getWritingBySlug(params.slug);

  if (!writing) {
    return { title: "Writing not found" };
  }

  return {
    title: writing.title,
    description: writing.excerpt,
    openGraph: {
      title: writing.title,
      description: writing.excerpt,
      type: "article"
    }
  };
}

export default function WritingPage({ params }: { params: { slug: string } }) {
  const writing = getWritingBySlug(params.slug);

  if (!writing) {
    notFound();
  }

  const all = getSortedWritings();
  const index = all.findIndex((item) => item.slug === writing.slug);
  const previous = all[index + 1];
  const next = all[index - 1];

  const revisitsOriginal = writing.revisits ? getWritingBySlug(writing.revisits.originalSlug) : undefined;
  const updatedBy = writing.updatedBySlugs?.map((slug) => getWritingBySlug(slug)).filter(Boolean);
  const related = getRelatedWritings(writing, all);

  return (
    <article className="writing-page">
      <header className="writing-header">
        <div className="meta-line">
          <span className="badge">{typeLabels[writing.type]}</span>
          <span>{writing.category}</span>
          <time dateTime={writing.date}>{formatDate(writing.date)}</time>
          <span>{estimateReadingTime(writing.content)}</span>
        </div>
        <h1>{writing.title}</h1>
        <p className="excerpt">{writing.excerpt}</p>
      </header>

      {writing.revisits && revisitsOriginal ? (
        <aside className="revision-note" aria-label="Revision relationship note">
          <p>{writing.revisits.note}</p>
          <Link href={`/writings/${revisitsOriginal.slug}`}>Read original: {revisitsOriginal.title}</Link>
        </aside>
      ) : null}

      {updatedBy && updatedBy.length > 0 ? (
        <aside className="revision-note" aria-label="Updated by relationship note">
          <p>This argument has been revisited in later writing.</p>
          <ul>
            {updatedBy.map((item) => (
              <li key={item!.slug}>
                <Link href={`/writings/${item!.slug}`}>{item!.title}</Link>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}

      <div className="article-prose">
        {writing.content.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <footer className="article-footer">
        <p>Written by Ravee Nepal</p>
      </footer>

      <nav className="article-nav" aria-label="Adjacent writings">
        {previous ? <Link href={`/writings/${previous.slug}`}>← {previous.title}</Link> : <span />}
        {next ? <Link href={`/writings/${next.slug}`}>{next.title} →</Link> : <span />}
      </nav>

      <section>
        <h2>Related Writings</h2>
        <div className="card-grid">
          {related.map((item) => (
            <article key={item.slug} className="writing-card">
              <h3>
                <Link href={`/writings/${item.slug}`}>{item.title}</Link>
              </h3>
              <p>{item.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </article>
  );
}
