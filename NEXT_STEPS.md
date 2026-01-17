# Next Steps & Incomplete Items

This document tracks incomplete items, known issues, and future enhancements for the Jay Kimelman website.

## Immediate TODOs (Before Launch)

### 1. OG Image
**Priority: High**

Create a default Open Graph image for social sharing.

- [ ] Create `/public/og-image.png` (1200x630px recommended)
- [ ] Design should include name, tagline, brand colors
- [ ] Test with Twitter Card Validator and Facebook Sharing Debugger

### 2. Contact Form Integration
**Priority: High**

The contact form currently logs to console. Needs backend integration.

**Location:** `app/api/contact/route.ts`

**Options:**
1. **HubSpot** (recommended for CRM integration)
   - Install: `npm install @hubspot/api-client`
   - Add env vars: `HUBSPOT_API_KEY`, `HUBSPOT_PORTAL_ID`
   - Submit to HubSpot Forms API

2. **Resend** (simple email delivery)
   - Install: `npm install resend`
   - Add env var: `RESEND_API_KEY`
   - Send email notification on form submit

3. **Custom** (database storage)
   - Use existing Supabase setup
   - Store submissions in database table

### 3. Favicon & App Icons
**Priority: Medium**

- [ ] Create `/public/favicon.ico`
- [ ] Create `/public/apple-touch-icon.png` (180x180)
- [ ] Create `/public/icon-192.png` and `/public/icon-512.png` for PWA
- [ ] Update `app/layout.tsx` with icon metadata if needed

### 4. Real Content
**Priority: High**

Replace placeholder content with real content:

- [ ] Update `/app/page.tsx` homepage with real intro
- [ ] Update `/app/start-here/page.tsx` with actual start here content
- [ ] Update `/app/philosophy/page.tsx` with actual philosophy
- [ ] Update `/app/where-i-build/page.tsx` with current ventures
- [ ] Update `/app/about/page.tsx` with real bio
- [ ] Add real essays to `content/essays/`
- [ ] Add real case studies to `content/case-studies/`
- [ ] Add real podcasts to `content/podcasts/`

---

## Future Enhancements

### Analytics Integration
**Priority: Medium**

Options:
- **Vercel Analytics** - Simplest for Vercel deployment
- **Plausible** - Privacy-focused, no cookies
- **Google Analytics 4** - Most feature-rich

Implementation:
```tsx
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

// Add inside body:
<Analytics />
```

### Newsletter Subscription
**Priority: Medium**

Add email capture component for newsletter signups.

**Recommended services:**
- ConvertKit (creator-focused)
- Buttondown (simple, developer-friendly)
- Mailchimp (established, free tier)

**Implementation locations:**
- Footer component
- Dedicated newsletter page
- End of essays (inline CTA)

### Search Functionality
**Priority: Low**

Options for content search:
- **Pagefind** - Static site search, runs at build time
- **Algolia** - Hosted search service
- **Custom** - Filter content client-side (works for small sites)

### Comments System
**Priority: Low**

Options for article comments:
- **Giscus** - GitHub Discussions-backed (developer audience)
- **Disqus** - Established, has ads on free tier
- **Custom** - Build with Supabase

### Reading Time Estimate
**Priority: Low**

Add reading time to essays/articles.

```typescript
// In velite.config.ts, add to essay transform:
const wordsPerMinute = 200;
const wordCount = data.body.split(/\s+/).length;
const readingTime = Math.ceil(wordCount / wordsPerMinute);
return { ...data, readingTime };
```

### Table of Contents
**Priority: Low**

Auto-generate TOC from MDX headings for longer articles.

Would require:
- Rehype plugin for heading extraction
- TOC component with smooth scroll

### Code Syntax Highlighting
**Priority: Low**

If adding code snippets to essays:
- Add `rehype-prism-plus` or `rehype-shiki` to velite.config.ts
- Add code block styles to globals.css

### Dark/Light Mode Toggle
**Priority: Very Low**

Site is currently dark-only. If adding light mode:
- Add toggle component
- Create light theme variables in globals.css
- Use `next-themes` for persistence

---

## Known Issues

### 1. Webpack Cache Warnings
**Severity: Low (cosmetic)**

During build, you may see:
```
[webpack.cache.PackFileCacheStrategy/webpack.FileSystemInfo] Parsing of .../velite/dist/chunk-4HFW4XPZ.js for build dependencies failed
```

This is a Velite/webpack compatibility quirk. It doesn't affect the build output and can be safely ignored.

### 2. Multiple Lockfile Warning
**Severity: Low (cosmetic)**

Next.js may warn about detecting multiple lockfiles. This happens if there's a package-lock.json in a parent directory. Doesn't affect functionality.

### 3. Supabase Not Configured
**Severity: Medium**

Supabase client is installed but not configured. The contact form API route imports it but doesn't use it. Either:
- Configure Supabase for contact form storage
- Remove Supabase if not needed

---

## Technical Debt

### 1. Remove Unused Supabase Setup
If not using Supabase, remove:
- `@supabase/ssr` and `@supabase/supabase-js` from package.json
- Any Supabase utility files (if created)

### 2. Consider Server Components for MDX
Current MDX rendering is client-side. Could be optimized to server components using `@mdx-js/mdx` directly, but current approach works fine for this scale.

### 3. Image Optimization
When adding images to content:
- Use Next.js Image component
- Consider adding a custom image MDX component
- Set up image optimization pipeline

---

## Deployment Checklist

Before deploying to production:

- [ ] Create OG image
- [ ] Create favicon and app icons
- [ ] Configure contact form backend
- [ ] Add real content
- [ ] Update `lib/site-config.ts` with final URLs
- [ ] Set up analytics
- [ ] Test all pages
- [ ] Run Lighthouse audit
- [ ] Test social sharing (Twitter, LinkedIn)
- [ ] Submit sitemap to Google Search Console

---

## Session Recovery Notes

If you need to resume development after `/clear` and `/init`:

1. **Read this file first** for context on what's done and what's pending
2. **Read PROJECT_README.md** for tech stack and architecture overview
3. **Read DEVELOPMENT.md** for development workflow
4. **Key files to understand:**
   - `velite.config.ts` - Content schemas and collections
   - `lib/site-config.ts` - Site configuration
   - `app/globals.css` - Brand colors (lines 62-71)

The site builds and runs successfully. All core pages and content infrastructure are complete. Main work remaining is content creation and integrations (analytics, contact form, newsletter).
