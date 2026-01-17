import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Start Here",
  description:
    "New here? This is your roadmap. Who this site is for, what you'll find, and where to begin.",
};

export default function StartHerePage() {
  return (
    <PageShell
      title="Start Here"
      description="New here? This is your roadmap."
    >
      <div className="space-y-12">
        {/* Is This You? */}
        <section>
          <h2 className="text-2xl font-bold text-brand-text-primary mb-6">
            Is this you?
          </h2>
          <div className="space-y-4">
            {[
              "You're an operator who's tired of generic business advice",
              "You're a founder past the launch phase, dealing with real scale problems",
              "You want to understand how companies actually grow—not the sanitized version",
              "You're an investor who wants to think like an operator",
              "You believe execution beats strategy, but you want better frameworks for both",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-brand-accent mt-0.5 flex-shrink-0" />
                <span className="text-brand-text-muted">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* What You'll Find */}
        <section>
          <h2 className="text-2xl font-bold text-brand-text-primary mb-6">
            What you&apos;ll find here
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/essays"
              className="group p-6 rounded-lg border border-brand-border bg-brand-surface hover:border-brand-accent/50 transition-colors"
            >
              <h3 className="text-lg font-semibold text-brand-text-primary group-hover:text-brand-accent transition-colors mb-2">
                Essays
              </h3>
              <p className="text-brand-text-muted">
                Deep dives on growth, product, leadership, and the craft of
                building. No fluff—just lessons from the trenches.
              </p>
            </Link>
            <Link
              href="/case-studies"
              className="group p-6 rounded-lg border border-brand-border bg-brand-surface hover:border-brand-accent/50 transition-colors"
            >
              <h3 className="text-lg font-semibold text-brand-text-primary group-hover:text-brand-accent transition-colors mb-2">
                Case Studies
              </h3>
              <p className="text-brand-text-muted">
                Anonymized breakdowns of real growth challenges. The messy
                details, what worked, what didn&apos;t.
              </p>
            </Link>
            <Link
              href="/podcasts"
              className="group p-6 rounded-lg border border-brand-border bg-brand-surface hover:border-brand-accent/50 transition-colors"
            >
              <h3 className="text-lg font-semibold text-brand-text-primary group-hover:text-brand-accent transition-colors mb-2">
                Podcasts
              </h3>
              <p className="text-brand-text-muted">
                Conversations where I dive deeper into specific topics. Long-form
                thinking for your commute.
              </p>
            </Link>
            <Link
              href="/philosophy"
              className="group p-6 rounded-lg border border-brand-border bg-brand-surface hover:border-brand-accent/50 transition-colors"
            >
              <h3 className="text-lg font-semibold text-brand-text-primary group-hover:text-brand-accent transition-colors mb-2">
                Philosophy
              </h3>
              <p className="text-brand-text-muted">
                The operating principles that guide how I think about building.
                My mental models, laid bare.
              </p>
            </Link>
          </div>
        </section>

        {/* Recommended Starting Points */}
        <section>
          <h2 className="text-2xl font-bold text-brand-text-primary mb-6">
            Where to begin
          </h2>
          <div className="space-y-4">
            <div className="p-6 rounded-lg border border-brand-border bg-brand-surface">
              <h3 className="text-lg font-semibold text-brand-text-primary mb-2">
                If you want to understand my approach
              </h3>
              <p className="text-brand-text-muted mb-4">
                Start with the Philosophy page. It covers the operating
                principles that show up throughout my writing.
              </p>
              <Button asChild variant="outline" className="border-brand-border">
                <Link href="/philosophy">
                  Read Philosophy
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="p-6 rounded-lg border border-brand-border bg-brand-surface">
              <h3 className="text-lg font-semibold text-brand-text-primary mb-2">
                If you want tactical insights
              </h3>
              <p className="text-brand-text-muted mb-4">
                Jump into the essays. They&apos;re organized by topic, so find
                what&apos;s relevant to your current challenges.
              </p>
              <Button asChild variant="outline" className="border-brand-border">
                <Link href="/essays">
                  Browse Essays
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pt-8 border-t border-brand-border">
          <h2 className="text-2xl font-bold text-brand-text-primary mb-4">
            Want to connect?
          </h2>
          <p className="text-brand-text-muted mb-6">
            I&apos;m always interested in conversations with fellow builders.
            Reach out if you&apos;re working on something interesting.
          </p>
          <Button asChild className="bg-brand-accent hover:bg-brand-accent-hover text-brand-text-primary">
            <Link href="/contact">
              Get in Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </section>
      </div>
    </PageShell>
  );
}
