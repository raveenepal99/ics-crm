import Link from "next/link";
import { Writing } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const typeLabels: Record<Writing["type"], string> = {
  "thought-fragment": "Thought Fragment",
  argument: "Argument",
  revision: "Revision"
};

export function WritingCard({ writing }: { writing: Writing }) {
  return (
    <article className="writing-card">
      <div className="meta-line">
        <span>{typeLabels[writing.type]}</span>
        <span aria-hidden>·</span>
        <span>{writing.category}</span>
        <span aria-hidden>·</span>
        <time dateTime={writing.date}>{formatDate(writing.date)}</time>
      </div>
      <h3>
        <Link href={`/writings/${writing.slug}`}>{writing.title}</Link>
      </h3>
      <p>{writing.excerpt}</p>
    </article>
  );
}
