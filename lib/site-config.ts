/**
 * Site Configuration
 * ==================
 * Central configuration file for site-wide settings.
 * Used by SEO helpers, layout components, and metadata generation.
 *
 * Update these values when:
 * - Deploying to a new domain
 * - Changing site branding
 * - Modifying navigation structure
 * - Updating social links
 */

export const siteConfig = {
  /**
   * Site identity
   * Used in metadata, footer, and SEO
   */
  name: "Jay Kimelman",
  title: "Jay Kimelman | Operator & Investor",
  description:
    "Building, investing, and sharing lessons from the operator trenches. Essays on product, growth, and building companies that matter.",

  /**
   * Production URL (no trailing slash)
   * Used for:
   * - Canonical URLs
   * - Open Graph URLs
   * - RSS feed links
   * - Sitemap generation
   */
  url: "https://jaykimelman.com",

  /**
   * Author information
   * Used in:
   * - Article metadata (author attribution)
   * - RSS feed (managingEditor, webMaster)
   * - Twitter card creator
   * - JSON-LD structured data
   */
  author: {
    name: "Jay Kimelman",
    email: "jay@jaykimelman.com",
    twitter: "@jaykimelman", // Include @ prefix
  },

  /**
   * Social links
   * Used in footer and potentially in contact sections
   */
  links: {
    twitter: "https://twitter.com/jaykimelman",
    linkedin: "https://linkedin.com/in/jaykimelman",
  },

  /**
   * Main navigation
   * Rendered in the header component (components/layout/header.tsx)
   * Order matters - items appear in this order
   *
   * To add a new page:
   * 1. Create the page in app/
   * 2. Add entry here with title and href
   */
  nav: [
    { title: "Home", href: "/" },
    { title: "Start Here", href: "/start-here" },
    { title: "Philosophy", href: "/philosophy" },
    { title: "Essays", href: "/essays" },
    { title: "Case Studies", href: "/case-studies" },
    { title: "Where I Build", href: "/where-i-build" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
  ],

  /**
   * Footer navigation
   * Rendered in the footer component (components/layout/footer.tsx)
   * Typically a subset of main nav plus utility links (RSS, etc.)
   */
  footerNav: [
    { title: "Essays", href: "/essays" },
    { title: "Case Studies", href: "/case-studies" },
    { title: "RSS", href: "/essays/rss.xml" },
  ],
} as const;

/**
 * TypeScript type for navigation items
 * Useful for typing nav-related props in components
 *
 * @example
 * function NavLink({ item }: { item: NavItem }) {
 *   return <Link href={item.href}>{item.title}</Link>;
 * }
 */
export type NavItem = (typeof siteConfig.nav)[number];
