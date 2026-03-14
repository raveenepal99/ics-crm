# raveenepal.com — Personal Intellectual Archive

A production-ready Next.js + TypeScript website for **Ravee Nepal**, designed as a serious public thinking archive for:

- Thought Fragments
- Arguments
- Revisions

The platform is editorial, text-first, and structured for long-term publishing and revision tracking.

## Stack choice

- **Next.js 14 (App Router)** for SEO-friendly server rendering and scalable routing.
- **TypeScript** for maintainability and reliable content modeling.
- **Static generation** for fast performance with clear path to hybrid rendering later.
- **Modular data + UI components** for future CMS integration.

## Folder structure

```txt
src/
  app/
    page.tsx                       # Home
    about/page.tsx                 # About
    contact/page.tsx               # Contact
    writings/page.tsx              # Writings archive + search/filter
    writings/[slug]/page.tsx       # Single writing template
    writings/category/[category]/page.tsx # Category archive template
    globals.css                    # Editorial design system
    layout.tsx                     # Global layout, metadata, nav/footer
  components/
    header.tsx
    footer.tsx
    section-heading.tsx
    writing-card.tsx
    search-filter.tsx
  data/
    writings.ts                    # Structured mock content + content utilities
  lib/
    types.ts                       # Domain types
    utils.ts                       # Formatting + relationship helpers
```

## Content model

Each writing includes:

- `type`: `thought-fragment` | `argument` | `revision`
- `category`: one of the intellectual lens categories
- `date`, `excerpt`, `content[]`
- optional revision relations:
  - `revisits.originalSlug` + note (revision -> original)
  - `updatedBySlugs[]` (original -> revisions)

This creates scalable, bidirectional revision chains.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## CMS integration path

Future CMS integration can replace `src/data/writings.ts` with a content source adapter while keeping UI intact:

- Keep `Writing` type contract in `src/lib/types.ts`
- Replace `getSortedWritings()` and `getWritingBySlug()` with CMS fetchers
- Preserve routes and templates under `src/app/writings/*`

Possible content backends:

- Headless CMS (Sanity, Contentful, Strapi)
- Markdown/MDX content collections
- Database/API service

## Accessibility and SEO

Implemented with:

- semantic headings and landmarks
- keyboard-accessible links/controls
- metadata + Open Graph defaults
- article metadata (date, type, category, reading time)
- responsive typography and spacing
