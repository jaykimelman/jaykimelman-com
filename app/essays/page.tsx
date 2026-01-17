import { Metadata } from "next";
import { essays } from "#site/content";
import { compareDesc } from "date-fns";
import { PageShell } from "@/components/layout/page-shell";
import { EssayCard } from "@/components/content/essay-card";

export const metadata: Metadata = {
  title: "Essays",
  description:
    "Deep dives on growth, product, leadership, and the craft of building companies. No fluff—just lessons from the trenches.",
};

export default function EssaysPage() {
  const sortedEssays = essays
    .filter((essay) => !essay.draft)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)));

  return (
    <PageShell
      title="Essays"
      description="Deep dives on growth, product, leadership, and the craft of building. No fluff—just lessons from the trenches."
    >
      {sortedEssays.length === 0 ? (
        <div className="text-brand-text-muted text-center py-12 border border-dashed border-brand-border rounded-lg">
          Essays coming soon. Check back later.
        </div>
      ) : (
        <div className="grid gap-6">
          {sortedEssays.map((essay) => (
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
      )}
    </PageShell>
  );
}
