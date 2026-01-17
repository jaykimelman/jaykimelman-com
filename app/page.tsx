import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <Section className="pt-24 md:pt-32 pb-16">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-brand-text-primary">
              Building companies that{" "}
              <span className="text-brand-accent">actually work</span>
            </h1>
            <p className="mt-6 text-xl text-brand-text-muted leading-relaxed">
              I&apos;m Jay Kimelman. Operator, investor, and builder. I write about
              the real work of growing companies&mdash;the decisions, the
              trade-offs, and the lessons that don&apos;t show up in case studies.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button asChild className="bg-brand-accent hover:bg-brand-accent-hover text-brand-text-primary">
                <Link href="/start-here">
                  Start Here
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-brand-border text-brand-text-primary hover:bg-brand-surface">
                <Link href="/essays">Read Essays</Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Who This Is For */}
      <Section variant="surface">
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold text-brand-text-primary mb-8">
            Who this is for
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Operators",
                description:
                  "You're in the trenches. Running growth, product, or the whole show. You need frameworks that work when spreadsheets don't capture reality.",
              },
              {
                title: "Founders",
                description:
                  "First-time or serial. You're past the 'launch' phase and dealing with the messy middle. Scale problems. Team problems. Real problems.",
              },
              {
                title: "Investors",
                description:
                  "You want to understand how operators actually think. Not pitch decks—the real decision-making behind the metrics.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-lg border border-brand-border bg-brand-surface-alt"
              >
                <h3 className="text-lg font-semibold text-brand-text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-brand-text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Recent Essays Placeholder */}
      <Section>
        <Container>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text-primary">
              Recent Essays
            </h2>
            <Link
              href="/essays"
              className="text-brand-accent hover:text-brand-accent-hover flex items-center gap-1"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="text-brand-text-muted text-center py-12 border border-dashed border-brand-border rounded-lg">
            Essays will appear here once published.
          </div>
        </Container>
      </Section>

      {/* Featured Case Studies Placeholder */}
      <Section variant="surface">
        <Container>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text-primary">
              Featured Case Studies
            </h2>
            <Link
              href="/case-studies"
              className="text-brand-accent hover:text-brand-accent-hover flex items-center gap-1"
            >
              View all
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="text-brand-text-muted text-center py-12 border border-dashed border-brand-border rounded-lg">
            Case studies will appear here once published.
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section>
        <Container size="narrow" className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-text-primary mb-4">
            Let&apos;s connect
          </h2>
          <p className="text-brand-text-muted mb-8">
            Building something interesting? Have questions about operating at
            scale? I&apos;m always up for a conversation with fellow builders.
          </p>
          <Button asChild className="bg-brand-accent hover:bg-brand-accent-hover text-brand-text-primary">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </Container>
      </Section>
    </main>
  );
}
