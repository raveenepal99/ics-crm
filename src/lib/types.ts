export type WritingType = "thought-fragment" | "argument" | "revision";

export type Category =
  | "Systems & Power"
  | "Law & Governance"
  | "AI & Technology"
  | "Society & Behaviour"
  | "Revisions";

export interface Writing {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  category: Category;
  type: WritingType;
  featured?: boolean;
  revisits?: {
    originalSlug: string;
    note: string;
  };
  updatedBySlugs?: string[];
}
