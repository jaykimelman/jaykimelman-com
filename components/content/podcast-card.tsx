import Link from "next/link";
import { format } from "date-fns";
import { Play } from "lucide-react";
import { Pill } from "@/components/ui/pill";

interface PodcastCardProps {
  title: string;
  description: string;
  date: string;
  slug: string;
  show: string;
  duration?: string;
  topics?: string[];
}

export function PodcastCard({
  title,
  description,
  date,
  slug,
  show,
  duration,
  topics = [],
}: PodcastCardProps) {
  return (
    <article className="group relative">
      <Link href={`/podcasts/${slug}`} className="block">
        <div className="flex flex-col gap-4 p-6 rounded-lg border border-brand-border bg-brand-surface hover:border-brand-accent/50 transition-colors">
          <div className="flex items-center justify-between">
            <Pill>{show}</Pill>
            <div className="flex items-center gap-2 text-sm text-brand-text-muted">
              {duration && <span>{duration}</span>}
              <Play className="h-4 w-4 text-brand-accent" />
            </div>
          </div>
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
          {topics.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {topics.slice(0, 3).map((topic) => (
                <Pill key={topic}>{topic}</Pill>
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
