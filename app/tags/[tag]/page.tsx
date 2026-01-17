import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { essays } from "#site/content";
import { compareDesc } from "date-fns";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { EssayCard } from "@/components/content/essay-card";

interface TagPageProps {
  params: Promise<{ tag: string }>;
}

async function getTagFromParams(params: TagPageProps["params"]) {
  const { tag } = await params;
  return decodeURIComponent(tag);
}

export async function generateMetadata({
  params,
}: TagPageProps): Promise<Metadata> {
  const tag = await getTagFromParams(params);

  return {
    title: `Essays tagged "${tag}"`,
    description: `All essays tagged with ${tag}`,
  };
}

export async function generateStaticParams() {
  const allTags = new Set<string>();

  essays
    .filter((essay) => !essay.draft)
    .forEach((essay) => {
      essay.tags?.forEach((tag) => allTags.add(tag));
    });

  return Array.from(allTags).map((tag) => ({
    tag: encodeURIComponent(tag),
  }));
}

export default async function TagPage({ params }: TagPageProps) {
  const tag = await getTagFromParams(params);

  const filteredEssays = essays
    .filter((essay) => !essay.draft && essay.tags?.includes(tag))
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)));

  if (filteredEssays.length === 0) {
    notFound();
  }

  return (
    <PageShell>
      <div className="mb-8">
        <Link
          href="/essays"
          className="inline-flex items-center gap-2 text-sm text-brand-text-muted hover:text-brand-accent mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          All Essays
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold text-brand-text-primary">
          Essays tagged &quot;{tag}&quot;
        </h1>
        <p className="mt-2 text-brand-text-muted">
          {filteredEssays.length} {filteredEssays.length === 1 ? "essay" : "essays"} found
        </p>
      </div>

      <div className="grid gap-6">
        {filteredEssays.map((essay) => (
          <EssayCard
            key={essay.slug}
            title={essay.title}
            description={essay.description}
            date={essay.date}
            slug={essay.slug}
            tags={essay.tags}
            featured={essay.featured}
          />
        ))}
      </div>
    </PageShell>
  );
}
