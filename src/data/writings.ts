import { Category, Writing, WritingType } from "@/lib/types";

export const categories: Category[] = [
  "Systems & Power",
  "Law & Governance",
  "AI & Technology",
  "Society & Behaviour",
  "Revisions"
];

export const writingTypes: { value: WritingType; label: string }[] = [
  { value: "thought-fragment", label: "Thought Fragments" },
  { value: "argument", label: "Arguments" },
  { value: "revision", label: "Revisions" }
];

export const writings: Writing[] = [
  {
    slug: "compliance-language-and-moral-distance",
    title: "Compliance Language and Moral Distance",
    excerpt:
      "Institutions often rename harm as procedure. The more neutral the language, the easier it becomes to avoid accountability.",
    content: [
      "When a system calls eviction an adjustment and detention an intake process, language is not neutral. It is administrative anesthesia.",
      "This does not begin as deception. It begins as standardization. But once a process acquires a standardized vocabulary, moral responsibility drifts upward into abstraction.",
      "Public trust erodes not because people reject order, but because they notice that words have been used to reduce visible harm into operational vocabulary."
    ],
    date: "2026-01-03",
    category: "Systems & Power",
    type: "thought-fragment"
  },
  {
    slug: "the-timing-problem-in-regulation",
    title: "The Timing Problem in Regulation",
    excerpt:
      "Regulation often arrives after private systems have become socially indispensable. By then, law negotiates with dependence.",
    content: [
      "Policy rarely regulates emerging systems at birth. It intervenes once the system has already defined daily routines.",
      "At that point, institutions no longer evaluate whether a technology should exist in its present form; they evaluate whether society can tolerate disruption if it is constrained.",
      "This is why timing, not just intent, is central to governance design."
    ],
    date: "2026-01-08",
    category: "Law & Governance",
    type: "thought-fragment"
  },
  {
    slug: "attention-is-an-institutional-resource",
    title: "Attention Is an Institutional Resource",
    excerpt:
      "In digital systems, attention allocation behaves like budget allocation. It reflects priorities and produces policy effects.",
    content: [
      "Platforms claim to rank relevance, yet ranking systems act as unofficial governance structures.",
      "Who gets seen, delayed, buried, or amplified is not merely a design issue. It is institutional resource distribution.",
      "Once we recognize attention as a governance resource, auditability becomes a constitutional question for digital space."
    ],
    date: "2026-01-19",
    category: "AI & Technology",
    type: "thought-fragment"
  },
  {
    slug: "governance-without-legibility",
    title: "Governance Without Legibility Fails Slowly",
    excerpt:
      "A system that cannot explain itself to ordinary people does not collapse immediately. It decays through silent non-cooperation.",
    content: [
      "Modern governance often overestimates procedural completion and underestimates interpretive legitimacy.",
      "If a policy is technically valid but practically illegible, people do not always resist directly. They adapt around it, evade it, and eventually distrust the institutions that enforce it.",
      "Legibility is not simplification. It is institutional honesty about trade-offs, incentives, and authority.",
      "The strongest systems are not those that eliminate friction; they are those that can justify friction publicly and repeatedly."
    ],
    date: "2026-01-12",
    category: "Law & Governance",
    type: "argument",
    featured: true,
    updatedBySlugs: ["rethinking-governance-legibility"]
  },
  {
    slug: "institutional-power-and-default-settings",
    title: "Institutional Power Is Exercised Through Defaults",
    excerpt:
      "Power rarely appears first as prohibition. It appears as baseline design that makes one behavior easy and others expensive.",
    content: [
      "Every system contains defaults: default forms, default waiting periods, default burdens of proof.",
      "These defaults are often defended as neutral starting points. Yet defaults are prior political decisions encoded as administrative convenience.",
      "The citizen experiences power not only in explicit commands, but in the cumulative cost of deviating from default pathways.",
      "Reform conversations that focus only on dramatic abuses miss the quiet architecture that reproduces unequal outcomes daily."
    ],
    date: "2026-01-22",
    category: "Systems & Power",
    type: "argument",
    featured: true
  },
  {
    slug: "behavioral-governance-and-social-compliance",
    title: "Behavioral Governance and the Myth of Voluntary Compliance",
    excerpt:
      "Many behavioral policies call choices voluntary while structuring contexts so that alternatives become socially or economically irrational.",
    content: [
      "Nudges are often described as softer than law. But soft architecture can still carry hard consequences.",
      "When incentives, social signaling, and algorithmic ranking converge, citizens experience a pressure field rather than a free choice set.",
      "The key governance question is not whether coercion is visible. It is whether refusal remains practically possible without disproportionate penalty.",
      "A mature policy ethic should evaluate systems by the lived feasibility of dissent, not by the rhetoric of optionality."
    ],
    date: "2026-01-27",
    category: "Society & Behaviour",
    type: "argument"
  },
  {
    slug: "rethinking-governance-legibility",
    title: "Revision: Legibility Must Include Institutional Memory",
    excerpt:
      "I previously argued that legibility is primarily about public explanation. I now think durable legibility also requires traceable institutional memory.",
    content: [
      "In an earlier essay, I treated governance legibility as a present-tense communication problem: can institutions explain policy decisions clearly enough to maintain trust?",
      "That remains true, but incomplete. Explanations detached from institutional memory become narrative performances.",
      "Publics need to see not only what a system says now, but how and why its position evolved across time, pressure, and evidence.",
      "Legibility is therefore archival as much as linguistic. A credible institution preserves revision trails and makes them inspectable."
    ],
    date: "2026-02-02",
    category: "Revisions",
    type: "revision",
    revisits: {
      originalSlug: "governance-without-legibility",
      note: "This piece revisits an earlier argument on governance legibility and refines its core claim."
    }
  },
  {
    slug: "from-neutral-ai-to-political-ai",
    title: "Revision: From 'Neutral AI' to Institutional AI",
    excerpt:
      "I once framed AI risk mainly as model error. I now view institutional embedding as the primary site of harm and responsibility.",
    content: [
      "Earlier writing treated AI as a technical artifact that could be corrected through better datasets, evaluation, and oversight metrics.",
      "That framing underweighted where models live: hiring systems, migration workflows, policing analysis, welfare administration.",
      "The model is never the full system. Deployment context determines whose uncertainty becomes whose burden.",
      "The revised position is straightforward: AI governance must begin with institutional power analysis before optimization discourse."
    ],
    date: "2026-02-08",
    category: "Revisions",
    type: "revision",
    revisits: {
      originalSlug: "attention-is-an-institutional-resource",
      note: "This piece revisits earlier ideas about algorithmic influence and extends them into institutional deployment analysis."
    }
  }
];

export function getWritingBySlug(slug: string): Writing | undefined {
  return writings.find((item) => item.slug === slug);
}

export function getSortedWritings(): Writing[] {
  return [...writings].sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
