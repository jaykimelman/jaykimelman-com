import { MetadataRoute } from "next";
import { essays, caseStudies, podcasts } from "#site/content";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  // Static pages
  const staticPages = [
    "",
    "/start-here",
    "/philosophy",
    "/essays",
    "/case-studies",
    "/podcasts",
    "/where-i-build",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Essays
  const essayPages = essays
    .filter((essay) => !essay.draft)
    .map((essay) => ({
      url: `${baseUrl}${essay.url}`,
      lastModified: new Date(essay.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  // Case Studies
  const caseStudyPages = caseStudies
    .filter((cs) => !cs.draft)
    .map((cs) => ({
      url: `${baseUrl}${cs.url}`,
      lastModified: new Date(cs.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  // Podcasts
  const podcastPages = podcasts
    .filter((podcast) => !podcast.draft)
    .map((podcast) => ({
      url: `${baseUrl}${podcast.url}`,
      lastModified: new Date(podcast.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [...staticPages, ...essayPages, ...caseStudyPages, ...podcastPages];
}
