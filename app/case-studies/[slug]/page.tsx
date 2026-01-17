import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudies } from "#site/content";
import { format } from "date-fns";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Pill } from "@/components/ui/pill";
import { Mdx } from "@/lib/mdx";
import { generateArticleMetadata, generateJsonLd } from "@/lib/seo";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

const sectorLabels: Record<string, string> = {
  "b2b-saas": "B2B SaaS",
  "ecommerce": "E-commerce",
  "fintech": "Fintech",
  "healthcare": "Healthcare",
  "media": "Media",
  "other": "Other",
};

async function getCaseStudyFromParams(params: CaseStudyPageProps["params"]) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((cs) => cs.slug === slug);

  if (!caseStudy || caseStudy.draft) {
    return null;
  }

  return caseStudy;
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const caseStudy = await getCaseStudyFromParams(params);

  if (!caseStudy) {
    return {};
  }

  return generateArticleMetadata({
    title: caseStudy.title,
    description: caseStudy.description,
    image: caseStudy.image,
    publishedTime: caseStudy.date,
    tags: caseStudy.tags,
    pathname: caseStudy.url,
  });
}

export async function generateStaticParams() {
  return caseStudies
    .filter((cs) => !cs.draft)
    .map((caseStudy) => ({
      slug: caseStudy.slug,
    }));
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const caseStudy = await getCaseStudyFromParams(params);

  if (!caseStudy) {
    notFound();
  }

  const jsonLd = generateJsonLd({
    title: caseStudy.title,
    description: caseStudy.description,
    pathname: caseStudy.url,
    type: "Article",
    datePublished: caseStudy.date,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="flex-1">
        <Container size="narrow" className="py-16 md:py-24">
          {/* Back link */}
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm text-brand-text-muted hover:text-brand-accent mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Case Studies
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Pill>{sectorLabels[caseStudy.sector] || caseStudy.sector}</Pill>
              <time
                dateTime={caseStudy.date}
                className="text-sm text-brand-text-muted"
              >
                {format(new Date(caseStudy.date), "MMMM d, yyyy")}
              </time>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-text-primary">
              {caseStudy.title}
            </h1>
            <p className="mt-4 text-xl text-brand-text-muted">
              {caseStudy.description}
            </p>

            {/* Metrics */}
            {caseStudy.metrics && caseStudy.metrics.length > 0 && (
              <div className="mt-8 p-6 rounded-lg border border-brand-border bg-brand-surface">
                <h2 className="text-sm font-medium text-brand-text-muted uppercase tracking-wider mb-4">
                  Key Results
                </h2>
                <div className="flex flex-wrap gap-6">
                  {caseStudy.metrics.map((metric, i) => (
                    <span
                      key={i}
                      className="text-xl font-semibold text-brand-accent"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </header>

          {/* Content */}
          <Mdx code={caseStudy.body} />
        </Container>
      </main>
    </>
  );
}
