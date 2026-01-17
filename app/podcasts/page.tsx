import { Metadata } from "next";
import { podcasts } from "#site/content";
import { compareDesc } from "date-fns";
import { PageShell } from "@/components/layout/page-shell";
import { PodcastCard } from "@/components/content/podcast-card";

export const metadata: Metadata = {
  title: "Podcasts",
  description:
    "Long-form conversations about building, growth, and the operator mindset.",
};

export default function PodcastsPage() {
  const sortedPodcasts = podcasts
    .filter((podcast) => !podcast.draft)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)));

  return (
    <PageShell
      title="Podcasts"
      description="Long-form conversations about building, growth, and the operator mindset. Deep dives for your commute."
    >
      {sortedPodcasts.length === 0 ? (
        <div className="text-brand-text-muted text-center py-12 border border-dashed border-brand-border rounded-lg">
          Podcasts coming soon. Check back later.
        </div>
      ) : (
        <div className="grid gap-6">
          {sortedPodcasts.map((podcast) => (
            <PodcastCard
              key={podcast.slug}
              title={podcast.title}
              description={podcast.description}
              date={podcast.date}
              slug={podcast.slug}
              show={podcast.show}
              duration={podcast.duration}
              topics={podcast.topics}
            />
          ))}
        </div>
      )}
    </PageShell>
  );
}
