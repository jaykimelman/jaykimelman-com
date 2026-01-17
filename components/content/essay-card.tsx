import Link from "next/link";
import { format } from "date-fns";
import { Pill } from "@/components/ui/pill";

interface EssayCardProps {
  title: string;
  description: string;
  date: string;
  slug: string;
  tags?: string[];
  featured?: boolean;
}

export function EssayCard({
  title,
  description,
  date,
  slug,
  tags = [],
  featured = false,
}: EssayCardProps) {
  return (
    <article className="group relative">
      <Link href={`/essays/${slug}`} className="block">
        <div className="flex flex-col gap-3 p-6 rounded-lg border border-brand-border bg-brand-surface hover:border-brand-accent/50 transition-colors">
          {featured && (
            <Pill variant="accent" className="w-fit">Featured</Pill>
          )}
          <time
            dateTime={date}
            className="text-sm text-brand-text-muted"
          >
            {format(new Date(date), "MMMM d, yyyy")}
          </time>
          <h3 className="text-xl font-semibold text-brand-text-primary group-hover:text-brand-accent transition-colors">
            {title}
          </h3>
          <p className="text-brand-text-muted line-clamp-2">
            {description}
          </p>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {tags.slice(0, 3).map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
