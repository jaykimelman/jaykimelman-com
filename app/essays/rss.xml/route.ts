import { essays } from "#site/content";
import { compareDesc } from "date-fns";
import { siteConfig } from "@/lib/site-config";

export async function GET() {
  const sortedEssays = essays
    .filter((essay) => !essay.draft)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)));

  const feedItems = sortedEssays
    .map(
      (essay) => `
    <item>
      <title><![CDATA[${essay.title}]]></title>
      <link>${siteConfig.url}${essay.url}</link>
      <guid isPermaLink="true">${siteConfig.url}${essay.url}</guid>
      <description><![CDATA[${essay.description}]]></description>
      <pubDate>${new Date(essay.date).toUTCString()}</pubDate>
      ${essay.tags?.map((tag) => `<category>${tag}</category>`).join("\n      ") || ""}
    </item>`
    )
    .join("");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteConfig.name} - Essays</title>
    <link>${siteConfig.url}/essays</link>
    <description>${siteConfig.description}</description>
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteConfig.url}/essays/rss.xml" rel="self" type="application/rss+xml"/>
    <managingEditor>${siteConfig.author.email} (${siteConfig.author.name})</managingEditor>
    <webMaster>${siteConfig.author.email} (${siteConfig.author.name})</webMaster>
    ${feedItems}
  </channel>
</rss>`;

  return new Response(feed.trim(), {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
