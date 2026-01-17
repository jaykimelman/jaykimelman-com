/**
 * SEO Utilities
 * =============
 * Helper functions for generating SEO metadata, Open Graph tags,
 * Twitter cards, and JSON-LD structured data.
 *
 * These functions are designed to work with Next.js App Router's
 * Metadata API and produce consistent SEO markup across all pages.
 *
 * @see https://nextjs.org/docs/app/building-your-application/optimizing/metadata
 */

import { Metadata } from "next";
import { siteConfig } from "./site-config";

interface SEOProps {
  /** Page title (will be appended with site name) */
  title?: string;
  /** Meta description for SEO */
  description?: string;
  /** Open Graph image URL (defaults to /og-image.png) */
  image?: string;
  /** Set to true to add noindex, nofollow robots directive */
  noIndex?: boolean;
  /** URL pathname for canonical URL (e.g., "/essays/my-post") */
  pathname?: string;
}

/**
 * Generate standard page metadata
 *
 * Creates a complete Metadata object for Next.js including:
 * - Title (with site name suffix)
 * - Description
 * - Canonical URL
 * - Open Graph tags
 * - Twitter card tags
 * - Robots directives
 *
 * @example
 * // In a page.tsx:
 * export const metadata = generateMetadata({
 *   title: "About",
 *   description: "Learn more about Jay Kimelman",
 *   pathname: "/about",
 * });
 */
export function generateMetadata({
  title,
  description,
  image,
  noIndex = false,
  pathname = "",
}: SEOProps = {}): Metadata {
  // Combine page title with site name, or use default
  const metaTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.title;

  const metaDescription = description || siteConfig.description;
  const metaImage = image || `${siteConfig.url}/og-image.png`;
  const url = `${siteConfig.url}${pathname}`;

  return {
    title: metaTitle,
    description: metaDescription,

    // Base URL for resolving relative URLs in metadata
    metadataBase: new URL(siteConfig.url),

    // Canonical URL to prevent duplicate content issues
    alternates: {
      canonical: url,
    },

    // Open Graph metadata (Facebook, LinkedIn, etc.)
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: metaImage,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
      locale: "en_US",
      type: "website",
    },

    // Twitter card metadata
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [metaImage],
      creator: siteConfig.author.twitter,
    },

    // Robots directives
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
  };
}

/**
 * Generate article-specific metadata
 *
 * Extends standard metadata with article-specific Open Graph properties:
 * - type: "article" instead of "website"
 * - publishedTime
 * - modifiedTime
 * - authors
 * - tags
 *
 * Use this for essays, case studies, podcasts, and other content pages.
 *
 * @example
 * // In essays/[slug]/page.tsx:
 * export async function generateMetadata({ params }) {
 *   const essay = await getEssay(params.slug);
 *   return generateArticleMetadata({
 *     title: essay.title,
 *     description: essay.description,
 *     publishedTime: essay.date,
 *     tags: essay.tags,
 *     pathname: essay.url,
 *   });
 * }
 */
export function generateArticleMetadata({
  title,
  description,
  image,
  publishedTime,
  modifiedTime,
  tags,
  pathname = "",
}: SEOProps & {
  /** ISO date string for article publication date */
  publishedTime?: string;
  /** ISO date string for last modification (optional) */
  modifiedTime?: string;
  /** Article tags/categories */
  tags?: string[];
}): Metadata {
  // Start with standard metadata
  const baseMetadata = generateMetadata({
    title,
    description,
    image,
    pathname,
  });

  return {
    ...baseMetadata,
    openGraph: {
      ...baseMetadata.openGraph,
      type: "article",
      publishedTime,
      modifiedTime,
      authors: [siteConfig.author.name],
      tags,
    },
  };
}

/**
 * Generate JSON-LD structured data
 *
 * Creates Schema.org structured data for better search engine understanding.
 * Supports WebPage, Article, and Person types.
 *
 * JSON-LD should be injected into the page via a <script type="application/ld+json"> tag.
 *
 * @example
 * // In a page component:
 * const jsonLd = generateJsonLd({
 *   title: essay.title,
 *   description: essay.description,
 *   pathname: essay.url,
 *   type: "Article",
 *   datePublished: essay.date,
 * });
 *
 * return (
 *   <>
 *     <script
 *       type="application/ld+json"
 *       dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
 *     />
 *     {/* page content *\/}
 *   </>
 * );
 */
export function generateJsonLd({
  title,
  description,
  pathname = "",
  type = "WebPage",
  datePublished,
  dateModified,
}: {
  title: string;
  description: string;
  pathname?: string;
  type?: "WebPage" | "Article" | "Person";
  datePublished?: string;
  dateModified?: string;
}) {
  const url = `${siteConfig.url}${pathname}`;

  // Base JSON-LD structure
  const baseJsonLd = {
    "@context": "https://schema.org",
    "@type": type,
    name: title,
    description,
    url,
  };

  // Add article-specific properties
  if (type === "Article") {
    return {
      ...baseJsonLd,
      author: {
        "@type": "Person",
        name: siteConfig.author.name,
        url: siteConfig.url,
      },
      datePublished,
      dateModified: dateModified || datePublished,
      publisher: {
        "@type": "Person",
        name: siteConfig.author.name,
        url: siteConfig.url,
      },
    };
  }

  return baseJsonLd;
}
