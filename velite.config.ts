/**
 * Velite Configuration
 * ====================
 * This file defines the content collections for the site using Velite.
 * Velite reads MDX files from the content/ directory, validates frontmatter
 * against Zod schemas, compiles MDX to JavaScript, and generates TypeScript types.
 *
 * Key concepts:
 * - Collections: Groups of similar content (essays, case studies, podcasts)
 * - Schemas: Zod validation for frontmatter fields
 * - Transforms: Compute derived fields like slug and url
 *
 * Output is written to .velite/ and imported via "#site/content" alias.
 *
 * @see https://velite.js.org/
 */

import { defineConfig, defineCollection, s } from "velite";
import path from "path";

/**
 * Extract slug from file path
 * Velite's meta.path can contain the full path; we just want the filename without extension.
 * Example: "/Users/.../content/essays/my-post.mdx" -> "my-post"
 */
const getSlug = (filePath: string): string => {
  return path.basename(filePath, path.extname(filePath));
};

/**
 * Essays Collection
 * =================
 * Long-form written content (blog posts, articles, thoughts).
 *
 * File location: content/essays/*.mdx
 * URL pattern: /essays/{slug}
 *
 * Frontmatter fields:
 * - title: Essay title (required, max 99 chars)
 * - description: SEO description and card text (required, max 999 chars)
 * - date: Publication date in YYYY-MM-DD format (required)
 * - tags: Array of topic tags for filtering (optional, default: [])
 * - featured: Show prominently on homepage (optional, default: false)
 * - draft: Exclude from production build (optional, default: false)
 * - image: Custom OG image URL (optional)
 */
const essays = defineCollection({
  name: "Essay",
  pattern: "essays/**/*.mdx", // Glob pattern relative to content root
  schema: s
    .object({
      // Required frontmatter fields
      title: s.string().max(99),
      description: s.string().max(999),
      date: s.isodate(), // Validates and parses ISO date strings

      // Optional frontmatter fields with defaults
      tags: s.array(s.string()).default([]),
      featured: s.boolean().default(false),
      draft: s.boolean().default(false),
      image: s.string().optional(),

      // MDX body - compiled to JavaScript string
      body: s.mdx(),
    })
    .transform((data, { meta }) => {
      // Compute derived fields from file metadata
      const slug = getSlug(meta.path);
      return {
        ...data,
        slug, // Used for dynamic routing: /essays/[slug]
        url: `/essays/${slug}`, // Full URL path for links
      };
    }),
});

/**
 * Case Studies Collection
 * =======================
 * Anonymized business case studies showcasing real challenges and solutions.
 *
 * File location: content/case-studies/*.mdx
 * URL pattern: /case-studies/{slug}
 *
 * Frontmatter fields:
 * - title: Case study title (required)
 * - description: Brief summary (required)
 * - date: Publication date (required)
 * - sector: Business sector enum for categorization (required)
 * - metrics: Array of key results/achievements (optional, default: [])
 * - tags: Topic tags (optional, default: [])
 * - featured: Highlight on homepage (optional, default: false)
 * - draft: Exclude from production (optional, default: false)
 * - image: Custom OG image (optional)
 */
const caseStudies = defineCollection({
  name: "CaseStudy",
  pattern: "case-studies/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(99),
      description: s.string().max(999),
      date: s.isodate(),

      // Sector categorization - used for grouping on the listing page
      // Add new sectors here as needed
      sector: s.enum([
        "b2b-saas",
        "ecommerce",
        "fintech",
        "healthcare",
        "media",
        "other",
      ]),

      // Key metrics displayed as badges (e.g., "2x Revenue Growth")
      metrics: s.array(s.string()).default([]),

      tags: s.array(s.string()).default([]),
      featured: s.boolean().default(false),
      draft: s.boolean().default(false),
      image: s.string().optional(),
      body: s.mdx(),
    })
    .transform((data, { meta }) => {
      const slug = getSlug(meta.path);
      return {
        ...data,
        slug,
        url: `/case-studies/${slug}`,
      };
    }),
});

/**
 * Podcasts Collection
 * ===================
 * Podcast episode appearances and interviews.
 *
 * File location: content/podcasts/*.mdx
 * URL pattern: /podcasts/{slug}
 *
 * Frontmatter fields:
 * - title: Episode title (required)
 * - description: Episode description (required)
 * - date: Publication/air date (required)
 * - show: Podcast show name (required) - displayed as a badge
 * - youtubeId: YouTube video ID for embedding (optional)
 * - spotifyUrl: Spotify episode URL (optional)
 * - appleUrl: Apple Podcasts URL (optional)
 * - duration: Episode length, e.g., "45 min" (optional)
 * - topics: Topic tags similar to essay tags (optional, default: [])
 * - draft: Exclude from production (optional, default: false)
 * - image: Custom OG image (optional)
 */
const podcasts = defineCollection({
  name: "Podcast",
  pattern: "podcasts/**/*.mdx",
  schema: s
    .object({
      title: s.string().max(99),
      description: s.string().max(999),
      date: s.isodate(),

      // Required: podcast show name (displayed prominently)
      show: s.string(),

      // Platform links - all optional, displayed as buttons
      youtubeId: s.string().optional(), // Just the video ID, not full URL
      spotifyUrl: s.string().optional(), // Full Spotify episode URL
      appleUrl: s.string().optional(), // Full Apple Podcasts URL

      // Display metadata
      duration: s.string().optional(), // Free-form, e.g., "45 min", "1hr 20min"

      // Similar to tags but named "topics" for podcasts
      topics: s.array(s.string()).default([]),

      draft: s.boolean().default(false),
      image: s.string().optional(),
      body: s.mdx(),
    })
    .transform((data, { meta }) => {
      const slug = getSlug(meta.path);
      return {
        ...data,
        slug,
        url: `/podcasts/${slug}`,
      };
    }),
});

/**
 * Velite Configuration Export
 * ===========================
 * Defines global settings for content processing.
 */
export default defineConfig({
  // Root directory for content files (relative to project root)
  root: "content",

  // Output configuration
  output: {
    // Where to write generated JavaScript/TypeScript
    // Imported via "#site/content" alias defined in tsconfig.json
    data: ".velite",

    // Where to copy static assets referenced in MDX
    assets: "public/static",

    // Base URL path for assets
    base: "/static/",

    // Asset filename pattern with content hash for cache busting
    name: "[name]-[hash:6].[ext]",

    // Clean output directory before each build
    clean: true,
  },

  // Register all collections
  // These are exported as: import { essays, caseStudies, podcasts } from "#site/content"
  collections: { essays, caseStudies, podcasts },

  // MDX processing plugins
  // Add remark/rehype plugins here for custom MDX processing
  // Example: remarkGfm for GitHub Flavored Markdown, rehypePrism for syntax highlighting
  mdx: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});
