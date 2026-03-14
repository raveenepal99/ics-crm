import type { Metadata } from "next";
import { SearchFilter } from "@/components/search-filter";
import { getSortedWritings } from "@/data/writings";

export const metadata: Metadata = {
  title: "Writings",
  description: "Searchable archive of thought fragments, arguments, and revisions by Ravee Nepal."
};

export default function WritingsPage() {
  const writings = getSortedWritings();

  return (
    <>
      <section className="archive-hero">
        <h1>Writings</h1>
        <p>
          A searchable archive of thought fragments, long-form arguments, and explicit revisions.
        </p>
      </section>
      <SearchFilter writings={writings} />
    </>
  );
}
