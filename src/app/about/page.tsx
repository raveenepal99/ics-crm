import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Ravee Nepal and the purpose of this public thinking archive."
};

export default function AboutPage() {
  return (
    <article className="prose-page">
      <h1>About</h1>

      <section>
        <h2>Who I am</h2>
        <p>
          I am Ravee Nepal. My writing sits at the intersection of law, technology, systems, governance,
          and institutional power.
        </p>
      </section>

      <section>
        <h2>What this site is</h2>
        <p>
          This website is a public archive of ongoing thought. It is not built as a personal brand display,
          and not as a stream of hot takes. It is a disciplined record of positions that can be inspected,
          tested, and revised over time.
        </p>
      </section>

      <section>
        <h2>How I think</h2>
        <p>
          I approach institutions as designed systems: every policy has assumptions, every process has
          defaults, and every default distributes burden. I am interested in the gap between official intent
          and lived consequence.
        </p>
      </section>

      <section>
        <h2>Why I revisit ideas</h2>
        <p>
          Revision is central to intellectual credibility. Some arguments withstand pressure; others require
          correction. This archive keeps both the original position and the later revision visible.
        </p>
      </section>

      <section>
        <h2>What kind of writing lives here</h2>
        <ul>
          <li>
            <strong>Thought Fragments:</strong> short observations captured at moments of institutional
            friction.
          </li>
          <li>
            <strong>Arguments:</strong> long-form essays with explicit structure and competing claims.
          </li>
          <li>
            <strong>Revisions:</strong> updates that refine or challenge earlier conclusions.
          </li>
        </ul>
      </section>
    </article>
  );
}
