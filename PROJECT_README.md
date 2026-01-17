# Jay Kimelman Personal Website

A personal website for Jay Kimelman - operator, investor, and writer. Built with Next.js 16 and Velite for type-safe MDX content management.

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.1.3 | React framework with App Router |
| React | 19.2.3 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first styling |
| Velite | 0.3.1 | MDX content management with Zod schemas |
| shadcn/ui | Latest | UI component library |
| date-fns | 4.1.0 | Date formatting |
| Lucide React | 0.562.0 | Icon library |

## Why Velite Over Contentlayer

Contentlayer2 was initially chosen but **hung indefinitely during builds** with Next.js 16 and Node.js 22. After extensive troubleshooting, we migrated to Velite because:

1. **Active Maintenance**: Velite is actively maintained and compatible with modern Node.js
2. **Similar DX**: Same developer experience - Zod schemas, type-safe content, MDX support
3. **Webpack Integration**: Direct webpack plugin instead of CLI wrapper (more reliable)
4. **Better Build Performance**: Velite builds content in ~250ms vs Contentlayer's issues

## Project Structure

```
jaykimelman-com/
├── app/                      # Next.js App Router pages
│   ├── essays/               # Essays listing and individual pages
│   │   ├── page.tsx          # Essays index
│   │   ├── [slug]/page.tsx   # Individual essay
│   │   └── rss.xml/route.ts  # RSS feed
│   ├── case-studies/         # Case studies listing and pages
│   ├── podcasts/             # Podcasts listing and pages
│   ├── tags/[tag]/           # Tag-filtered essay pages
│   ├── api/contact/          # Contact form API route
│   ├── globals.css           # Brand colors and Tailwind config
│   ├── layout.tsx            # Root layout with header/footer
│   └── [static pages]/       # start-here, philosophy, about, etc.
├── components/
│   ├── content/              # Content display components
│   │   ├── essay-card.tsx
│   │   ├── case-study-card.tsx
│   │   ├── podcast-card.tsx
│   │   └── prose.tsx         # MDX prose styling
│   ├── forms/
│   │   └── contact-form.tsx
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   └── page-shell.tsx    # Reusable page wrapper
│   ├── navigation/
│   │   └── main-nav.tsx
│   └── ui/                   # shadcn/ui components
├── content/                  # MDX content files
│   ├── essays/               # Essay MDX files
│   ├── case-studies/         # Case study MDX files
│   └── podcasts/             # Podcast MDX files
├── lib/
│   ├── mdx.tsx               # MDX rendering component
│   ├── seo.ts                # SEO metadata helpers
│   ├── site-config.ts        # Site configuration
│   └── utils.ts              # Utility functions (cn)
├── .velite/                  # Generated content (gitignored)
├── velite.config.ts          # Content schemas and collections
├── next.config.mjs           # Next.js config with Velite plugin
└── tsconfig.json             # TypeScript config with #site/content alias
```

## Quick Start

```bash
# Install dependencies
npm install

# Start development server (Velite builds automatically)
npm run dev

# Production build
npm run build

# Start production server
npm start
```

## Key Files

### `velite.config.ts`
Defines three content collections with Zod schemas:
- **essays**: Blog posts with tags, featured flag, draft status
- **caseStudies**: Business case studies with sector classification and metrics
- **podcasts**: Podcast episodes with show name, platform links, duration

### `lib/site-config.ts`
Central configuration for:
- Site metadata (name, description, URL)
- Author information
- Navigation structure
- Social links

### `lib/seo.ts`
SEO helpers for generating:
- Page metadata (Open Graph, Twitter cards)
- Article metadata (for content pages)
- JSON-LD structured data

### `lib/mdx.tsx`
Client-side MDX rendering using react/jsx-runtime. Wraps content in the Prose component for consistent typography.

### `app/globals.css`
Brand color system using CSS custom properties. Dark-only design with "Velocity Blue" accent color.

## Brand Colors (Velocity Blue Theme)

| Variable | Value | Usage |
|----------|-------|-------|
| `--brand-bg` | `#050608` | Page background |
| `--brand-surface` | `#0C0F12` | Card backgrounds |
| `--brand-surface-alt` | `#151921` | Secondary surfaces |
| `--brand-border` | `#2B3240` | Borders |
| `--brand-accent` | `#1B75BC` | Primary accent (links, buttons) |
| `--brand-accent-hover` | `#2C8ED6` | Accent hover state |
| `--brand-accent-soft` | `rgba(27,117,188,0.15)` | Subtle accent backgrounds |
| `--brand-text-primary` | `#F9FAFB` | Primary text |
| `--brand-text-muted` | `#9CA3AF` | Secondary text |

Use via Tailwind: `bg-brand-bg`, `text-brand-accent`, `border-brand-border`, etc.

## Content Workflow

### Adding a New Essay

1. Create `content/essays/your-slug.mdx`
2. Add frontmatter:
   ```yaml
   ---
   title: "Your Essay Title"
   description: "A brief description for SEO and cards"
   date: "2024-01-15"
   tags: ["growth", "operations"]
   featured: false
   draft: false
   ---
   ```
3. Write MDX content below frontmatter
4. Run `npm run dev` - Velite auto-rebuilds

### Adding a Case Study

1. Create `content/case-studies/your-slug.mdx`
2. Add frontmatter:
   ```yaml
   ---
   title: "Case Study Title"
   description: "Brief description"
   date: "2024-01-15"
   sector: "b2b-saas"  # b2b-saas | ecommerce | fintech | healthcare | media | other
   metrics: ["2x Revenue Growth", "50% Cost Reduction"]
   featured: false
   draft: false
   ---
   ```

### Adding a Podcast

1. Create `content/podcasts/your-slug.mdx`
2. Add frontmatter:
   ```yaml
   ---
   title: "Podcast Episode Title"
   description: "Episode description"
   date: "2024-01-15"
   show: "The Growth Show"
   youtubeId: "dQw4w9WgXcQ"  # optional
   spotifyUrl: "https://spotify.com/..."  # optional
   appleUrl: "https://podcasts.apple.com/..."  # optional
   duration: "45 min"  # optional
   topics: ["growth", "startups"]
   draft: false
   ---
   ```

## Velite Build Process

1. **Webpack Plugin**: VeliteWebpackPlugin in `next.config.mjs` triggers Velite before compilation
2. **Content Processing**: Velite reads MDX files from `content/` based on patterns in `velite.config.ts`
3. **Type Generation**: Generates TypeScript types in `.velite/index.d.ts`
4. **Data Export**: Exports `essays`, `caseStudies`, `podcasts` arrays from `.velite/index.js`
5. **Import**: Components import from `#site/content` (aliased in tsconfig.json)

### Triggering Rebuilds
- **Development**: Velite watches files and rebuilds automatically
- **Manual**: Delete `.velite/` and run `npm run dev` or `npm run build`

## Known Issues

1. **Webpack cache warnings**: Velite triggers benign cache invalidation warnings during build (can be ignored)
2. **Multiple lockfile warning**: Next.js detects parent directory lockfile (cosmetic, doesn't affect build)

## TODO / Future Work

1. **HubSpot Integration**: Contact form currently logs to console - needs HubSpot API integration
2. **Analytics**: Add Vercel Analytics or similar
3. **OG Images**: Create `/public/og-image.png` for social sharing
4. **Newsletter**: Add email subscription component
5. **Search**: Consider adding content search functionality
6. **Comments**: Potential integration with Giscus or similar
7. **Content**: Add more essays, case studies, and podcasts
8. **Testing**: Add E2E tests with Playwright

## Deployment

Optimized for Vercel deployment:
1. Connect GitHub repository to Vercel
2. Framework preset: Next.js (auto-detected)
3. Build command: `npm run build`
4. No additional configuration needed

Environment variables needed for production:
- None currently (contact form needs HubSpot keys when implemented)

## License

Private - All rights reserved
