import { Writing } from "@/lib/types";

export const siteConfig = {
  siteName: "Ravee Nepal",
  siteUrl: "https://raveenepal.com",
  descriptor: "A public archive of law, systems, governance, and institutional thought."
};

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

export function estimateReadingTime(content: string[]): string {
  const words = content.join(" ").trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function slugifyCategory(category: string): string {
  return category.toLowerCase().replace(/\s*&\s*/g, "-").replace(/\s+/g, "-");
}

export function unslugCategory(slug: string): string {
  const map: Record<string, string> = {
    "systems-power": "Systems & Power",
    "law-governance": "Law & Governance",
    "ai-technology": "AI & Technology",
    "society-behaviour": "Society & Behaviour",
    revisions: "Revisions"
  };
  return map[slug] ?? slug;
}

export function getRelatedWritings(current: Writing, all: Writing[]): Writing[] {
  return all
    .filter((item) => item.slug !== current.slug && (item.category === current.category || item.type === current.type))
    .slice(0, 3);
}
