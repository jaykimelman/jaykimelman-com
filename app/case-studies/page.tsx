import { Metadata } from "next";
import { caseStudies } from "#site/content";
import { compareDesc } from "date-fns";
import { PageShell } from "@/components/layout/page-shell";
import { CaseStudyCard } from "@/components/content/case-study-card";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Anonymized breakdowns of real growth challenges. The messy details, what worked, what didn't.",
};

const sectorOrder = [
  "b2b-saas",
  "fintech",
  "ecommerce",
  "healthcare",
  "media",
  "other",
];

const sectorLabels: Record<string, string> = {
  "b2b-saas": "B2B SaaS",
  "ecommerce": "E-commerce",
  "fintech": "Fintech",
  "healthcare": "Healthcare",
  "media": "Media",
  "other": "Other",
};

export default function CaseStudiesPage() {
  const sortedCaseStudies = caseStudies
    .filter((cs) => !cs.draft)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)));

  // Group by sector
  const grouped = sortedCaseStudies.reduce(
    (acc, cs) => {
      const sector = cs.sector;
      if (!acc[sector]) {
        acc[sector] = [];
      }
      acc[sector].push(cs);
      return acc;
    },
    {} as Record<string, typeof sortedCaseStudies>
  );

  // Sort sectors by predefined order
  const sortedSectors = Object.keys(grouped).sort(
    (a, b) => sectorOrder.indexOf(a) - sectorOrder.indexOf(b)
  );

  return (
    <PageShell
      title="Case Studies"
      description="Anonymized breakdowns of real growth challenges. The messy details, what worked, what didn't."
    >
      {sortedCaseStudies.length === 0 ? (
        <div className="text-brand-text-muted text-center py-12 border border-dashed border-brand-border rounded-lg">
          Case studies coming soon. Check back later.
        </div>
      ) : (
        <div className="space-y-16">
          {sortedSectors.map((sector) => (
            <section key={sector}>
              <h2 className="text-xl font-semibold text-brand-text-primary mb-6">
                {sectorLabels[sector] || sector}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {grouped[sector].map((caseStudy) => (
                  <CaseStudyCard
                    key={caseStudy.slug}
                    title={caseStudy.title}
                    description={caseStudy.description}
                    slug={caseStudy.slug}
                    sector={caseStudy.sector}
                    metrics={caseStudy.metrics}
                    featured={caseStudy.featured}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </PageShell>
  );
}
