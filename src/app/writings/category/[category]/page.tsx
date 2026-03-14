import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WritingCard } from "@/components/writing-card";
import { categories, getSortedWritings } from "@/data/writings";
import { slugifyCategory, unslugCategory } from "@/lib/utils";

export async function generateStaticParams() {
  return categories.map((category) => ({ category: slugifyCategory(category) }));
}

export async function generateMetadata({ params }: { params: { category: string } }): Promise<Metadata> {
  const categoryName = unslugCategory(params.category);
  return {
    title: categoryName,
    description: `Archive category for ${categoryName}.`
  };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const categoryName = unslugCategory(params.category);
  if (!categories.includes(categoryName as (typeof categories)[number])) {
    notFound();
  }

  const filtered = getSortedWritings().filter((item) => item.category === categoryName);

  return (
    <section>
      <header className="archive-hero">
        <p className="eyebrow">Category Lens</p>
        <h1>{categoryName}</h1>
        <p>
          {filtered.length} piece{filtered.length === 1 ? "" : "s"} in this lens.
        </p>
        <Link href="/writings">Back to archive</Link>
      </header>
      <div className="card-grid">
        {filtered.map((writing) => (
          <WritingCard key={writing.slug} writing={writing} />
        ))}
      </div>
    </section>
  );
}
