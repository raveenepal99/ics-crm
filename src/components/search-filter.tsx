"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Writing, WritingType } from "@/lib/types";
import { formatDate } from "@/lib/utils";

type TypeFilter = WritingType | "all";
type CategoryFilter = Writing["category"] | "all";

const typeLabels: Record<WritingType, string> = {
  "thought-fragment": "Thought Fragments",
  argument: "Arguments",
  revision: "Revisions"
};

export function SearchFilter({ writings }: { writings: Writing[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<TypeFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const filtered = useMemo(() => {
    return writings.filter((item) => {
      const matchesType = type === "all" || item.type === type;
      const matchesCategory = category === "all" || item.category === category;
      const matchesQuery =
        query.trim().length === 0 ||
        `${item.title} ${item.excerpt} ${item.category}`.toLowerCase().includes(query.toLowerCase());

      return matchesType && matchesCategory && matchesQuery;
    });
  }, [writings, type, category, query]);

  const categories = Array.from(new Set(writings.map((item) => item.category)));

  return (
    <section aria-labelledby="archive-search-heading" className="archive-search">
      <h2 id="archive-search-heading">Archive</h2>
      <div className="filter-grid">
        <label>
          Search archive
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search titles, categories, and excerpts"
          />
        </label>

        <label>
          Content type
          <select value={type} onChange={(event) => setType(event.target.value as TypeFilter)}>
            <option value="all">All types</option>
            <option value="thought-fragment">Thought Fragments</option>
            <option value="argument">Arguments</option>
            <option value="revision">Revisions</option>
          </select>
        </label>

        <label>
          Category lens
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as CategoryFilter)}
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="muted">{filtered.length} writing{filtered.length === 1 ? "" : "s"} found.</p>

      <div className="archive-list">
        {filtered.map((item) => (
          <article key={item.slug} className="archive-item">
            <div className="meta-line">
              <span>{typeLabels[item.type]}</span>
              <span aria-hidden>·</span>
              <span>{item.category}</span>
              <span aria-hidden>·</span>
              <time dateTime={item.date}>{formatDate(item.date)}</time>
            </div>
            <h3>
              <Link href={`/writings/${item.slug}`}>{item.title}</Link>
            </h3>
            <p>{item.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
