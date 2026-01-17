import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "I'm Jay Kimelman—operator, investor, and builder. Here's my story and what I'm about.",
};

export default function AboutPage() {
  return (
    <PageShell title="About" description="The short version and the long version.">
      <div className="space-y-12">
        {/* The Short Version */}
        <section>
          <h2 className="text-2xl font-bold text-brand-text-primary mb-6">
            The short version
          </h2>
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-brand-text-muted leading-relaxed">
              I&apos;m an operator who builds companies and writes about the
              process. Currently focused on growth infrastructure at Velocity
              and exploring the intersection of AI and automation.
            </p>
            <p className="text-lg text-brand-text-muted leading-relaxed">
              I invest in and advise early-stage B2B companies where I can add
              operational value. I believe in learning by doing, sharing by
              writing, and building things that matter.
            </p>
          </div>
        </section>

        {/* The Long Version */}
        <section>
          <h2 className="text-2xl font-bold text-brand-text-primary mb-6">
            The longer version
          </h2>
          <div className="space-y-6">
            <div className="p-6 rounded-lg border border-brand-border bg-brand-surface">
              <h3 className="text-lg font-semibold text-brand-text-primary mb-3">
                How I got here
              </h3>
              <p className="text-brand-text-muted leading-relaxed">
                I didn&apos;t take a traditional path. Started in the trenches
                of growth marketing, moved into product, then found myself
                running companies. Each step taught me that the best operators
                are the ones who understand the whole machine—not just their
                piece of it.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-brand-border bg-brand-surface">
              <h3 className="text-lg font-semibold text-brand-text-primary mb-3">
                What drives me
              </h3>
              <p className="text-brand-text-muted leading-relaxed">
                I&apos;m obsessed with how things work. Not in theory—in
                practice. Why some companies scale and others plateau. Why some
                teams execute and others spin. The patterns are there if you
                look hard enough. I write to figure them out and share what I
                find.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-brand-border bg-brand-surface">
              <h3 className="text-lg font-semibold text-brand-text-primary mb-3">
                Why this site exists
              </h3>
              <p className="text-brand-text-muted leading-relaxed">
                Too much business content is written by people who&apos;ve never
                operated anything. I wanted to create a space for operator
                knowledge—the real lessons, the ugly failures, the hard-won
                insights that actually help you build better.
              </p>
            </div>
          </div>
        </section>

        {/* Beliefs */}
        <section>
          <h2 className="text-2xl font-bold text-brand-text-primary mb-6">
            What I believe
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "Execution compounds faster than strategy",
              "The best ideas come from doing the work",
              "Simplicity is the ultimate sophistication",
              "Speed and quality aren't opposites",
              "Culture is what you tolerate, not what you say",
              "Distribution beats product (usually)",
              "Operators should write more",
              "Learn from people with scars, not slides",
            ].map((belief, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-lg border border-brand-border bg-brand-surface"
              >
                <span className="text-brand-accent">→</span>
                <span className="text-brand-text-muted">{belief}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Outside Work */}
        <section>
          <h2 className="text-2xl font-bold text-brand-text-primary mb-6">
            Outside the work
          </h2>
          <p className="text-brand-text-muted leading-relaxed">
            When I&apos;m not building or writing, you&apos;ll find me reading
            (mostly non-fiction, occasionally sci-fi), working out, or having
            long conversations about ideas over coffee. I value depth over
            breadth in relationships and believe that the best insights often
            come from unexpected connections.
          </p>
        </section>

        {/* CTA */}
        <section className="pt-8 border-t border-brand-border">
          <h2 className="text-2xl font-bold text-brand-text-primary mb-4">
            Want to learn more?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild variant="outline" className="border-brand-border">
              <Link href="/philosophy">
                Read My Philosophy
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild className="bg-brand-accent hover:bg-brand-accent-hover text-brand-text-primary">
              <Link href="/contact">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
