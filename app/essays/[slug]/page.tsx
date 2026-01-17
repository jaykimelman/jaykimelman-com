import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { essays } from "#site/content";
import { format } from "date-fns";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Pill } from "@/components/ui/pill";
import { Mdx } from "@/lib/mdx";
import { generateArticleMetadata, generateJsonLd } from "@/lib/seo";

interface EssayPageProps {
  params: Promise<{ slug: string }>;
}

async function getEssayFromParams(params: EssayPageProps["params"]) {
  const { slug } = await params;
  const essay = essays.find((essay) => essay.slug === slug);

  if (!essay || essay.draft) {
    return null;
  }

  return essay;
}

export async function generateMetadata({
  params,
}: EssayPageProps): Promise<Metadata> {
  const essay = await getEssayFromParams(params);

  if (!essay) {
    return {};
  }

  return generateArticleMetadata({
    title: essay.title,
    description: essay.description,
    image: essay.image,
    publishedTime: essay.date,
    tags: essay.tags,
    pathname: essay.url,
  });
}

export async function generateStaticParams() {
  return essays
    .filter((essay) => !essay.draft)
    .map((essay) => ({
      slug: essay.slug,
    }));
}

export default async function EssayPage({ params }: EssayPageProps) {
  const essay = await getEssayFromParams(params);

  if (!essay) {
    notFound();
  }

  const jsonLd = generateJsonLd({
    title: essay.title,
    description: essay.description,
    pathname: essay.url,
    type: "Article",
    datePublished: essay.date,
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
            href="/essays"
            className="inline-flex items-center gap-2 text-sm text-brand-text-muted hover:text-brand-accent mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Essays
          </Link>

          {/* Header */}
          <header className="mb-12">
            <time
              dateTime={essay.date}
              className="text-sm text-brand-text-muted"
            >
              {format(new Date(essay.date), "MMMM d, yyyy")}
            </time>
            <h1 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-brand-text-primary">
              {essay.title}
            </h1>
            <p className="mt-4 text-xl text-brand-text-muted">
              {essay.description}
            </p>
            {essay.tags && essay.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {essay.tags.map((tag) => (
                  <Pill key={tag} href={`/tags/${tag}`}>
                    {tag}
                  </Pill>
                ))}
              </div>
            )}
          </header>

          {/* Content */}
          <Mdx code={essay.body} />
        </Container>
      </main>
    </>
  );
}
