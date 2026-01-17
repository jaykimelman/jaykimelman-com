import Link from "next/link";
import { Pill } from "@/components/ui/pill";

interface CaseStudyCardProps {
  title: string;
  description: string;
  slug: string;
  sector: string;
  metrics?: string[];
  featured?: boolean;
}

const sectorLabels: Record<string, string> = {
  "b2b-saas": "B2B SaaS",
  "ecommerce": "E-commerce",
  "fintech": "Fintech",
  "healthcare": "Healthcare",
  "media": "Media",
  "other": "Other",
};

export function CaseStudyCard({
  title,
  description,
  slug,
  sector,
  metrics = [],
  featured = false,
}: CaseStudyCardProps) {
  return (
    <article className="group relative">
      <Link href={`/case-studies/${slug}`} className="block">
        <div className="flex flex-col gap-4 p-6 rounded-lg border border-brand-border bg-brand-surface hover:border-brand-accent/50 transition-colors h-full">
          <div className="flex items-center gap-2">
            <Pill>{sectorLabels[sector] || sector}</Pill>
            {featured && <Pill variant="accent">Featured</Pill>}
          </div>
          <h3 className="text-xl font-semibold text-brand-text-primary group-hover:text-brand-accent transition-colors">
            {title}
          </h3>
          <p className="text-brand-text-muted line-clamp-3 flex-1">
            {description}
          </p>
          {metrics.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-4 border-t border-brand-border">
              {metrics.slice(0, 3).map((metric, i) => (
                <span
                  key={i}
                  className="text-sm font-medium text-brand-accent"
                >
                  {metric}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
