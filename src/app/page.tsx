import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { WritingCard } from "@/components/writing-card";
import { categories, getSortedWritings } from "@/data/writings";
import { slugifyCategory } from "@/lib/utils";

export default function HomePage() {
  const all = getSortedWritings();
  const featured = all.filter((item) => item.featured).slice(0, 2);
  const fragments = all.filter((item) => item.type === "thought-fragment").slice(0, 3);
  const argumentsList = all.filter((item) => item.type === "argument").slice(0, 3);
  const revisions = all.filter((item) => item.type === "revision").slice(0, 2);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">Public Thinking Archive</p>
        <h1>Ravee Nepal</h1>
        <p className="hero-line">
          Writing on law, institutions, power, governance, and the social consequences of technical systems.
        </p>
        <p className="hero-intro">
          This site is a long-form record of evolving positions: short observations, structured arguments, and explicit revisions of earlier ideas.
        </p>
      </section>

      <section>
        <SectionHeading
          title="Featured Writing"
          subtitle="Long-form positions that define the current center of the archive."
        />
        <div className="card-grid">
          {featured.map((writing) => (
            <WritingCard key={writing.slug} writing={writing} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          title="Recent Thought Fragments"
          subtitle="Event-triggered notes, brief observations, and emerging premises."
        />
        <div className="card-grid">
          {fragments.map((writing) => (
            <WritingCard key={writing.slug} writing={writing} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          title="Latest Arguments"
          subtitle="Structured analysis with thesis, counter-position, and conclusion."
        />
        <div className="card-grid">
          {argumentsList.map((writing) => (
            <WritingCard key={writing.slug} writing={writing} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          title="Revisions and Updated Positions"
          subtitle="Where earlier arguments are reconsidered, refined, or challenged."
        />
        <div className="card-grid">
          {revisions.map((writing) => (
            <WritingCard key={writing.slug} writing={writing} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          title="Category Lenses"
          subtitle="The archive is organized by recurring institutional and analytical lenses."
        />
        <div className="lens-grid">
          {categories.map((category) => (
            <Link key={category} href={`/writings/category/${slugifyCategory(category)}`} className="lens-card">
              {category}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
