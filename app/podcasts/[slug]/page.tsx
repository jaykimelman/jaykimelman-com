import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { podcasts } from "#site/content";
import { format } from "date-fns";
import { ArrowLeft, Clock, ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Pill } from "@/components/ui/pill";
import { Button } from "@/components/ui/button";
import { Mdx } from "@/lib/mdx";
import { generateArticleMetadata, generateJsonLd } from "@/lib/seo";

interface PodcastPageProps {
  params: Promise<{ slug: string }>;
}

async function getPodcastFromParams(params: PodcastPageProps["params"]) {
  const { slug } = await params;
  const podcast = podcasts.find((p) => p.slug === slug);

  if (!podcast || podcast.draft) {
    return null;
  }

  return podcast;
}

export async function generateMetadata({
  params,
}: PodcastPageProps): Promise<Metadata> {
  const podcast = await getPodcastFromParams(params);

  if (!podcast) {
    return {};
  }

  return generateArticleMetadata({
    title: podcast.title,
    description: podcast.description,
    image: podcast.image,
    publishedTime: podcast.date,
    tags: podcast.topics,
    pathname: podcast.url,
  });
}

export async function generateStaticParams() {
  return podcasts
    .filter((podcast) => !podcast.draft)
    .map((podcast) => ({
      slug: podcast.slug,
    }));
}

export default async function PodcastPage({ params }: PodcastPageProps) {
  const podcast = await getPodcastFromParams(params);

  if (!podcast) {
    notFound();
  }

  const jsonLd = generateJsonLd({
    title: podcast.title,
    description: podcast.description,
    pathname: podcast.url,
    type: "Article",
    datePublished: podcast.date,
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
            href="/podcasts"
            className="inline-flex items-center gap-2 text-sm text-brand-text-muted hover:text-brand-accent mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Podcasts
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Pill>{podcast.show}</Pill>
              {podcast.duration && (
                <span className="flex items-center gap-1 text-sm text-brand-text-muted">
                  <Clock className="h-4 w-4" />
                  {podcast.duration}
                </span>
              )}
            </div>
            <time
              dateTime={podcast.date}
              className="text-sm text-brand-text-muted"
            >
              {format(new Date(podcast.date), "MMMM d, yyyy")}
            </time>
            <h1 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-text-primary">
              {podcast.title}
            </h1>
            <p className="mt-4 text-xl text-brand-text-muted">
              {podcast.description}
            </p>

            {/* Topics */}
            {podcast.topics && podcast.topics.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {podcast.topics.map((topic) => (
                  <Pill key={topic}>{topic}</Pill>
                ))}
              </div>
            )}

            {/* Listen Links */}
            <div className="mt-8 flex flex-wrap gap-4">
              {podcast.youtubeId && (
                <Button asChild className="bg-brand-accent hover:bg-brand-accent-hover">
                  <a
                    href={`https://youtube.com/watch?v=${podcast.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Watch on YouTube
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              )}
              {podcast.spotifyUrl && (
                <Button asChild variant="outline" className="border-brand-border">
                  <a
                    href={podcast.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Listen on Spotify
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              )}
              {podcast.appleUrl && (
                <Button asChild variant="outline" className="border-brand-border">
                  <a
                    href={podcast.appleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Apple Podcasts
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          </header>

          {/* YouTube Embed */}
          {podcast.youtubeId && (
            <div className="mb-12 aspect-video rounded-lg overflow-hidden border border-brand-border">
              <iframe
                src={`https://www.youtube.com/embed/${podcast.youtubeId}`}
                title={podcast.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}

          {/* Content */}
          <Mdx code={podcast.body} />
        </Container>
      </main>
    </>
  );
}
