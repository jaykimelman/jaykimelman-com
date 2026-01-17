# Development Guide

Detailed development documentation for the Jay Kimelman personal website.

## Local Development Setup

### Prerequisites
- Node.js 22+ (tested with Node 22)
- npm 10+

### Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd jaykimelman-com

# Install dependencies
npm install

# Start development server
npm run dev
```

The dev server runs at `http://localhost:3000` with hot reload enabled.

## Velite Content System

### How Velite Works

Velite is a type-safe content layer that:
1. Reads MDX files from the `content/` directory
2. Validates frontmatter against Zod schemas
3. Compiles MDX to JavaScript
4. Generates TypeScript types
5. Exports typed data for import

### Content Directory Structure

```
content/
├── essays/
│   └── *.mdx           # Essay content files
├── case-studies/
│   └── *.mdx           # Case study content files
└── podcasts/
    └── *.mdx           # Podcast content files
```

### Velite Generated Output

After build, `.velite/` contains:
```
.velite/
├── index.js            # Exported content arrays
├── index.d.ts          # TypeScript declarations
└── [compiled MDX]      # Compiled MDX modules
```

### Import Convention

```typescript
// Import content collections
import { essays, caseStudies, podcasts } from "#site/content";

// Each item is fully typed based on velite.config.ts schemas
essays.forEach((essay) => {
  console.log(essay.title);      // string
  console.log(essay.date);       // string (ISO date)
  console.log(essay.tags);       // string[]
  console.log(essay.body);       // string (compiled MDX)
  console.log(essay.slug);       // string (computed from filename)
  console.log(essay.url);        // string (computed: /essays/{slug})
});
```

## Content Schemas

### Essay Schema

```typescript
{
  title: string;           // max 99 chars
  description: string;     // max 999 chars
  date: string;            // ISO date format (YYYY-MM-DD)
  tags: string[];          // default: []
  featured: boolean;       // default: false
  draft: boolean;          // default: false (drafts excluded from build)
  image?: string;          // optional OG image
  body: string;            // compiled MDX content
  slug: string;            // computed from filename
  url: string;             // computed: /essays/{slug}
}
```

### Case Study Schema

```typescript
{
  title: string;
  description: string;
  date: string;
  sector: "b2b-saas" | "ecommerce" | "fintech" | "healthcare" | "media" | "other";
  metrics: string[];       // e.g., ["2x Revenue", "50% Cost Reduction"]
  tags: string[];
  featured: boolean;
  draft: boolean;
  image?: string;
  body: string;
  slug: string;
  url: string;             // computed: /case-studies/{slug}
}
```

### Podcast Schema

```typescript
{
  title: string;
  description: string;
  date: string;
  show: string;            // required - podcast show name
  youtubeId?: string;      // YouTube video ID for embedding
  spotifyUrl?: string;     // Spotify episode URL
  appleUrl?: string;       // Apple Podcasts URL
  duration?: string;       // e.g., "45 min"
  topics: string[];        // similar to tags
  draft: boolean;
  image?: string;
  body: string;
  slug: string;
  url: string;             // computed: /podcasts/{slug}
}
```

## Adding New Content

### Essay Example

Create `content/essays/my-new-essay.mdx`:

```mdx
---
title: "The Art of Shipping"
description: "Why perfect is the enemy of done, and how to build a shipping culture."
date: "2024-01-20"
tags: ["execution", "leadership", "culture"]
featured: true
draft: false
---

# The Art of Shipping

Your MDX content goes here. You can use:

- **Bold** and *italic* text
- [Links](https://example.com)
- Code blocks
- Lists
- And more...

## Subheadings Work Too

Regular Markdown features are fully supported.
```

### Case Study Example

Create `content/case-studies/saas-turnaround.mdx`:

```mdx
---
title: "SaaS Turnaround: From Stalled to Scale"
description: "How we 3x'd revenue in 18 months by fixing the fundamentals."
date: "2024-01-15"
sector: "b2b-saas"
metrics: ["3x Revenue Growth", "40% Churn Reduction", "2x Deal Size"]
tags: ["growth", "saas", "turnaround"]
featured: true
draft: false
---

## The Challenge

[Content describing the initial situation...]

## The Approach

[Content describing what was done...]

## Results

[Content describing outcomes...]
```

### Podcast Example

Create `content/podcasts/growth-conversation.mdx`:

```mdx
---
title: "Building Growth Systems That Scale"
description: "A deep dive into sustainable growth strategies."
date: "2024-01-10"
show: "The Operator Podcast"
youtubeId: "abc123xyz"
spotifyUrl: "https://open.spotify.com/episode/..."
appleUrl: "https://podcasts.apple.com/..."
duration: "52 min"
topics: ["growth", "systems", "scale"]
draft: false
---

## Episode Summary

In this episode, we discuss...

## Key Takeaways

1. First takeaway
2. Second takeaway
3. Third takeaway

## Resources Mentioned

- [Resource 1](https://...)
- [Resource 2](https://...)
```

## Component Usage

### PageShell

Wrapper for standard pages with title and description:

```tsx
import { PageShell } from "@/components/layout/page-shell";

export default function MyPage() {
  return (
    <PageShell
      title="Page Title"
      description="Optional description text"
    >
      {/* Page content */}
    </PageShell>
  );
}
```

### Content Cards

```tsx
import { EssayCard } from "@/components/content/essay-card";
import { CaseStudyCard } from "@/components/content/case-study-card";
import { PodcastCard } from "@/components/content/podcast-card";

// Essay Card
<EssayCard
  title={essay.title}
  description={essay.description}
  date={essay.date}
  slug={essay.slug}
  tags={essay.tags}
  featured={essay.featured}
/>

// Case Study Card
<CaseStudyCard
  title={caseStudy.title}
  description={caseStudy.description}
  slug={caseStudy.slug}
  sector={caseStudy.sector}
  metrics={caseStudy.metrics}
  featured={caseStudy.featured}
/>

// Podcast Card
<PodcastCard
  title={podcast.title}
  description={podcast.description}
  date={podcast.date}
  slug={podcast.slug}
  show={podcast.show}
  duration={podcast.duration}
  topics={podcast.topics}
/>
```

### MDX Rendering

```tsx
import { Mdx } from "@/lib/mdx";

// Render compiled MDX content
<Mdx code={essay.body} />
```

### UI Components (shadcn/ui)

```tsx
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Pill } from "@/components/ui/pill";

// Button variants
<Button>Default</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// Container sizes
<Container>Default width</Container>
<Container size="narrow">Narrow (for reading)</Container>

// Pill (tag/badge)
<Pill>Tag Name</Pill>
<Pill href="/tags/growth">Linked Tag</Pill>
```

## Key Configuration Files

### `velite.config.ts`
- Content collection definitions
- Zod schemas for validation
- Output directory configuration
- MDX plugin configuration

### `next.config.mjs`
- VeliteWebpackPlugin integration
- Webpack mode forced (not Turbopack)

### `tsconfig.json`
- `#site/content` path alias pointing to `.velite/`
- Standard Next.js TypeScript configuration

### `lib/site-config.ts`
- Site metadata (name, URL, description)
- Author information
- Navigation structure
- Social links

### `app/globals.css`
- Brand color CSS variables
- Tailwind CSS v4 configuration
- shadcn/ui theme mapping

## Differences from Contentlayer

| Aspect | Contentlayer | Velite |
|--------|--------------|--------|
| Schema Definition | `defineDocumentType` | `defineCollection` with Zod |
| Import Path | `contentlayer/generated` | `#site/content` (configurable) |
| Collection Naming | `allEssays` | `essays` |
| MDX Body Access | `essay.body.code` | `essay.body` |
| Build Integration | Config wrapper | Webpack plugin |
| Output Directory | `.contentlayer/` | `.velite/` |
| CLI | Separate `contentlayer build` | Built into webpack |

## Future Integration Points

### HubSpot Contact Form

Current implementation in `app/api/contact/route.ts` logs to console. To integrate:

1. Install HubSpot client: `npm install @hubspot/api-client`
2. Add environment variables:
   ```env
   HUBSPOT_API_KEY=your-api-key
   HUBSPOT_PORTAL_ID=your-portal-id
   ```
3. Update the API route to submit to HubSpot Forms API

### Analytics

Options for future implementation:
- Vercel Analytics (simplest for Vercel deployment)
- Plausible (privacy-focused)
- Google Analytics 4

Add to `app/layout.tsx` or via `next/script`.

### Newsletter Subscription

Options:
- ConvertKit
- Buttondown
- Mailchimp

Create a subscription component and API route.

## Troubleshooting

### Content Not Updating

1. Delete `.velite/` directory
2. Restart dev server: `npm run dev`

### Type Errors After Schema Change

1. Delete `.velite/` directory
2. Run build: `npm run build`
3. TypeScript should pick up new types

### MDX Syntax Errors

Velite will show errors during build. Check:
- Frontmatter YAML syntax
- MDX component imports
- JSX syntax in MDX files

### Build Hanging

If build hangs (shouldn't happen with Velite, but if it does):
1. Check for infinite loops in content
2. Try with `--verbose` flag
3. Check Node.js version compatibility

## Scripts Reference

```bash
npm run dev      # Start development server with hot reload
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```
